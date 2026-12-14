import "server-only";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "./prisma";
import { generateToken, sha256 } from "./donation";

export const USER_SESSION_COOKIE = "nbvt_user";
const SESSION_DAYS = 30;

const SCRYPT = { N: 1 << 15, r: 8, p: 1, keyLen: 64 };

function scryptAsync(password: string, salt: Buffer, N: number, r: number, p: number, keyLen: number) {
  return new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, keyLen, { N, r, p, maxmem: 128 * N * r * 2 }, (err, key) => (err ? reject(err) : resolve(key)))
  );
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, SCRYPT.N, SCRYPT.r, SCRYPT.p, SCRYPT.keyLen);
  return ["scrypt", SCRYPT.N, SCRYPT.r, SCRYPT.p, salt.toString("base64"), hash.toString("base64")].join("$");
}

export async function verifyPassword(password: string, stored: string) {
  const [algo, N, r, p, saltB64, hashB64] = stored.split("$");
  if (algo !== "scrypt" || !saltB64 || !hashB64) return false;
  const expected = Buffer.from(hashB64, "base64");
  const actual = await scryptAsync(password, Buffer.from(saltB64, "base64"), Number(N), Number(r), Number(p), expected.length);
  return timingSafeEqual(actual, expected);
}

export async function createUserSession(
  userId: string,
  options: { provider?: "PASSWORD" | "GOOGLE"; registered?: boolean } = {},
) {
  const token = generateToken();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await prisma.$transaction([
    prisma.userSession.create({
      data: { tokenHash: sha256(token), userId, expiresAt },
    }),
    prisma.userActivity.create({
      data: {
        userId,
        type: options.registered ? "REGISTER" : "LOGIN",
        provider: options.provider ?? "PASSWORD",
      },
    }),
  ]);

  const store = await cookies();
  store.set(USER_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
  return token;
}

export async function destroyUserSession() {
  const store = await cookies();
  const token = store.get(USER_SESSION_COOKIE)?.value;
  if (token) {
    await prisma.$transaction(async (tx) => {
      const session = await tx.userSession.findUnique({ where: { tokenHash: sha256(token) } });
      if (!session) return;
      const deleted = await tx.userSession.deleteMany({ where: { id: session.id } });
      if (deleted.count && session.expiresAt > new Date()) {
        await tx.userActivity.create({ data: { userId: session.userId, type: "LOGOUT" } });
      }
    });
  }
  store.delete(USER_SESSION_COOKIE);
}

export async function getCurrentUser() {
  const store = await cookies();
  const token = store.get(USER_SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await prisma.userSession.findUnique({
    where: { tokenHash: sha256(token) },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          name: true,
          phone: true,
          address: true,
          city: true,
          state: true,
          pincode: true,
          membershipTier: true,
          membershipStatus: true,
          createdAt: true,
        },
      },
    },
  });

  if (!session || session.expiresAt < new Date()) {
    if (session) {
      await prisma.userSession.deleteMany({ where: { id: session.id } });
    }
    return null;
  }

  return session.user;
}

export async function findOrCreateMemberUser(details: {
  name: string;
  email: string;
  phone?: string | null;
  state?: string | null;
  city?: string | null;
  password?: string | null;
}): Promise<{ userId: string; isNewUser: boolean }> {
  const email = details.email.trim().toLowerCase();
  const existing = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });
  if (existing) {
    return { userId: existing.id, isNewUser: false };
  }

  const rawPassword =
    details.password && details.password.trim().length >= 6
      ? details.password.trim()
      : randomBytes(32).toString("hex");
  const passwordHash = await hashPassword(rawPassword);
  const created = await prisma.user.create({
    data: {
      name: details.name.trim(),
      email,
      phone: details.phone?.trim() || null,
      state: details.state?.trim() || null,
      city: details.city?.trim() || null,
      passwordHash,
    },
    select: { id: true },
  });

  await createUserSession(created.id, { provider: "PASSWORD", registered: true });
  return { userId: created.id, isNewUser: true };
}

export type CurrentUser = NonNullable<Awaited<ReturnType<typeof getCurrentUser>>>;
