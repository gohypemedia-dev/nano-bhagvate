import { z } from "zod";
import { getCurrentUser } from "@/lib/server/user-auth";
import { prisma } from "@/lib/server/prisma";
import { jsonError } from "@/lib/server/http";
import { MEMBERSHIP_PLANS } from "@/lib/donation-config";
import { determineTier } from "@/lib/server/member-sync";
import { certificateKey } from "@/lib/server/certificate";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ user: null });
  }

  // Find membership from Member table or Donation table (verified or pending)
  const [memberRecord, membershipDonation, pendingMembershipDonation] = await Promise.all([
    prisma.member.findFirst({
      where: {
        OR: [
          { email: user.email },
          { email: user.email.toLowerCase() },
          ...(user.phone ? [{ phone: user.phone }] : []),
          ...(user.id ? [{ userId: user.id }] : []),
        ],
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.donation.findFirst({
      where: {
        OR: [
          { donorEmail: user.email },
          { donorEmail: user.email.toLowerCase() },
          ...(user.phone ? [{ donorMobile: user.phone }] : []),
        ],
        type: "MEMBERSHIP",
        status: "VERIFIED",
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.donation.findFirst({
      where: {
        OR: [
          { donorEmail: user.email },
          { donorEmail: user.email.toLowerCase() },
          ...(user.phone ? [{ donorMobile: user.phone }] : []),
        ],
        type: "MEMBERSHIP",
        status: { in: ["PENDING_PAYMENT", "PENDING_VERIFICATION"] },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  let membership = null;
  const userTier = (user as unknown as { membershipTier?: string }).membershipTier;
  const activeInferredTier =
    (memberRecord && memberRecord.status === "ACTIVE" && memberRecord.tier !== "FREE" ? memberRecord.tier : null) ||
    (userTier && userTier !== "FREE" ? userTier : null) ||
    (membershipDonation
      ? determineTier(membershipDonation.program, membershipDonation.amountPaise)
      : null);

  const hasActiveMembership = Boolean(activeInferredTier || membershipDonation);
  const hasPendingMembership = !hasActiveMembership && Boolean(pendingMembershipDonation || memberRecord?.status === "PENDING");

  if (hasActiveMembership) {
    const tier = (activeInferredTier || "BASIC").toUpperCase();
    const planKey = tier.toLowerCase();
    const plan = MEMBERSHIP_PLANS.find((p) => p.id === planKey) || MEMBERSHIP_PLANS[0];

    membership = {
      tier,
      tierName: membershipDonation?.program?.startsWith("National Service Cell")
        ? membershipDonation.program
        : plan.name,
      tierNameHi:
        tier === "PLATINUM"
          ? "प्लैटिनम संरक्षक"
          : tier === "GOLD"
          ? "स्वर्ण (गोल्ड) सदस्यता"
          : tier === "SILVER"
          ? "रजत (सिल्वर) सदस्यता"
          : "बेसिक सदस्यता",
      status: memberRecord?.status === "INACTIVE" || memberRecord?.status === "EXPIRED" ? memberRecord.status : "ACTIVE",
      program: membershipDonation?.program || plan.name,
      donationId: membershipDonation?.donationId || null,
      certificateKey: membershipDonation ? certificateKey(membershipDonation) : null,
      amountPaise: membershipDonation?.amountPaise || plan.price * 100,
      verifiedAt: membershipDonation?.verifiedAt?.toISOString() || null,
      benefits: plan.benefits,
      price: plan.price,
    };
  } else if (hasPendingMembership) {
    const inferredPendingTier = pendingMembershipDonation
      ? determineTier(pendingMembershipDonation.program, pendingMembershipDonation.amountPaise)
      : "BASIC";
    const tier = (inferredPendingTier || "BASIC").toUpperCase();
    const plan = MEMBERSHIP_PLANS.find((p) => p.id === tier.toLowerCase()) || MEMBERSHIP_PLANS[0];
    const programLabel =
      pendingMembershipDonation?.program ||
      memberRecord?.role ||
      plan.name;

    membership = {
      tier,
      tierName: programLabel,
      tierNameHi: programLabel.startsWith("National Service Cell")
        ? programLabel
        : tier === "PLATINUM"
        ? "प्लैटिनम संरक्षक"
        : tier === "GOLD"
        ? "स्वर्ण (गोल्ड) सदस्यता"
        : tier === "SILVER"
        ? "रजत (सिल्वर) सदस्यता"
        : "बेसिक सदस्यता",
      status: "PENDING",
      program: programLabel,
      donationId: pendingMembershipDonation?.donationId || memberRecord?.id || null,
      certificateKey: null,
      amountPaise: pendingMembershipDonation?.amountPaise || plan.price * 100,
      verifiedAt: null,
      benefits: plan.benefits,
      price: plan.price,
    };
  }

  return Response.json({
    user: {
      ...user,
      membership,
    },
  });
}

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  phone: z.string().trim().max(20).optional(),
  address: z.string().trim().max(300).optional(),
  city: z.string().trim().max(100).optional(),
  state: z.string().trim().max(100).optional(),
  pincode: z.string().trim().max(10).optional(),
});

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return jsonError("Unauthorized. Please log in.", 401);
  }

  const body = await request.json().catch(() => null);
  const parsed = updateProfileSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(parsed.error.issues[0]?.message ?? "Invalid data.", 400);
  }

  const [updated] = await prisma.$transaction([prisma.user.update({
    where: { id: user.id },
    data: {
      ...(parsed.data.name ? { name: parsed.data.name } : {}),
      ...(parsed.data.phone !== undefined ? { phone: parsed.data.phone || null } : {}),
      ...(parsed.data.address !== undefined ? { address: parsed.data.address || null } : {}),
      ...(parsed.data.city !== undefined ? { city: parsed.data.city || null } : {}),
      ...(parsed.data.state !== undefined ? { state: parsed.data.state || null } : {}),
      ...(parsed.data.pincode !== undefined ? { pincode: parsed.data.pincode || null } : {}),
    },
    select: {
      id: true,
      email: true,
      name: true,
      phone: true,
      address: true,
      city: true,
      state: true,
      pincode: true,
      createdAt: true,
    },
  }), prisma.userActivity.create({ data: { userId: user.id, type: "PROFILE_UPDATED" } })]);

  return Response.json({ success: true, user: updated });
}
