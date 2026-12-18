"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Pause, Play, Square, Volume2, X, Type } from "lucide-react";
import { useApp } from "@/context/AppContext";

type SpeechState = "idle" | "speaking" | "paused";

function splitIntoChunks(text: string, maxLen = 220): string[] {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return [];

  const rawSentences = cleaned.split(/(?<=[।.!?])\s+/);
  const chunks: string[] = [];
  let current = "";

  for (const sentence of rawSentences) {
    if (!sentence.trim()) continue;
    if ((current + " " + sentence).trim().length <= maxLen) {
      current = (current + " " + sentence).trim();
    } else {
      if (current) chunks.push(current);
      if (sentence.length <= maxLen) {
        current = sentence.trim();
      } else {
        const words = sentence.split(" ");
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

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setSupported(true);
    }
  }, []);

  const stopSpeech = useCallback(() => {
    activeRunIdRef.current += 1;
    chunksRef.current = [];
    chunkIndexRef.current = 0;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeechState("idle");
  }, []);

  // Stop speech when navigating between pages
  useEffect(() => {
    stopSpeech();
  }, [pathname, stopSpeech]);

  // Cancel speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Apply root font size scale
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.fontSize = fontScale === 100 ? "" : `${fontScale}%`;
    }
  }, [fontScale]);

  const speakNextChunk = useCallback(
    (runId: number, currentRate: number) => {
      if (runId !== activeRunIdRef.current) return;
      const idx = chunkIndexRef.current;
      if (idx >= chunksRef.current.length) {
        setSpeechState("idle");
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunksRef.current[idx]);
      utterance.lang = speechLangRef.current;
      utterance.rate = currentRate;

      const voices = window.speechSynthesis.getVoices();
      const langPrefix = speechLangRef.current.split("-")[0];
      const preferredVoice =
        voices.find((v) => v.lang === speechLangRef.current) ||
        voices.find((v) => v.lang.startsWith(langPrefix));
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onend = () => {
        if (runId !== activeRunIdRef.current) return;
        chunkIndexRef.current += 1;
        speakNextChunk(runId, currentRate);
      };

      utterance.onerror = () => {
        if (runId !== activeRunIdRef.current) return;
        setSpeechState("idle");
      };

      window.speechSynthesis.speak(utterance);
    },
    []
  );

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

    // Start fresh reading of <main>
    const mainEl = document.querySelector("main");
    const rawText = mainEl ? mainEl.innerText : document.body.innerText;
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
    speakNextChunk(runId, rate);
  };

  const handleCycleRate = () => {
    const nextRate = rate === 1 ? 1.2 : rate === 1.2 ? 0.85 : 1;
    setRate(nextRate);
    if (speechState === "speaking") {
      // Restart from current chunk at new speed
      window.speechSynthesis.cancel();
      activeRunIdRef.current += 1;
      const runId = activeRunIdRef.current;
      speakNextChunk(runId, nextRate);
    }
  };

  return (
    <div className="relative select-none shrink-0 notranslate">
      {/* Header Inline Button matching Language Selector */}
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

          {/* Read Aloud Controls */}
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

          {/* Font Size Controls */}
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
