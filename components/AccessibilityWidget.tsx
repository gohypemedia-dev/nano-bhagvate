"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Pause, Play, Square, Volume2, X, Type } from "lucide-react";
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

  // Extract structured blocks so sentences end cleanly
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

  // Strip emojis & special symbols that cause TTS glitches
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
  const devanagariMatches = text.match(/[\u0900-\u097F]/g);
  if (devanagariMatches && devanagariMatches.length > 20) {
    return "hi-IN";
  }
  return fallbackLang === "hi" ? "hi-IN" : "en-IN";
}

function pickBestVoice(voices: SpeechSynthesisVoice[], targetLang: string): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const prefix = targetLang.split("-")[0].toLowerCase();

  // Prefer Google / Microsoft Natural / India voices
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
  const [open, setOpen] = useState(false);
  const [speechState, setSpeechState] = useState<SpeechState>("idle");
  const [rate, setRate] = useState<number>(1);
  const [fontScale, setFontScale] = useState<number>(100);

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

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.fontSize = fontScale === 100 ? "" : `${fontScale}%`;
    }
  }, [fontScale]);

  const speakNextChunk = useCallback((runId: number, currentRate: number) => {
    if (runId !== activeRunIdRef.current) return;
    const idx = chunkIndexRef.current;
    if (idx >= chunksRef.current.length) {
      currentUtteranceRef.current = null;
      setSpeechState("idle");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunksRef.current[idx]);
    utterance.lang = speechLangRef.current;
    utterance.rate = currentRate;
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
      speakNextChunk(runId, currentRate);
    };

    utterance.onerror = (ev) => {
      if (runId !== activeRunIdRef.current) return;
      if (ev.error === "interrupted" || ev.error === "canceled") return;
      chunkIndexRef.current += 1;
      speakNextChunk(runId, currentRate);
    };

    // Keep reference to prevent browser GC from killing onend
    currentUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, []);

  const handlePlayOrPause = () => {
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
    setOpen(true);

    // Small delay after cancel() prevents Chrome speechSynthesis silent-drop bug
    setTimeout(() => {
      speakNextChunk(runId, rate);
    }, 60);
  };

  const handleCycleRate = () => {
    const nextRate = rate === 1 ? 1.2 : rate === 1.2 ? 0.85 : 1;
    setRate(nextRate);
    if (speechState === "speaking") {
      window.speechSynthesis.cancel();
      activeRunIdRef.current += 1;
      const runId = activeRunIdRef.current;
      setTimeout(() => {
        speakNextChunk(runId, nextRate);
      }, 60);
    }
  };

  return (
    <div className="relative select-none shrink-0 notranslate">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={hi ? "सुनें और अक्षर आकार बदलें" : "Listen to page & adjust text size"}
        title={hi ? "सुनें और अक्षर आकार" : "Listen & Text Size"}
        className={`inline-flex items-center gap-1 border transition-colors cursor-pointer ${
          compact
            ? "px-1.5 sm:px-2 py-1.5 rounded-lg text-[11px] min-h-[36px]"
            : "px-1.5 xl:px-2.5 py-1 xl:py-1.5 rounded-lg xl:rounded-xl text-[10.5px] xl:text-xs min-h-[32px] xl:min-h-[40px]"
        } font-bold ${
          speechState === "speaking"
            ? "bg-[#14532D] text-white border-[#14532D] animate-pulse"
            : "bg-transparent hover:bg-[#FBF2E7] text-[#2B201A] border-[#E7D8C8]"
        }`}
      >
        <Volume2
          className={`${compact ? "w-3.5 h-3.5" : "w-3.5 h-3.5 xl:w-4 xl:h-4"} ${
            speechState === "speaking" ? "text-white" : "text-[#E86F1D]"
          }`}
        />
        <span className={compact ? "hidden sm:inline" : "hidden xl:inline"}>
          {speechState === "speaking"
            ? hi
              ? "सुन रहे हैं..."
              : "Listening..."
            : hi
            ? "सुनें"
            : "Listen"}
        </span>
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-2 z-50 bg-white/95 backdrop-blur-md border border-[#E7D8C8] rounded-2xl shadow-xl p-3 w-[250px] space-y-2.5 text-[#2B201A]">
          <div className="flex items-center justify-between border-b border-[#E7D8C8]/70 pb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E86F1D]">
              <Volume2 className="w-4 h-4" />
              <span>{hi ? "सुनें एवं पढ़ें" : "Listen & Read"}</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility panel"
              className="p-1 rounded-lg hover:bg-[#FBF2E7] text-[#2B201A]/70 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {supported && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePlayOrPause}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                {speechState === "speaking" ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>{hi ? "रोकें" : "Pause"}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>
                      {speechState === "paused"
                        ? hi
                          ? "जारी रखें"
                          : "Resume"
                        : hi
                        ? "पेज सुनें"
                        : "Listen Page"}
                    </span>
                  </>
                )}
              </button>

              {speechState !== "idle" && (
                <button
                  type="button"
                  onClick={stopSpeech}
                  aria-label={hi ? "बंद करें" : "Stop"}
                  className="p-2 rounded-xl bg-[#FBF2E7] hover:bg-[#E7D8C8] text-[#2B201A] transition-colors cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              )}

              <button
                type="button"
                onClick={handleCycleRate}
                title={hi ? "बोलने की गति" : "Speech Speed"}
                className="px-2.5 py-2 rounded-xl bg-[#FBF2E7] hover:bg-[#E7D8C8] text-[11px] font-bold text-[#2B201A] transition-colors cursor-pointer"
              >
                {rate}x
              </button>
            </div>
          )}

          <div className="flex items-center justify-between pt-1 border-t border-[#E7D8C8]/60">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2B201A]/75">
              <Type className="w-3.5 h-3.5 text-[#14532D]" />
              {hi ? "अक्षर का आकार" : "Text Size"}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setFontScale((s) => Math.max(90, s - 10))}
                className="px-2 py-1 rounded-lg bg-[#FBF2E7] hover:bg-[#E7D8C8] text-[11px] font-bold cursor-pointer"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontScale(100)}
                className="px-2 py-1 rounded-lg bg-[#FBF2E7] hover:bg-[#E7D8C8] text-[11px] font-bold cursor-pointer"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontScale((s) => Math.min(130, s + 10))}
                className="px-2 py-1 rounded-lg bg-[#FBF2E7] hover:bg-[#E7D8C8] text-[11px] font-bold cursor-pointer"
              >
                A+
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
