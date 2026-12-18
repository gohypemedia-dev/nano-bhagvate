"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2, Heart, Users } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SERVICE_CELLS, TRANSPARENCY_CHARTER } from "@/lib/service-cells";
import HeadingDivider from "@/components/HeadingDivider";
import {
  TextReveal,
  ParagraphReveal,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animation";

export default function ServiceCellsPage() {
  const { lang, openDonateModal } = useApp();
  const hi = lang === "hi";

  return (
    <div className="bg-[#FFF9F2] text-[#2B201A] min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-14 sm:py-20 lg:py-24 border-b border-[#E7D8C8] bg-gradient-to-b from-[#FBF2E7] to-[#FFF9F2]">
        <div className="page-container max-w-5xl text-center space-y-5">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[#E86F1D]">
            {hi ? "नमो भगवते वासुदेवाय ट्रस्ट" : "NAMO BHAGWATE VASUDEVAYA TRUST"}
          </p>
          <TextReveal>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B201A] leading-tight">
              {hi ? "राष्ट्रीय सेवा प्रकोष्ठ" : "Our National Service Cells"}
            </h1>
          </TextReveal>
          <HeadingDivider />
          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#14532D]">
            {hi
              ? "भक्ति | सेवा | संस्कार | समर्पण | मानव कल्याण"
              : "Bhakti | Seva | Sanskar | Samarpan | Human Welfare"}
          </p>
          <ParagraphReveal>
            <p className="text-sm sm:text-base md:text-lg text-[#2B201A]/85 max-w-3xl mx-auto leading-relaxed">
              {hi
                ? "हमारा विश्वास है कि धर्म केवल पूजा-पाठ तक सीमित नहीं है, बल्कि समाज के हर जरूरतमंद व्यक्ति के साथ सम्मान, सहयोग, सुरक्षा, न्याय और मानवीय संवेदना के साथ खड़े होने में प्रकट होता है। इसी संकल्प के साथ ट्रस्ट के 17 राष्ट्रीय सेवा प्रकोष्ठ समर्पित हैं।"
                : "We believe true Dharma extends beyond rituals—standing with every person who needs dignity, support, safety, justice, and compassion. Through 17 structured National Service Wings, the Trust works across spiritual, social, and humanitarian pillars."}
            </p>
          </ParagraphReveal>

          {/* 3 Core Principles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 max-w-4xl mx-auto text-left">
            {[
              {
                title: hi ? "सेवा का भाव" : "Spirit of Service",
                desc: hi
                  ? "बिना किसी भेदभाव के मानवता की सेवा।"
                  : "Serving humanity without discrimination of caste, religion, region, or status.",
              },
              {
                title: hi ? "ईमानदारी और पारदर्शिता" : "Honesty & Transparency",
                desc: hi
                  ? "जितनी क्षमता हो, उतना कार्य पूरी निष्ठा से करना।"
                  : "Working within capacity with complete integrity and accountability.",
              },
              {
                title: hi ? "व्यावहारिक सहयोग" : "Practical Support",
                desc: hi
                  ? "केवल आश्वासन नहीं, जरूरतमंद तक वास्तविक सहायता।"
                  : "Not mere promises, but real, grounded assistance reaching those in need.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-[#E7D8C8] p-4 shadow-warm-sm"
              >
                <p className="text-sm font-bold text-[#E86F1D]">{item.title}</p>
                <p className="text-xs sm:text-sm text-[#2B201A]/80 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 - 09 National Service Cells Grid */}
      <section className="py-14 sm:py-20">
        <div className="page-container max-w-6xl space-y-10">
          <div className="text-center">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2B201A]">
              {hi ? "सभी राष्ट्रीय सेवा प्रकोष्ठ" : "Explore All 17 Service Wings"}
            </h2>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CELLS.map((cell) => {
              const title = hi ? cell.titleHi : cell.titleEn;
              const tagline = hi ? cell.taglineHi : cell.taglineEn;
              const activities = hi ? cell.activitiesHi : cell.activitiesEn;

              return (
                <StaggerItem key={cell.slug}>
                  <Link
                    href={`/service-cells/${cell.slug}`}
                    className="group h-full flex flex-col justify-between rounded-2xl bg-white border border-[#E7D8C8] p-6 shadow-warm-sm hover:shadow-warm-md hover:border-[#E86F1D]/60 transition-all duration-200"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#FBF2E7] border border-[#E7D8C8] text-xs font-extrabold tracking-widest text-[#E86F1D]">
                          {cell.number}
                        </span>
                        {cell.members && cell.members.length > 0 && (
                          <div className="flex items-center gap-1.5">
                            <div className="flex -space-x-2">
                              {cell.members.filter((m) => m.image).slice(0, 3).map((m) => (
                                <img
                                  key={m.name}
                                  src={m.image}
                                  alt={m.name}
                                  className="w-7 h-7 rounded-full object-cover object-top border-2 border-white shadow-xs"
                                />
                              ))}
                            </div>
                            <span className="text-[11px] font-semibold text-[#14532D]">
                              {cell.members.length} {hi ? "प्रमुख व्यक्तित्व" : cell.members.length === 1 ? "Profile" : "Profiles"}
                            </span>
                          </div>
                        )}
                      </div>

                      <div>
                        <h3 className="font-editorial text-xl font-bold text-[#2B201A] group-hover:text-[#E86F1D] transition-colors leading-snug">
                          {title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#2B201A]/75 mt-2 leading-relaxed">
                          {tagline}
                        </p>
                      </div>

                      <ul className="space-y-1.5 pt-2 border-t border-[#E7D8C8]/70">
                        {activities.slice(0, 3).map((act) => (
                          <li
                            key={act.title}
                            className="flex items-start gap-2 text-xs text-[#2B201A]/85"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2F5A43] shrink-0 mt-0.5" />
                            <span>{act.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-3 border-t border-[#E7D8C8]/60 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#E86F1D]">
                      <span>{hi ? "विस्तार से देखें" : "View Full Details"}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Transparency & Accountability Charter */}
      <SectionReveal className="py-12 sm:py-16 bg-[#FBF2E7] border-y border-[#E7D8C8]">
        <div className="page-container max-w-4xl">
          <div className="rounded-3xl bg-white border border-[#E7D8C8] p-6 sm:p-10 shadow-warm-sm space-y-6">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#14532D]/10 text-[#14532D] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#2B201A]">
                  {hi ? TRANSPARENCY_CHARTER.titleHi : TRANSPARENCY_CHARTER.titleEn}
                </h2>
                <p className="text-xs sm:text-sm text-[#2B201A]/75 mt-1">
                  {hi ? TRANSPARENCY_CHARTER.subtitleHi : TRANSPARENCY_CHARTER.subtitleEn}
                </p>
              </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(hi ? TRANSPARENCY_CHARTER.pointsHi : TRANSPARENCY_CHARTER.pointsEn).map(
                (point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FFF9F2] border border-[#E7D8C8]/80 text-xs sm:text-sm text-[#2B201A]/90 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                )
              )}
            </ul>

            <div className="pt-2 text-center space-y-2">
              <p className="text-xs sm:text-sm font-medium text-[#2B201A]/80">
                {hi
                  ? "नर सेवा ही नारायण सेवा है। सभी गतिविधियाँ ट्रस्ट के पंजीकृत उद्देश्यों, लागू कानूनों और उपलब्ध संसाधनों के अनुरूप संचालित की जाती हैं।"
                  : "Service to humanity is service to the Divine. All activities operate strictly within the Trust's registered objectives, applicable laws, and available resources."}
              </p>
              <p className="font-hindi text-base sm:text-lg font-bold text-[#E86F1D]">
                ॥ नमो भगवते वासुदेवाय ॥
              </p>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* Bottom CTA */}
      <section className="py-14 sm:py-16">
        <div className="page-container max-w-4xl text-center space-y-5">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2B201A]">
            {hi
              ? "सेवा के इस महाअभियान से जुड़ें"
              : "Join Our Mission of Selfless Service"}
          </h2>
          <p className="text-sm sm:text-base text-[#2B201A]/80 max-w-2xl mx-auto">
            {hi
              ? "आप अपनी रुचि और योग्यता के अनुसार किसी भी राष्ट्रीय सेवा प्रकोष्ठ से जुड़कर समाज कल्याण में योगदान दे सकते हैं।"
              : "Become a member of any National Service Cell aligned with your passion and skills, or support our ongoing welfare initiatives."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/membership#join-service-cell"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-warm-sm transition-colors"
            >
              <Users className="w-4 h-4" />
              <span>{hi ? "सदस्य बनें" : "Join as a Member"}</span>
            </Link>
            <button
              type="button"
              onClick={() => openDonateModal("National Service Cells")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-warm-sm transition-colors cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>{hi ? "सहयोग / दान करें" : "Support & Donate"}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
