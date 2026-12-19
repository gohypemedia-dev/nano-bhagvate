"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
  FlaskConical,
  HeartPulse,
  Scale,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import HeadingDivider from "@/components/HeadingDivider";
import { SERVICE_CELLS } from "@/lib/service-cells";
import { UP_DISTRICT_OFFICERS, UP_LEADERSHIP_PROFILES } from "@/data/up-directory";

type CouncilCategory =
  | "all"
  | "ias"
  | "police"
  | "judiciary"
  | "saints"
  | "social"
  | "representatives"
  | "doctors"
  | "teachers"
  | "scientists";

interface CouncilProfile {
  name: string;
  subtitle: string;
  image?: string;
  category: Exclude<CouncilCategory, "all">;
}

function buildCouncilProfiles(): CouncilProfile[] {
  const list: CouncilProfile[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: CouncilProfile) => {
    const key = `${item.category}:${item.name.toUpperCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    list.push(item);
  };

  for (const cell of SERVICE_CELLS) {
    for (const m of cell.members) {
      const upperName = m.name.toUpperCase();
      const upperSub = m.subtitle.toUpperCase();

      if (cell.slug === "sanatan-culture") {
        pushUnique({ ...m, category: "saints" });
      } else if (cell.slug === "national-social-service") {
        pushUnique({ ...m, category: "social" });
      } else if (cell.slug === "public-representatives") {
        pushUnique({ ...m, category: "representatives" });
      } else if (
        upperName.startsWith("JUSTICE") ||
        upperSub.includes("ADVOCATE") ||
        upperSub.includes("SOLICITOR")
      ) {
        pushUnique({ ...m, category: "judiciary" });
      } else if (upperSub.includes("OSD")) {
        pushUnique({ ...m, category: "police" });
      } else if (upperSub.includes("HEALTH")) {
        pushUnique({ ...m, category: "doctors" });
      } else if (upperSub.includes("EDUCATION")) {
        pushUnique({ ...m, category: "teachers" });
      } else {
        pushUnique({ ...m, category: "ias" });
      }
    }
  }

  for (const o of UP_DISTRICT_OFFICERS) {
    pushUnique({
      name: o.name.toUpperCase(),
      subtitle: `${o.designation.toUpperCase()} • ${o.district.toUpperCase()} (${o.cadreOrBatch.toUpperCase()})`,
      image: o.image,
      category: o.type === "dm" ? "ias" : "police",
    });
  }

  for (let i = 1; i <= 14; i++) {
    const num = String(i).padStart(2, "0");
    pushUnique({
      name: `IAS & ADMINISTRATION (${num})`,
      subtitle: "IAS & ADMINISTRATION • UTTAR PRADESH",
      image: `/images/councils/ias/ias-dec19-${num}.jpg`,
      category: "ias",
    });
  }

  for (const p of UP_LEADERSHIP_PROFILES) {
    if (p.category === "constitutional" && p.image) {
      pushUnique({
        name: p.name.toUpperCase(),
        subtitle: p.designation.toUpperCase(),
        image: p.image,
        category: "representatives",
      });
    }
  }

  return list;
}

export default function CouncilsPage() {
  const { lang } = useApp();
  const hi = lang === "hi";

  const [activeCat, setActiveCat] = useState<CouncilCategory>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("cat") as CouncilCategory | null;
    if (
      param &&
      ["all", "ias", "police", "judiciary", "saints", "social", "representatives", "doctors", "teachers", "scientists"].includes(param)
    ) {
      setActiveCat(param);
    }
  }, []);

  const allProfiles = useMemo(() => buildCouncilProfiles(), []);

  const categories: {
    key: CouncilCategory;
    labelEn: string;
    labelHi: string;
    icon: React.ElementType;
  }[] = [
    { key: "all", labelEn: "All Councils", labelHi: "सभी परिषद", icon: Users },
    { key: "ias", labelEn: "IAS & Administration", labelHi: "प्रशासनिक (IAS)", icon: Award },
    { key: "police", labelEn: "Police & Security", labelHi: "पुलिस एवं सुरक्षा", icon: Shield },
    { key: "judiciary", labelEn: "Judiciary & Legal", labelHi: "न्याय एवं विधि", icon: Scale },
    { key: "saints", labelEn: "Saints & Spiritual", labelHi: "संत एवं आध्यात्मिक", icon: Sparkles },
    { key: "social", labelEn: "Social Workers", labelHi: "समाजसेवी", icon: Users },
    { key: "representatives", labelEn: "Public Representatives", labelHi: "जनप्रतिनिधि", icon: Award },
    { key: "doctors", labelEn: "Doctors & Medical", labelHi: "चिकित्सा एवं डॉक्टर", icon: HeartPulse },
    { key: "teachers", labelEn: "Teachers & Educators", labelHi: "शिक्षक एवं शिक्षाविद्", icon: BookOpen },
    { key: "scientists", labelEn: "Scientists & Researchers", labelHi: "वैज्ञानिक एवं शोधकर्ता", icon: FlaskConical },
  ];

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: allProfiles.length };
    for (const p of allProfiles) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [allProfiles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProfiles.filter((p) => {
      if (activeCat !== "all" && p.category !== activeCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q)
      );
    });
  }, [allProfiles, activeCat, query]);

  return (
    <div className="bg-[#FFF9F2] text-[#2B201A] min-h-screen">
      {/* Hero Banner */}
      <section className="py-10 sm:py-14 border-b border-[#E7D8C8] bg-gradient-to-b from-[#FBF2E7] to-[#FFF9F2]">
        <div className="page-container max-w-6xl text-center space-y-4">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#E86F1D]">
            {hi ? "राष्ट्रीय विशेषज्ञ एवं नेतृत्व परिषद" : "NATIONAL EXPERT COUNCILS"}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B201A] leading-tight">
            {hi
              ? "विशेषज्ञ परिषद एवं प्रेरणादायी व्यक्तित्व"
              : "Expert Councils & Leadership Directory"}
          </h1>
          <HeadingDivider />
          <p className="text-xs sm:text-sm md:text-base text-[#2B201A]/80 max-w-3xl mx-auto leading-relaxed">
            {hi
              ? "प्रशासन, पुलिस, न्यायपालिका, चिकित्सा, शिक्षा, विज्ञान, अध्यात्म, समाजसेवा और जनप्रतिनिधित्व से जुड़े प्रतिष्ठित व्यक्तित्वों की श्रेणी-वार निर्देशिका।"
              : "Structured directory across Administration, Police, Judiciary, Healthcare, Education, Science, Spirituality, Social Work, and Public Leadership."}
          </p>

          <div className="max-w-4xl mx-auto rounded-2xl bg-white border border-[#E7D8C8] px-4 py-3 text-left flex items-start gap-2.5 shadow-warm-xs">
            <ShieldCheck className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
            <p className="text-[11px] sm:text-xs text-[#2B201A]/80 leading-relaxed">
              <strong className="text-[#14532D]">
                {hi ? "सूचनात्मक नीति:" : "Directory Note:"}
              </strong>{" "}
              {hi
                ? "यहाँ प्रदर्शित संवैधानिक, प्रशासनिक, न्यायिक और सामाजिक व्यक्तित्व केवल जन-प्रेरणा एवं सार्वजनिक संदर्भ हेतु हैं; इन्हें बिना औपचारिक सहमति के ट्रस्ट का आधिकारिक पदाधिकारी नहीं माना जाए।"
                : "Public officials, jurists, and renowned changemakers are featured solely for public reference and inspiration, not as official office-bearers of the Trust without formal authorization."}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Search */}
      <section className="py-5 border-b border-[#E7D8C8]/70 bg-white/80 sticky top-[68px] xl:top-[80px] z-30 backdrop-blur-md">
        <div className="page-container max-w-6xl space-y-3">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8C6B3E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  hi ? "नाम, पद, जिला या विभाग खोजें..." : "Search by name, designation, or district..."
                }
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E7D8C8] bg-white text-sm focus:outline-none focus:border-[#E86F1D]"
              />
            </div>
            <span className="text-xs font-bold text-[#14532D] px-3 py-1.5 rounded-xl bg-[#14532D]/10 self-start sm:self-auto">
              {filtered.length} {hi ? "प्रोफाइल" : "Profiles"}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const count = counts[cat.key] || 0;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCat(cat.key)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    activeCat === cat.key
                      ? "bg-[#E86F1D] text-white shadow-xs"
                      : "bg-[#FBF2E7] text-[#2B201A]/80 hover:bg-[#E7D8C8]/60"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{hi ? cat.labelHi : cat.labelEn}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      activeCat === cat.key
                        ? "bg-white/20 text-white"
                        : "bg-white text-[#8C6B3E]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Profiles Grid */}
      <section className="py-10 sm:py-14">
        <div className="page-container max-w-6xl space-y-8">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filtered.map((member) => (
                <div
                  key={`${member.category}-${member.name}`}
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
                      <span className="font-editorial text-2xl font-bold text-[#E86F1D]">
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
          ) : (
            <div className="rounded-3xl bg-white border border-[#E7D8C8] p-10 text-center max-w-xl mx-auto space-y-4">
              <p className="font-editorial text-xl font-bold text-[#2B201A]">
                {hi
                  ? "इस श्रेणी में प्रोफाइल जोड़ी जा रही हैं"
                  : "Council Profiles Updating Soon"}
              </p>
              <p className="text-xs sm:text-sm text-[#2B201A]/75 leading-relaxed">
                {hi
                  ? "यदि आप चिकित्सा, शिक्षा, विज्ञान या समाजसेवा से जुड़े विशेषज्ञ हैं और ट्रस्ट की परिषद से जुड़ना चाहते हैं, तो कृपया सदस्यता प्रकोष्ठ के माध्यम से जुड़ें।"
                  : "Experts from Healthcare, Education, and Science wishing to contribute to our mission can connect via our National Service Cells."}
              </p>
              <Link
                href="/membership#join-service-cell"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>{hi ? "प्रकोष्ठ से जुड़ें" : "Join a Service Cell"}</span>
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
