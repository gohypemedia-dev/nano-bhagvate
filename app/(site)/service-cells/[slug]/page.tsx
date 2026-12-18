"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Heart,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { findServiceCell, SERVICE_CELLS, TRANSPARENCY_CHARTER } from "@/lib/service-cells";

export default function ServiceCellDetailPage() {
  const params = useParams<{ slug: string }>();
  const { lang, openDonateModal } = useApp();
  const hi = lang === "hi";

  const cell = findServiceCell(params?.slug ?? "");
  if (!cell) {
    notFound();
  }

  const currentIdx = SERVICE_CELLS.findIndex((c) => c.slug === cell.slug);
  const prevCell = currentIdx > 0 ? SERVICE_CELLS[currentIdx - 1] : null;
  const nextCell =
    currentIdx >= 0 && currentIdx < SERVICE_CELLS.length - 1
      ? SERVICE_CELLS[currentIdx + 1]
      : null;

  const title = hi ? cell.titleHi : cell.titleEn;
  const tagline = hi ? cell.taglineHi : cell.taglineEn;
  const intro = hi ? cell.introHi : cell.introEn;
  const objective = hi ? cell.objectiveHi : cell.objectiveEn;
  const activities = hi ? cell.activitiesHi : cell.activitiesEn;
  const pledge = hi ? cell.pledgeHi : cell.pledgeEn;

  return (
    <div className="bg-[#FFF9F2] text-[#2B201A] min-h-screen">
      {/* Executive Hero Banner */}
      <section className="relative py-10 sm:py-14 border-b border-[#E7D8C8] bg-gradient-to-b from-[#FBF2E7] via-[#FDF7EF] to-[#FFF9F2]">
        <div className="page-container max-w-6xl space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <h1 className="font-editorial text-2xl sm:text-4xl lg:text-[42px] font-bold text-[#2B201A] leading-tight">
                {title}
              </h1>
              <p className="text-sm sm:text-base font-medium text-[#2B201A]/75 leading-relaxed">
                {tagline}
              </p>
            </div>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href={`/membership?cell=${cell.slug}#join-service-cell`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] text-white text-xs font-bold uppercase tracking-wider shadow-warm-sm transition-colors"
              >
                <Users className="w-4 h-4" />
                <span>{hi ? "प्रकोष्ठ से जुड़ें" : "Join This Cell"}</span>
              </Link>
              <button
                type="button"
                onClick={() => openDonateModal(cell.titleEn)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white text-xs font-bold uppercase tracking-wider shadow-warm-sm transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>{hi ? "सहयोग करें" : "Support Cell"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-14">
        <div className="page-container max-w-6xl space-y-12">
          {/* 1. TOP SECTION: Cell Members & Advisors */}
          {cell.members && cell.members.length > 0 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7D8C8] pb-3.5">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-7 rounded-full bg-[#E86F1D]" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E86F1D]">
                      {hi ? "नेतृत्व एवं मार्गदर्शन" : "LEADERSHIP & ADVISORY"}
                    </p>
                    <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#2B201A]">
                      {hi ? "प्रकोष्ठ के प्रमुख व्यक्तित्व" : "Wing Advisors & Profiles"}
                    </h2>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14532D]/10 text-[#14532D] text-xs font-bold uppercase tracking-wider">
                  <Users className="w-3.5 h-3.5" />
                  {cell.members.length}
                </span>
              </div>

              {(cell.disclaimerEn || cell.disclaimerHi) && (
                <div className="rounded-xl bg-[#FBF2E7] border border-[#E7D8C8] px-4 py-2.5 text-xs text-[#5C4D43] leading-relaxed">
                  {hi ? cell.disclaimerHi : cell.disclaimerEn}
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {cell.members.map((member) => (
                  <div
                    key={member.name}
                    className="h-full bg-white border border-[#E7D8C8]/80 hover:border-[#E86F1D] rounded-2xl p-2.5 shadow-[0_4px_16px_-4px_rgba(43,32,26,0.06)] hover:shadow-[0_12px_28px_-6px_rgba(232,111,29,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
                  >
                    <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#FAF3EC] ring-1 ring-black/5 flex items-center justify-center">
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                        />
                      ) : (
                        <span className="font-editorial text-2xl sm:text-3xl font-bold text-[#E86F1D]">
                          {member.name
                            .split(" ")
                            .filter(Boolean)
                            .slice(0, 2)
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      )}
                    </div>
                    <div className="pt-2.5 pb-1 w-full flex flex-col items-center justify-center min-h-[54px]">
                      <h3 className="font-sans font-bold text-[11px] sm:text-xs text-[#1E1612] uppercase tracking-wide leading-tight line-clamp-1 group-hover:text-[#E86F1D] transition-colors">
                        {member.name}
                      </h3>
                      <p className="font-sans text-[9px] sm:text-[10px] font-semibold text-[#8C6B3E] uppercase tracking-wider mt-1 line-clamp-2 px-0.5 leading-snug">
                        {member.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Overview & Objective (2-Column Executive Summary) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E7D8C8] border-l-4 border-l-[#E86F1D] p-6 sm:p-8 shadow-warm-sm space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#E86F1D]">
                {hi ? "परिचय" : "Overview"}
              </h2>
              <p className="text-sm sm:text-base text-[#2B201A]/85 leading-relaxed">{intro}</p>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#14532D]/[0.04] border border-[#14532D]/20 p-6 sm:p-8 flex flex-col justify-center space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#14532D]">
                {hi ? "मुख्य उद्देश्य" : "Core Objective"}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#2B201A] leading-relaxed">
                {objective}
              </p>
            </div>
          </div>

          {/* 3. Key Focus Areas (Numbered Cards) */}
          <div className="space-y-5">
            <div className="flex items-center gap-3 border-b border-[#E7D8C8] pb-3.5">
              <span className="w-1.5 h-7 rounded-full bg-[#14532D]" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#14532D]">
                  {hi ? "सेवा एवं कार्ययोजना" : "ACTION PILLARS"}
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#2B201A]">
                  {hi ? "प्रमुख कार्यक्षेत्र" : "Key Focus Areas"}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activities.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-[#E7D8C8] hover:border-[#E86F1D]/60 p-5 shadow-warm-xs hover:shadow-warm-sm transition-all duration-200 flex flex-col gap-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#FBF2E7] border border-[#E7D8C8] text-xs font-extrabold text-[#E86F1D] shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-[#2B201A] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#2B201A]/75 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Pledge Banner */}
          <div className="rounded-3xl bg-gradient-to-br from-[#FBF2E7] to-[#FDF7EF] border border-[#E7D8C8] p-6 sm:p-10 text-center space-y-3 shadow-warm-xs">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E86F1D]">
              {hi ? "हमारा संकल्प" : "OUR PLEDGE"}
            </p>
            <p className="font-editorial text-lg sm:text-2xl font-bold text-[#2B201A] max-w-3xl mx-auto leading-relaxed">
              “{pledge}”
            </p>
          </div>

          {/* 5. Transparency Mini-Note */}
          <div className="rounded-2xl bg-white border border-[#E7D8C8] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5 text-[#14532D] font-bold text-sm sm:text-base">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>{hi ? TRANSPARENCY_CHARTER.titleHi : TRANSPARENCY_CHARTER.titleEn}</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(hi ? TRANSPARENCY_CHARTER.pointsHi : TRANSPARENCY_CHARTER.pointsEn).map(
                (point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#2B201A]/80 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* 6. Bottom CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href={`/membership?cell=${cell.slug}#join-service-cell`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-warm-sm transition-colors"
            >
              <Users className="w-4 h-4" />
              <span>{hi ? "इस प्रकोष्ठ से जुड़ें" : "Join This Service Cell"}</span>
            </Link>
            <button
              type="button"
              onClick={() => openDonateModal(cell.titleEn)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-warm-sm transition-colors cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>{hi ? "इस प्रकोष्ठ में सहयोग करें" : "Support This Cell"}</span>
            </button>
          </div>

          {/* Prev / Next Cell Navigation */}
          <div className="pt-6 border-t border-[#E7D8C8] flex items-center justify-between gap-4">
            {prevCell ? (
              <Link
                href={`/service-cells/${prevCell.slug}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#2B201A] hover:text-[#E86F1D] transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span className="truncate max-w-[180px] sm:max-w-xs">
                  {prevCell.number}. {hi ? prevCell.titleHi : prevCell.titleEn}
                </span>
              </Link>
            ) : (
              <span />
            )}

            {nextCell && (
              <Link
                href={`/service-cells/${nextCell.slug}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#2B201A] hover:text-[#E86F1D] transition-colors text-right"
              >
                <span className="truncate max-w-[180px] sm:max-w-xs">
                  {nextCell.number}. {hi ? nextCell.titleHi : nextCell.titleEn}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
