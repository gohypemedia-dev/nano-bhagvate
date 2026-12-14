import { after } from "next/server";
import { z } from "zod";
import { donationIdSchema } from "@/lib/validation/donation";
import { approvalLink, approvalToken, sha256, tokenMatchesHash } from "@/lib/server/donation";
import { sendApprovalRequestEmail } from "@/lib/server/email";
import { jsonError } from "@/lib/server/http";
import { prisma } from "@/lib/server/prisma";
import { clientIp, rateLimit, tooManyRequests } from "@/lib/server/rate-limit";
import { findOrCreateMemberUser, getCurrentUser } from "@/lib/server/user-auth";

const schema = z.object({ submitToken: z.string().min(20).max(100) });

export const maxDuration = 30;

// The donor taps "I have completed the payment". No UTR or screenshot is asked for:
// the donation moves to PENDING_VERIFICATION, which the approval page and the dashboard
// show as "donor says they paid". The approvers were emailed when the QR was shown; they get a
// second email now ("has paid"), with the same subject and the same approve link.
export async function POST(request: Request, { params }: { params: Promise<{ donationId: string }> }) {
  const { donationId } = await params;
  if (!donationIdSchema.safeParse(donationId).success) return jsonError("Donation not found.", 404);

  const limit = await rateLimit("paid-ip", clientIp(request), 20, 10 * 60);
  if (!limit.ok) return tooManyRequests(limit.retryAfterSeconds);

  const body = schema.safeParse(await request.json().catch(() => null));
  const donation = await prisma.donation.findUnique({
    where: { donationId },
    select: {
      status: true,
      submitTokenHash: true,
      approvalTokenHash: true,
      type: true,
      program: true,
      userId: true,
      donorName: true,
      donorEmail: true,
      donorMobile: true,
    },
  });
  if (!donation || !body.success || !tokenMatchesHash(body.data.submitToken, donation.submitTokenHash)) {
    return jsonError("Donation not found.", 404);
  }

  let linkedUserId = donation.userId;
  const isMembershipDonation =
    donation.type === "MEMBERSHIP" || donation.program?.startsWith("National Service Cell");
  if (isMembershipDonation && !linkedUserId && donation.donorEmail) {
    const currentUser = await getCurrentUser();
    if (currentUser) {
      linkedUserId = currentUser.id;
    } else {
      const { userId } = await findOrCreateMemberUser({
        name: donation.donorName,
        email: donation.donorEmail,
        phone: donation.donorMobile,
      });
      linkedUserId = userId;
    }
  }

  // Donations created before approval tokens were derived get the derived token now
  // (the link in their first email stops working; this email carries the new one).
  const token = approvalToken({ donationId, submitTokenHash: donation.submitTokenHash });
  const tokenHash = sha256(token);
  // Conditional update: tapping twice changes nothing the second time.
  const updated = await prisma.donation.updateMany({
    where: { donationId, status: "PENDING_PAYMENT" },
    data: {
      status: "PENDING_VERIFICATION",
      proofSubmittedAt: new Date(),
      ...(linkedUserId && !donation.userId ? { userId: linkedUserId } : {}),
      ...(donation.approvalTokenHash !== tokenHash ? { approvalTokenHash: tokenHash } : {}),
    },
  });

  if (updated.count === 1) {
    const approveUrl = approvalLink(request, token);
    after(async () => {
      const fresh = await prisma.donation.findUniqueOrThrow({ where: { donationId } });
      await sendApprovalRequestEmail(fresh, approveUrl);
    });
  }

  const current = updated.count === 1 ? "PENDING_VERIFICATION" : donation.status;
  return Response.json({ status: current }, { headers: { "Cache-Control": "no-store" } });
}
