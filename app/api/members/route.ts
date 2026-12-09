import { NextResponse } from "next/server";
import { prisma } from "@/lib/server/prisma";

export async function GET() {
  try {
    const members = await prisma.member.findMany({
      where: {
        status: "ACTIVE",
        photoUrl: { not: null },
      },
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        name: true,
        tier: true,
        role: true,
        city: true,
        photoUrl: true,
      },
    });
    return NextResponse.json({ members });
  } catch (err) {
    console.error("[api/members] failed:", err);
    return NextResponse.json({ members: [] });
  }
}
