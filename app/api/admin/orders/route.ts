import { requireAdminApi } from "@/lib/server/auth";
import { prisma } from "@/lib/server/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const admin = await requireAdminApi(request);
  if (admin instanceof Response) return admin;

  const url = new URL(request.url);
  const paymentStatus = url.searchParams.get("paymentStatus");
  const status = url.searchParams.get("status");

  const where: Record<string, unknown> = {};
  if (paymentStatus) {
    where.paymentStatus = paymentStatus;
  }
  if (status) {
    where.status = status;
  }

  const [orders, ebookDonations] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        items: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.donation.findMany({
      where: {
        OR: [{ program: { contains: "E-Book" } }, { program: { contains: "ई-बुक" } }],
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const mappedEbooks = ebookDonations.map((d) => ({
    id: d.id,
    orderNumber: d.donationId,
    shippingName: d.donorName,
    shippingEmail: d.donorEmail,
    shippingPhone: d.donorMobile || "",
    shippingAddress: "Digital Download (E-Book PDF)",
    totalAmount: Math.round(d.amountPaise / 100),
    currency: d.currency,
    status: d.status === "VERIFIED" ? "DELIVERED" : d.status === "REJECTED" ? "CANCELLED" : "PLACED",
    paymentStatus: d.status === "VERIFIED" ? "PAID" : d.status === "REJECTED" ? "FAILED" : "PENDING",
    paymentMethod: "UPI",
    createdAt: d.createdAt,
    updatedAt: d.verifiedAt ?? d.createdAt,
    items: [
      {
        id: d.id,
        title: d.program || "E-Book (PDF)",
        quantity: 1,
        price: Math.round(d.amountPaise / 100),
      },
    ],
    user: {
      id: d.userId || d.id,
      name: d.donorName,
      email: d.donorEmail,
      phone: d.donorMobile,
    },
  }));

  return Response.json({ orders: [...mappedEbooks, ...orders] });
}
