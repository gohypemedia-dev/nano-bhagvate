import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/server/prisma";
import { findServiceCell } from "@/lib/service-cells";
import { findOrCreateMemberUser, getCurrentUser } from "@/lib/server/user-auth";

const joinSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(100),
  phone: z.string().trim().min(8, "Valid WhatsApp / mobile number is required").max(20),
  email: z.string().trim().email("Valid email address is required").max(120),
  state: z.string().trim().min(2, "State is required").max(80),
  district: z.string().trim().min(2, "District is required").max(80),
  occupation: z.string().trim().max(120).optional().default(""),
  education: z.string().trim().max(120).optional().default(""),
  experience: z.string().trim().max(500).optional().default(""),
  cellSlug: z.string().trim().min(1, "Please select a Service Cell"),
  specialSkill: z.string().trim().max(150).optional().default(""),
  availability: z.string().trim().max(100).optional().default(""),
  password: z
    .string()
    .trim()
    .min(6, "Password must be at least 6 characters")
    .max(100)
    .optional()
    .or(z.literal("")),
  declaration: z.literal(true, {
    error: "Please accept the declaration to submit your application",
  }),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = joinSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { error: firstIssue?.message ?? "Invalid application details." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const cell = findServiceCell(data.cellSlug);
  if (!cell) {
    return NextResponse.json({ error: "Selected Service Cell was not found." }, { status: 400 });
  }

  const profileSummary = [
    data.occupation ? `Occupation: ${data.occupation}` : null,
    data.education ? `Education: ${data.education}` : null,
    data.specialSkill ? `Skill: ${data.specialSkill}` : null,
    data.availability ? `Availability: ${data.availability}` : null,
    data.experience ? `Experience: ${data.experience}` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  try {
    const currentUser = await getCurrentUser();
    let resolvedUserId = currentUser?.id ?? null;
    if (!resolvedUserId) {
      const { userId } = await findOrCreateMemberUser({
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        state: data.state,
        city: data.district,
        password: data.password || undefined,
      });
      resolvedUserId = userId;
    }

    const member = await prisma.member.create({
      data: {
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        tier: "FREE",
        status: "PENDING",
        role: `${cell.titleEn} (${cell.number})`,
        state: data.state,
        city: data.district,
        address: profileSummary || null,
        userId: resolvedUserId,
      },
      select: { id: true },
    });

    return NextResponse.json(
      {
        ok: true,
        applicationId: member.id,
        cellTitle: cell.titleEn,
        cellTitleHi: cell.titleHi,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/service-cells/join] failed:", err);
    return NextResponse.json(
      { error: "Unable to submit your application right now. Please try again." },
      { status: 500 }
    );
  }
}
