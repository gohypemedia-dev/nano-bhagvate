"use client";

import React from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Heart, ShieldCheck, Users } from "lucide-react";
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
      {/* Header Banner */}
      <section className="py-12 sm:py-16 border-b border-[#E7D8C8] bg-gradient-to-b from-[#FBF2E7] to-[#FFF9F2]">
        <div className="page-container max-w-4xl space-y-4">
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#2B201A] leading-tight">
            {title}
          </h1>

          <p className="text-sm sm:text-base font-medium text-[#2B201A]/80">{tagline}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="page-container max-w-4xl space-y-10">
          {/* Intro + Objective */}
          <div className="grid grid-cols-1 gap-6">
            <div className="rounded-2xl bg-white border border-[#E7D8C8] p-6 sm:p-8 shadow-warm-sm space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#E86F1D]">
                {hi ? "परिचय" : "Overview"}
              </h2>
              <p className="text-sm sm:text-base text-[#2B201A]/85 leading-relaxed">{intro}</p>
            </div>

            <div className="rounded-2xl bg-[#14532D]/5 border border-[#14532D]/20 p-6 sm:p-8 space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#14532D]">
                {hi ? "उद्देश्य" : "Objective"}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#2B201A] leading-relaxed">
                {objective}
              </p>
            </div>
          </div>

          {/* Key Activities */}
          <div className="space-y-5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2B201A]">
              {hi ? "प्रमुख कार्यक्षेत्र" : "Key Focus Areas"}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activities.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-[#E7D8C8] p-5 shadow-warm-xs"
                >
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#2B201A]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#2B201A]/75 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pledge */}
          <div className="rounded-3xl bg-[#FBF2E7] border border-[#E7D8C8] p-6 sm:p-8 text-center space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E86F1D]">
              {hi ? "हमारा संकल्प" : "OUR PLEDGE"}
            </p>
            <p className="font-editorial text-lg sm:text-xl font-bold text-[#2B201A] max-w-2xl mx-auto leading-relaxed">
              “{pledge}”
            </p>
          </div>

          {/* Transparency Mini-Note */}
          <div className="rounded-2xl bg-white border border-[#E7D8C8] p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#14532D] font-bold text-sm">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>{hi ? TRANSPARENCY_CHARTER.titleHi : TRANSPARENCY_CHARTER.titleEn}</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(hi ? TRANSPARENCY_CHARTER.pointsHi : TRANSPARENCY_CHARTER.pointsEn).map(
                (point) => (
                  <li key={point} className="flex items-start gap-2 text-xs text-[#2B201A]/80">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#14532D] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* CTA Buttons */}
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
