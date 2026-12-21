"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Pause, Play, Square, Volume2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getActiveTranslateCode } from "@/components/GoogleTranslateBridge";

type SpeechState = "idle" | "speaking" | "paused";

const FEMALE_VOICE_HINTS =
  /female|woman|girl|swara|neerja|heera|kalpana|lekha|pallavi|shruti|vani|shobha|meera|zira|hazel|samantha|victoria|karen|moira|tessa|aria|jenny|sonia|libby|google हिन्दी|google uk english female/i;
const MALE_VOICE_HINTS =
  /\bmale\b|\bman\b|madhur|prabhat|hemant|rishi|david|mark|george|daniel|guy|ryan|ravi/i;

function extractReadableText(): string {
  const mainEl = document.querySelector("main");
  if (!mainEl) return "";

  const clone = mainEl.cloneNode(true) as HTMLElement;

  clone
    .querySelectorAll(
      "script, style, noscript, svg, button, nav, input, select, textarea, [aria-hidden='true'], .sr-only, .animate-marquee"
    )
    .forEach((el) => el.remove());

  const sections = clone.querySelectorAll(":scope > div > section, :scope > section");
  if (sections.length > 1) {
    sections[0].remove();
  }

  const blocks = clone.querySelectorAll("h1, h2, h3, h4, p, li, blockquote");
  const lines: string[] = [];
  const seen = new Set<string>();

  if (blocks.length > 0) {
    blocks.forEach((el) => {
      const t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!t || t.length < 2) return;
      if (seen.has(t)) return;
      seen.add(t);
      const endsWithPunct = /[।.!?]$/.test(t);
      lines.push(endsWithPunct ? t : `${t}.`);
    });
  } else {
    const fallback = (clone.textContent || "").replace(/\s+/g, " ").trim();
    if (fallback) lines.push(fallback);
  }

  return lines
    .join(" ")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/[•|→←★☆✓✔]/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

