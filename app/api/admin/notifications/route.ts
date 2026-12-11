import { requireAdminApi } from "@/lib/server/auth";
import { prisma } from "@/lib/server/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const admin = await requireAdminApi(request);
  if (admin instanceof Response) return admin;

  const url = new URL(request.url);
  const usersSinceParam = url.searchParams.get("usersSince");
  const parsedUsersSince = usersSinceParam ? new Date(usersSinceParam) : null;
  const usersSince =
    parsedUsersSince && !Number.isNaN(parsedUsersSince.getTime())
      ? parsedUsersSince
      : new Date(Date.now() - 24 * 60 * 60 * 1000);
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const [donations, users, members, pendingPhysicalOrders, pendingEbookOrders] = await Promise.all([
    prisma.donation.count({
      where: {
        status: "PENDING_VERIFICATION",
        NOT: { OR: [{ program: { contains: "E-Book" } }, { program: { contains: "ई-बुक" } }] },
      },
    }),
    prisma.user.count({
      where: { createdAt: { gt: usersSince } },
    }),
    prisma.member.count({
      where: { createdAt: { gte: since } },
    }),
    prisma.order.count({
      where: {
        paymentStatus: "PENDING",
        status: { not: "CANCELLED" },
      },
    }),
    prisma.donation.count({
      where: {
        status: { in: ["PENDING_PAYMENT", "PENDING_VERIFICATION"] },
        OR: [{ program: { contains: "E-Book" } }, { program: { contains: "ई-बुक" } }],
      },
    }),
  ]);

  return Response.json({
    donations,
    users,
    members,
    orders: pendingPhysicalOrders + pendingEbookOrders,
  });
}
