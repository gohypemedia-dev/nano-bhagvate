import { NextRequest, NextResponse } from "next/server";

const ALLOWED_LANGS = new Set(["en", "hi", "ta", "kn", "te", "ml"]);

export async function GET(req: NextRequest) {
  const tl = req.nextUrl.searchParams.get("tl") || "en";
  const q = (req.nextUrl.searchParams.get("q") || "").trim();

  if (!ALLOWED_LANGS.has(tl) || !q) {
    return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
  }

  const clipped = q.slice(0, 200);
  const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
    tl
  )}&q=${encodeURIComponent(clipped)}`;

  try {
    const upstream = await fetch(ttsUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Referer: "https://translate.google.com/",
      },
    });

    if (!upstream.ok) {
      return NextResponse.json({ error: "TTS upstream failed" }, { status: 502 });
    }

    const audioBuffer = await upstream.arrayBuffer();
    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch {
    return NextResponse.json({ error: "TTS fetch error" }, { status: 500 });
  }
}
