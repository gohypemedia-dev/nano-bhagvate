import { NextResponse } from "next/server";
import { prisma } from "@/lib/server/prisma";
import { galleryData } from "@/data/gallery";

export const dynamic = "force-dynamic";

// Edge cache for 2 minutes, stale-while-revalidate for 10 minutes
const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600",
};

export async function GET() {
  try {
    const items = await prisma.galleryItem.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });

    if (items.length > 0) {
      const formatted = items.map((item) => ({
        id: item.id,
        type: item.type === "PHOTO" ? "photo" : "video",
        title: item.title,
        titleHi: item.titleHi ?? undefined,
        event: item.event ?? undefined,
        eventHi: item.eventHi ?? undefined,
        src: item.src,
        thumbnail: item.thumbnail,
        alt: item.alt,
        videoProvider: (item.videoProvider as "youtube" | "vimeo" | "mp4" | null) ?? undefined,
        focalPoint: item.focalPoint ?? undefined,
        aspectRatio: item.aspectRatio ?? undefined,
        displayOrder: item.displayOrder,
        date: item.date ?? undefined,
      }));
      const dbIds = new Set(formatted.map((i) => i.id));
      const localOnly = galleryData.filter((i) => !dbIds.has(i.id));
      return NextResponse.json([...localOnly, ...formatted], {
        headers: CACHE_HEADERS,
      });
    }

    return NextResponse.json(galleryData, {
      headers: CACHE_HEADERS,
    });
  } catch (error) {
    console.error("Failed to load gallery items from database:", error);
    return NextResponse.json(galleryData, {
      status: 200,
      headers: CACHE_HEADERS,
    });
  }
}
