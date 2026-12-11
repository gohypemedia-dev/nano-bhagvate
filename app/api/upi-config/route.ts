import { NextResponse } from "next/server";
import { env } from "@/lib/server/env";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = env();
  return NextResponse.json({
    upiId: config.UPI_ID ?? "",
    upiName: config.UPI_NAME,
    upiMcc: config.UPI_MCC ?? "",
  });
}