function splitIntoChunks(text: string, maxLen = 170): string[] {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return [];

  const rawSentences = cleaned.split(/(?<=[।.!?])\s+/);
  const chunks: string[] = [];
  let current = "";

  for (const sentence of rawSentences) {
    const s = sentence.trim();
    if (!s) continue;
    if ((current + " " + s).trim().length <= maxLen) {
      current = (current + " " + s).trim();
    } else {
      if (current) chunks.push(current);
      if (s.length <= maxLen) {
        current = s;
      } else {
        const words = s.split(" ");
        let part = "";
        for (const w of words) {
          if ((part + " " + w).trim().length <= maxLen) {
            part = (part + " " + w).trim();
          } else {
            if (part) chunks.push(part);
            part = w;
          }
        }
        current = part;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function detectLanguageCode(text: string, fallbackLang: string): "en" | "hi" | "ta" | "kn" | "te" | "ml" {
  if ((text.match(/[\u0B80-\u0BFF]/g) || []).length > 10) return "ta";
  if ((text.match(/[\u0C80-\u0CFF]/g) || []).length > 10) return "kn";
  if ((text.match(/[\u0C00-\u0C7F]/g) || []).length > 10) return "te";
  if ((text.match(/[\u0D00-\u0D7F]/g) || []).length > 10) return "ml";
  if ((text.match(/[\u0900-\u097F]/g) || []).length > 15) return "hi";
  const gtCode = getActiveTranslateCode();
  if (gtCode && ["ta", "kn", "te", "ml"].includes(gtCode)) {
    return gtCode as "ta" | "kn" | "te" | "ml";
  }
  return fallbackLang === "hi" ? "hi" : "en";
}

function pickFemaleVoice(voices: SpeechSynthesisVoice[], shortLang: string): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const targetPrefix = shortLang.toLowerCase();
  const pool = voices.filter((v) => v.lang.toLowerCase().startsWith(targetPrefix));
  if (!pool.length) return null;

  const nonMale = pool.filter((v) => !MALE_VOICE_HINTS.test(v.name));
  const femaleMatch =
    nonMale.find((v) => /in$/i.test(v.lang) && FEMALE_VOICE_HINTS.test(v.name)) ||
    nonMale.find((v) => FEMALE_VOICE_HINTS.test(v.name));
  return femaleMatch || null;
}

export default function AccessibilityWidget({ compact = false }: { compact?: boolean }) {
  const { lang } = useApp();
  const pathname = usePathname();
  const hi = lang === "hi";

  const [speechState, setSpeechState] = useState<SpeechState>("idle");

  const chunksRef = useRef<string[]>([]);
  const chunkIndexRef = useRef<number>(0);
  const activeRunIdRef = useRef<number>(0);
  const langCodeRef = useRef<"en" | "hi" | "ta" | "kn" | "te" | "ml">("en");
  const modeRef = useRef<"speech" | "audio">("audio");
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const loadVoices = () => {
        voicesRef.current = window.speechSynthesis.getVoices();
      };
      loadVoices();
      window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
      return () => {
        window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      };
    }
  }, []);

  const stopSpeech = useCallback(() => {
    activeRunIdRef.current += 1;
    chunksRef.current = [];
    chunkIndexRef.current = 0;
    currentUtteranceRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeechState("idle");
  }, []);

  useEffect(() => {
    stopSpeech();
  }, [pathname, stopSpeech]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const playNextAudioChunk = useCallback((runId: number) => {
    if (runId !== activeRunIdRef.current) return;
    const idx = chunkIndexRef.current;
    if (idx >= chunksRef.current.length) {
      audioRef.current = null;
      setSpeechState("idle");
      return;
    }

    const tl = langCodeRef.current;
    const q = chunksRef.current[idx];
    const audio = new Audio(`/api/tts?tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(q)}`);
    audioRef.current = audio;

    audio.onended = () => {
      if (runId !== activeRunIdRef.current) return;
      chunkIndexRef.current += 1;
      playNextAudioChunk(runId);
    };

    audio.onerror = () => {
      if (runId !== activeRunIdRef.current) return;
      chunkIndexRef.current += 1;
      playNextAudioChunk(runId);
    };

    audio.play().catch(() => {
      if (runId !== activeRunIdRef.current) return;
      setSpeechState("idle");
    });
  }, []);

  const speakNextBrowserChunk = useCallback(
    (runId: number) => {
      if (runId !== activeRunIdRef.current) return;
      const idx = chunkIndexRef.current;
      if (idx >= chunksRef.current.length) {
        currentUtteranceRef.current = null;
        setSpeechState("idle");
        return;
      }

      const voices =
        voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
      const femaleVoice = pickFemaleVoice(voices, langCodeRef.current);

      // If no female browser voice exists for this language, seamlessly switch to /api/tts female MP3
      if (!femaleVoice) {
        modeRef.current = "audio";
        playNextAudioChunk(runId);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunksRef.current[idx]);
      utterance.voice = femaleVoice;
      utterance.lang = femaleVoice.lang;
      utterance.rate = 1;
      utterance.pitch = 1.05;

      utterance.onend = () => {
        if (runId !== activeRunIdRef.current) return;
        chunkIndexRef.current += 1;
        speakNextBrowserChunk(runId);
      };

      utterance.onerror = (ev) => {
        if (runId !== activeRunIdRef.current) return;
        if (ev.error === "interrupted" || ev.error === "canceled") return;
        chunkIndexRef.current += 1;
        speakNextBrowserChunk(runId);
      };

      currentUtteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [playNextAudioChunk]
  );

  const handleTogglePlayPause = () => {
    if (speechState === "speaking") {
      if (modeRef.current === "audio" && audioRef.current) {
        audioRef.current.pause();
      } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.pause();
      }
      setSpeechState("paused");
      return;
    }

    if (speechState === "paused") {
      if (modeRef.current === "audio" && audioRef.current) {
        audioRef.current.play().catch(() => {});
      } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.resume();
      }
      setSpeechState("speaking");
      return;
    }

    const rawText = extractReadableText();
    const chunks = splitIntoChunks(rawText);
    if (chunks.length === 0) return;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    activeRunIdRef.current += 1;
    const runId = activeRunIdRef.current;

    const detected = detectLanguageCode(rawText, lang);
    langCodeRef.current = detected;
    chunksRef.current = chunks;
    chunkIndexRef.current = 0;

    // For South Indian languages (ta/kn/te/ml) use /api/tts female MP3 directly;
    // for en/hi use female browser voice if available, otherwise /api/tts female MP3.
    const voices =
      typeof window !== "undefined" && "speechSynthesis" in window
        ? voicesRef.current.length > 0
          ? voicesRef.current
          : window.speechSynthesis.getVoices()
        : [];
    const hasFemaleBrowserVoice =
      (detected === "en" || detected === "hi") && Boolean(pickFemaleVoice(voices, detected));

    setSpeechState("speaking");

    if (hasFemaleBrowserVoice) {
      modeRef.current = "speech";
      setTimeout(() => {
        speakNextBrowserChunk(runId);
      }, 60);
    } else {
      modeRef.current = "audio";
      playNextAudioChunk(runId);
    }
  };

  return (
    <div className="inline-flex items-center gap-1 select-none shrink-0 notranslate">
      <button
        type="button"
        onClick={handleTogglePlayPause}
        aria-label={
          speechState === "speaking"
            ? hi
              ? "रोकें"
              : "Pause reading"
            : hi
            ? "पेज सुनें"
            : "Listen to page"
        }
        title={
          speechState === "speaking"
            ? hi
              ? "रोकने के लिए क्लिक करें"
              : "Click to Pause"
            : hi
            ? "सुनने के लिए क्लिक करें"
            : "Click to Listen"
        }
        className={`inline-flex items-center gap-1 border transition-colors cursor-pointer ${
          compact
            ? "px-1.5 sm:px-2 py-1.5 rounded-lg text-[11px] min-h-[36px]"
            : "px-1.5 xl:px-2.5 py-1 xl:py-1.5 rounded-lg xl:rounded-xl text-[10.5px] xl:text-xs min-h-[32px] xl:min-h-[40px]"
        } font-bold ${
          speechState === "speaking"
            ? "bg-[#14532D] text-white border-[#14532D]"
            : speechState === "paused"
            ? "bg-[#E86F1D] text-white border-[#E86F1D]"
            : "bg-transparent hover:bg-[#FBF2E7] text-[#2B201A] border-[#E7D8C8]"
        }`}
      >
        {speechState === "speaking" ? (
          <Pause className={compact ? "w-3.5 h-3.5" : "w-3.5 h-3.5 xl:w-4 xl:h-4"} />
        ) : speechState === "paused" ? (
          <Play className={`${compact ? "w-3.5 h-3.5" : "w-3.5 h-3.5 xl:w-4 xl:h-4"} fill-current`} />
        ) : (
          <Volume2 className={`${compact ? "w-3.5 h-3.5" : "w-3.5 h-3.5 xl:w-4 xl:h-4"} text-[#E86F1D]`} />
        )}
        <span className={compact ? "hidden sm:inline" : "hidden xl:inline"}>
          {speechState === "speaking"
            ? hi
              ? "रोकें"
              : "Pause"
            : speechState === "paused"
            ? hi
              ? "जारी रखें"
              : "Resume"
            : hi
            ? "सुनें"
            : "Listen"}
        </span>
      </button>

      {speechState !== "idle" && (
        <button
          type="button"
          onClick={stopSpeech}
          aria-label={hi ? "बंद करें" : "Stop reading"}
          title={hi ? "बंद करें" : "Stop"}
          className={`inline-flex items-center justify-center border border-[#E7D8C8] bg-[#FBF2E7] hover:bg-[#E7D8C8] text-[#2B201A] transition-colors cursor-pointer ${
            compact
              ? "p-1.5 rounded-lg min-h-[36px]"
              : "p-1.5 xl:p-2 rounded-lg xl:rounded-xl min-h-[32px] xl:min-h-[40px]"
          }`}
        >
          <Square className="w-3 h-3 fill-current" />
        </button>
      )}
    </div>
  );
}
