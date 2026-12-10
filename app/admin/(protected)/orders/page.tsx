import { requireAdminPage } from "@/lib/server/auth";
import { prisma } from "@/lib/server/prisma";
import AdminOrdersManager from "@/components/admin/AdminOrdersManager";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  await requireAdminPage();

  const [orders, ebookDonations] = await Promise.all([
    prisma.order.findMany({
      include: {
        items: true,
        user: {
          select: {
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

  const serializedEbooks = ebookDonations.map((d) => ({
    id: d.id,
    orderNumber: d.donationId,
    totalAmount: Math.round(d.amountPaise / 100),
    currency: d.currency,
    status: (d.status === "VERIFIED" ? "DELIVERED" : "PLACED") as "DELIVERED" | "PLACED",
    paymentStatus: (d.status === "VERIFIED" ? "PAID" : d.status === "REJECTED" ? "FAILED" : "PENDING") as "PENDING" | "PAID" | "FAILED",
    paymentMethod: "PREPAID" as const,
    shippingName: d.donorName,
    shippingEmail: d.donorEmail,
    shippingPhone: d.donorMobile || "",
    shippingAddress: "Digital Download (E-Book PDF)",
    shippingCity: "",
    shippingState: "",
    shippingPincode: "",
    refundStatus: null,
    refundReference: null,
    refundedAt: null,
    createdAt: d.createdAt.toISOString(),
    items: [
      {
        id: d.id,
        bookId: "ebook-sugarcane",
        title: d.program || "E-Book (PDF)",
        quantity: 1,
        price: Math.round(d.amountPaise / 100),
      },
    ],
    user: {
      name: d.donorName,
      email: d.donorEmail,
      phone: d.donorMobile,
    },
  }));

  const serializedOrders = orders.map((o) => ({
    id: o.id,
    orderNumber: o.orderNumber,
    totalAmount: o.totalAmount,
    currency: o.currency,
    status: o.status,
    paymentStatus: o.paymentStatus as "PENDING" | "PAID" | "FAILED",
    paymentMethod: o.paymentMethod as "PREPAID" | "COD",
    shippingName: o.shippingName,
    shippingEmail: o.shippingEmail,
    shippingPhone: o.shippingPhone,
    shippingAddress: o.shippingAddress,
    shippingCity: o.shippingCity,
    shippingState: o.shippingState,
    shippingPincode: o.shippingPincode,
    refundStatus: o.refundStatus,
    refundReference: o.refundReference,
    refundedAt: o.refundedAt?.toISOString() ?? null,
    createdAt: o.createdAt.toISOString(),
    items: o.items.map((i) => ({
      id: i.id,
      bookId: i.bookId,
      title: i.title,
      price: i.price,
      quantity: i.quantity,
      image: i.image,
    })),
    user: o.user,
  }));

  return <AdminOrdersManager initialOrders={[...serializedEbooks, ...serializedOrders]} />;
}
