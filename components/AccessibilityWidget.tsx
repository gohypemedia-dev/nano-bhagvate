"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Pause, Play, Square, Volume2 } from "lucide-react";
import { useApp } from "@/context/AppContext";

type SpeechState = "idle" | "speaking" | "paused";

function extractReadableText(): string {
  const mainEl = document.querySelector("main");
  if (!mainEl) return "";

  const clone = mainEl.cloneNode(true) as HTMLElement;

  // Remove non-readable / decorative elements
  clone
    .querySelectorAll(
      "script, style, noscript, svg, button, nav, input, select, textarea, [aria-hidden='true'], .sr-only, .animate-marquee"
    )
    .forEach((el) => el.remove());

  // Skip the first <section> (Hero section) if there is content after it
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

function splitIntoChunks(text: string, maxLen = 180): string[] {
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

function detectSpeechLang(text: string, fallbackLang: string): string {
  if ((text.match(/[\u0B80-\u0BFF]/g) || []).length > 15) return "ta-IN";
  if ((text.match(/[\u0C80-\u0CFF]/g) || []).length > 15) return "kn-IN";
  if ((text.match(/[\u0C00-\u0C7F]/g) || []).length > 15) return "te-IN";
  if ((text.match(/[\u0D00-\u0D7F]/g) || []).length > 15) return "ml-IN";
  if ((text.match(/[\u0900-\u097F]/g) || []).length > 20) return "hi-IN";
  return fallbackLang === "hi" ? "hi-IN" : "en-IN";
}

function pickBestVoice(voices: SpeechSynthesisVoice[], targetLang: string): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const prefix = targetLang.split("-")[0].toLowerCase();

  const exactMatches = voices.filter((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
  const prefixMatches = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  const pool = exactMatches.length > 0 ? exactMatches : prefixMatches;
  if (!pool.length) return null;

  return (
    pool.find((v) => /google|natural|neural|swara|madhur|neerja|prabhat|heera|kalpana/i.test(v.name)) ||
    pool[0]
  );
}

export default function AccessibilityWidget({ compact = false }: { compact?: boolean }) {
  const { lang } = useApp();
  const pathname = usePathname();
  const hi = lang === "hi";

  const [supported, setSupported] = useState(false);
  const [speechState, setSpeechState] = useState<SpeechState>("idle");

  const chunksRef = useRef<string[]>([]);
  const chunkIndexRef = useRef<number>(0);
  const activeRunIdRef = useRef<number>(0);
  const speechLangRef = useRef<string>("en-IN");
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setSupported(true);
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
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakNextChunk = useCallback((runId: number) => {
    if (runId !== activeRunIdRef.current) return;
    const idx = chunkIndexRef.current;
    if (idx >= chunksRef.current.length) {
      currentUtteranceRef.current = null;
      setSpeechState("idle");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunksRef.current[idx]);
    utterance.lang = speechLangRef.current;
    utterance.rate = 1;
    utterance.pitch = 1;

    const voices =
      voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
    const bestVoice = pickBestVoice(voices, speechLangRef.current);
    if (bestVoice) {
      utterance.voice = bestVoice;
      utterance.lang = bestVoice.lang;
    }

    utterance.onend = () => {
      if (runId !== activeRunIdRef.current) return;
      chunkIndexRef.current += 1;
      speakNextChunk(runId);
    };

    utterance.onerror = (ev) => {
      if (runId !== activeRunIdRef.current) return;
      if (ev.error === "interrupted" || ev.error === "canceled") return;
      chunkIndexRef.current += 1;
      speakNextChunk(runId);
    };

    currentUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, []);

  const handleTogglePlayPause = () => {
    if (!supported) return;

    if (speechState === "speaking") {
      window.speechSynthesis.pause();
      setSpeechState("paused");
      return;
    }

    if (speechState === "paused") {
      window.speechSynthesis.resume();
      setSpeechState("speaking");
      return;
    }

    const rawText = extractReadableText();
    const chunks = splitIntoChunks(rawText);
    if (chunks.length === 0) return;

    window.speechSynthesis.cancel();
    activeRunIdRef.current += 1;
    const runId = activeRunIdRef.current;

    chunksRef.current = chunks;
    chunkIndexRef.current = 0;
    speechLangRef.current = detectSpeechLang(rawText, lang);

    setSpeechState("speaking");
    setTimeout(() => {
      speakNextChunk(runId);
    }, 60);
  };

  if (!supported) return null;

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
