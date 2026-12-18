"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Building2,
  ExternalLink,
  MapPin,
  Search,
  Shield,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import HeadingDivider from "@/components/HeadingDivider";
import {
  UP_CABINET_MINISTERS,
  UP_DISTRICT_OFFICERS,
  UP_DISTRICTS,
  UP_DIVISIONS,
  UP_LEADERSHIP_PROFILES,
  UP_POLICE_HIERARCHY,
} from "@/data/up-directory";

type TabKey =
  | "all"
  | "leadership"
  | "admin-police"
  | "cabinet"
  | "divisions"
  | "districts";

export default function UpDirectoryPage() {
  const { lang } = useApp();
  const hi = lang === "hi";

  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [query, setQuery] = useState("");
  const [selectedDivision, setSelectedDivision] = useState<string>("all");

  const q = query.trim().toLowerCase();

  const filteredLeadership = useMemo(() => {
    return UP_LEADERSHIP_PROFILES.filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.nameHi.toLowerCase().includes(q) ||
        p.designation.toLowerCase().includes(q) ||
        p.designationHi.toLowerCase().includes(q) ||
        p.responsibilities.toLowerCase().includes(q)
      );
    });
  }, [q]);

  const constitutionalList = filteredLeadership.filter((p) => p.category === "constitutional");
  const adminPoliceList = filteredLeadership.filter(
    (p) => p.category === "ias" || p.category === "ips"
  );

  const filteredCabinet = useMemo(() => {
    return UP_CABINET_MINISTERS.filter((m) => {
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.nameHi.toLowerCase().includes(q) ||
        m.portfolio.toLowerCase().includes(q) ||
        m.portfolioHi.toLowerCase().includes(q)
      );
    });
  }, [q]);

  const filteredDivisions = useMemo(() => {
    return UP_DIVISIONS.filter((d) => {
      if (!q) return true;
      return d.name.toLowerCase().includes(q) || d.nameHi.toLowerCase().includes(q);
    });
  }, [q]);

  const filteredDistrictOfficers = useMemo(() => {
    return UP_DISTRICT_OFFICERS.filter((o) => {
      const divOk =
        selectedDivision === "all" ||
        UP_DISTRICTS.some(
          (d) => d.name === o.district && d.division === selectedDivision
        );
      if (!divOk) return false;
      if (!q) return true;
      return (
        o.name.toLowerCase().includes(q) ||
        o.nameHi.toLowerCase().includes(q) ||
        o.district.toLowerCase().includes(q) ||
        o.districtHi.toLowerCase().includes(q) ||
        o.designation.toLowerCase().includes(q) ||
        o.designationHi.toLowerCase().includes(q)
      );
    });
  }, [q, selectedDivision]);

  const filteredDistricts = useMemo(() => {
    return UP_DISTRICTS.filter((d) => {
      const divOk = selectedDivision === "all" || d.division === selectedDivision;
      if (!divOk) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.nameHi.toLowerCase().includes(q) ||
        d.division.toLowerCase().includes(q) ||
        d.divisionHi.toLowerCase().includes(q) ||
        (d.dmNote && d.dmNote.toLowerCase().includes(q))
      );
    });
  }, [q, selectedDivision]);

  const tabs: { key: TabKey; label: string }[] = [
    { key: "all", label: hi ? "सभी श्रेणियाँ" : "All Sections" },
    { key: "leadership", label: hi ? "संवैधानिक नेतृत्व" : "Governor & CM" },
    { key: "admin-police", label: hi ? "IAS एवं पुलिस" : "Top IAS & IPS" },
    { key: "cabinet", label: hi ? "मंत्रिपरिषद (14)" : "Cabinet (14)" },
    { key: "divisions", label: hi ? "18 मंडल" : "18 Divisions" },
    { key: "districts", label: hi ? "75 जिले (DM)" : "75 Districts (DM)" },
  ];

  const showConstitutional = activeTab === "all" || activeTab === "leadership";
  const showAdminPolice = activeTab === "all" || activeTab === "admin-police";
  const showCabinet = activeTab === "all" || activeTab === "cabinet";
  const showDivisions = activeTab === "all" || activeTab === "divisions";
  const showDistricts = activeTab === "all" || activeTab === "districts";

  return (
    <div className="bg-[#FFF9F2] text-[#2B201A] min-h-screen">
      {/* Hero Banner */}
      <section className="py-10 sm:py-14 border-b border-[#E7D8C8] bg-gradient-to-b from-[#FBF2E7] to-[#FFF9F2]">
        <div className="page-container max-w-6xl space-y-5 text-center">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#E86F1D]">
            {hi
              ? "सार्वजनिक प्रशासन सूचना निर्देशिका"
              : "PUBLIC ADMINISTRATION INFORMATION DIRECTORY"}
          </p>
          <h1 className="font-editorial text-2xl sm:text-4xl lg:text-5xl font-bold text-[#2B201A] leading-tight">
            {hi
              ? "उत्तर प्रदेश शासन एवं प्रशासनिक निर्देशिका"
              : "Uttar Pradesh – Government & Administration Directory"}
          </h1>
          <HeadingDivider />
          <p className="text-xs sm:text-sm md:text-base text-[#2B201A]/80 max-w-3xl mx-auto leading-relaxed">
            {hi
              ? "राज्यपाल, मुख्यमंत्री, उपमुख्यमंत्री, मंत्रिपरिषद, मुख्य सचिव, पुलिस महानिदेशक (DGP), 18 प्रशासनिक मंडल एवं सभी 75 जिलों की आधिकारिक सार्वजनिक प्रशासन सूचना।"
              : "Consolidated public-administration reference covering Uttar Pradesh's Constitutional Leadership, Cabinet Ministers, Top IAS & IPS Administration, 18 Administrative Divisions, and all 75 Districts."}
          </p>

          {/* Publication Policy Notice */}
          <div className="max-w-4xl mx-auto rounded-2xl bg-white border border-[#E7D8C8] px-4 py-3 text-left flex items-start gap-2.5 shadow-warm-xs">
            <ShieldCheck className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
            <p className="text-[11px] sm:text-xs text-[#2B201A]/80 leading-relaxed">
              <strong className="text-[#14532D]">
                {hi ? "प्रकाशन नीति:" : "Publication Policy:"}
              </strong>{" "}
              {hi
                ? "यह केवल एक सार्वजनिक प्रशासन सूचना निर्देशिका है। किसी भी सरकारी अधिकारी या संवैधानिक पदधारी को बिना औपचारिक सहमति के नमो भगवते वासुदेवाय ट्रस्ट का सदस्य, संरक्षक या पदाधिकारी नहीं माना जाए।"
                : "This is an informational public-administration directory. No government official or constitutional authority is presented as a member, patron, advisor, or office-bearer of Namo Bhagwate Vasudevaya Trust without formal authorization."}
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className="py-6 border-b border-[#E7D8C8]/70 bg-white/70 sticky top-[68px] xl:top-[80px] z-30 backdrop-blur-md">
        <div className="page-container max-w-6xl space-y-3">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8C6B3E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  hi
                    ? "नाम, पद, विभाग या जिला खोजें..."
                    : "Search by name, designation, portfolio, or district..."
                }
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E7D8C8] bg-white text-sm focus:outline-none focus:border-[#E86F1D]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    activeTab === tab.key
                      ? "bg-[#E86F1D] text-white shadow-xs"
                      : "bg-[#FBF2E7] text-[#2B201A]/80 hover:bg-[#E7D8C8]/60"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Directory Content */}
      <section className="py-10 sm:py-14">
        <div className="page-container max-w-6xl space-y-12">
          {/* 1. Constitutional & Executive Leadership */}
          {showConstitutional && constitutionalList.length > 0 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 border-b border-[#E7D8C8] pb-3">
                <span className="w-1.5 h-7 rounded-full bg-[#E86F1D]" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E86F1D]">
                    {hi ? "राज्य का शीर्ष नेतृत्व" : "SECTION 01"}
                  </p>
                  <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#2B201A]">
                    {hi
                      ? "सर्वोच्च संवैधानिक एवं प्रशासनिक नेतृत्व"
                      : "Constitutional & Executive Leadership"}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {constitutionalList.map((p) => (
                  <div
                    key={p.name}
                    className="rounded-2xl bg-white border border-[#E7D8C8] p-4 shadow-warm-xs flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-3">
                      {p.image && (
                        <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#FAF3EC]">
                          <Image
                            src={p.image}
                            alt={hi ? p.nameHi : p.name}
                            fill
                            className="object-cover object-top"
                            sizes="(max-width: 640px) 100vw, 25vw"
                          />
                        </div>
                      )}
                      <div>
                        <h3 className="font-editorial text-lg font-bold text-[#2B201A]">
                          {hi ? p.nameHi : p.name}
                        </h3>
                        <p className="text-xs font-bold text-[#E86F1D] mt-0.5">
                          {hi ? p.designationHi : p.designation}
                        </p>
                        <p className="text-[11px] text-[#8C6B3E] font-semibold mt-1">
                          {hi ? p.officeHi : p.office}
                        </p>
                        <p className="text-xs text-[#2B201A]/75 mt-2 leading-relaxed">
                          {hi ? p.responsibilitiesHi : p.responsibilities}
                        </p>
                      </div>
                    </div>
                    <a
                      href={p.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#14532D] hover:text-[#E86F1D] pt-2 border-t border-[#E7D8C8]/60"
                    >
                      <span>{hi ? "आधिकारिक वेबसाइट" : "Official Portal"}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Top IAS & Police Leadership */}
          {showAdminPolice && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-[#E7D8C8] pb-3">
                <span className="w-1.5 h-7 rounded-full bg-[#14532D]" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#14532D]">
                    {hi ? "वरिष्ठ प्रशासनिक एवं पुलिस अधिकारी" : "SECTION 02 & 03"}
                  </p>
                  <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#2B201A]">
                    {hi ? "शीर्ष IAS एवं IPS अधिकारी" : "Top IAS & Police (IPS) Administration"}
                  </h2>
                </div>
              </div>

              {adminPoliceList.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {adminPoliceList.map((p) => (
                    <div
                      key={p.name}
                      className="rounded-2xl bg-white border border-[#E7D8C8] p-5 shadow-warm-xs flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FBF2E7] border border-[#E7D8C8] text-[10px] font-extrabold uppercase tracking-wider text-[#E86F1D]">
                          {p.service}
                        </span>
                        <h3 className="font-editorial text-lg font-bold text-[#2B201A]">
                          {hi ? p.nameHi : p.name}
                        </h3>
                        <p className="text-xs font-bold text-[#14532D]">
                          {hi ? p.designationHi : p.designation}
                        </p>
                        <p className="text-[11px] text-[#8C6B3E] font-semibold">
                          {hi ? p.officeHi : p.office}
                        </p>
                        <p className="text-xs text-[#2B201A]/75 pt-1 leading-relaxed">
                          {hi ? p.responsibilitiesHi : p.responsibilities}
                        </p>
                      </div>
                      <a
                        href={p.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#14532D] hover:text-[#E86F1D] pt-2 border-t border-[#E7D8C8]/60"
                      >
                        <span>{hi ? "आधिकारिक वेबसाइट" : "Official Source"}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {/* District DM & SP/SSP Profiles */}
              {filteredDistrictOfficers.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#2B201A]">
                      {hi
                        ? "जिला मजिस्ट्रेट (DM) एवं पुलिस अधीक्षक (SSP / SP)"
                        : "District Magistrates (DM) & Police Chiefs (SSP / SP)"}
                    </h3>
                    <span className="text-xs font-bold text-[#14532D]">
                      {filteredDistrictOfficers.length} {hi ? "अधिकारी" : "Officers"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                    {filteredDistrictOfficers.map((officer) => (
                      <div
                        key={`${officer.name}-${officer.district}`}
                        className="bg-white border border-[#E7D8C8] hover:border-[#E86F1D] rounded-2xl p-2.5 shadow-warm-xs flex flex-col items-center text-center transition-all group"
                      >
                        <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#FAF3EC]">
                          <Image
                            src={officer.image}
                            alt={hi ? officer.nameHi : officer.name}
                            fill
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                          />
                        </div>
                        <div className="pt-2 pb-0.5 w-full space-y-0.5">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${
                              officer.type === "dm"
                                ? "bg-[#14532D]/10 text-[#14532D]"
                                : "bg-[#FBF2E7] text-[#E86F1D]"
                            }`}
                          >
                            {hi ? officer.districtHi : officer.district}
                          </span>
                          <h4 className="font-sans font-bold text-[11px] sm:text-xs text-[#1E1612] leading-tight line-clamp-1">
                            {hi ? officer.nameHi : officer.name}
                          </h4>
                          <p className="text-[10px] font-semibold text-[#8C6B3E] leading-tight line-clamp-2">
                            {hi ? officer.designationHi : officer.designation}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Police Hierarchy */}
              <div className="rounded-2xl bg-white border border-[#E7D8C8] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#2B201A]">
                    <Shield className="w-4 h-4 text-[#E86F1D]" />
                    <span>
                      {hi
                        ? "उत्तर प्रदेश पुलिस प्रशासनिक संरचना"
                        : "Uttar Pradesh Police Administrative Hierarchy"}
                    </span>
                  </div>
                  <a
                    href="https://uppolice.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] hover:text-[#E86F1D]"
                  >
                    <span>uppolice.gov.in</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {UP_POLICE_HIERARCHY.map((rank) => (
                    <div
                      key={rank.code}
                      className="rounded-xl bg-[#FFF9F2] border border-[#E7D8C8] p-3"
                    >
                      <p className="text-xs font-extrabold text-[#E86F1D]">{rank.code}</p>
                      <p className="text-xs font-semibold text-[#2B201A]/85 mt-0.5">
                        {hi ? rank.titleHi : rank.titleEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3. Cabinet Ministers */}
          {showCabinet && filteredCabinet.length > 0 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3 border-b border-[#E7D8C8] pb-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-7 rounded-full bg-[#E86F1D]" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E86F1D]">
                      {hi ? "उत्तर प्रदेश मंत्रिपरिषद" : "CABINET MINISTERS"}
                    </p>
                    <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#2B201A]">
                      {hi ? "प्रमुख कैबिनेट मंत्री एवं विभाग" : "Council of Cabinet Ministers"}
                    </h2>
                  </div>
                </div>
                <a
                  href="https://upcmo.up.nic.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] hover:text-[#E86F1D]"
                >
                  <span>{hi ? "पूर्ण मंत्रिपरिषद सूची" : "Full CMO List"}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {filteredCabinet.map((m, idx) => (
                  <div
                    key={m.name}
                    className="rounded-xl bg-white border border-[#E7D8C8] p-4 flex items-start gap-3 shadow-warm-xs"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#FBF2E7] border border-[#E7D8C8] text-xs font-extrabold text-[#E86F1D] flex items-center justify-center shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#2B201A]">
                        {hi ? m.nameHi : m.name}
                      </h3>
                      <p className="text-xs text-[#2B201A]/75 mt-0.5 leading-snug">
                        {hi ? m.portfolioHi : m.portfolio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. 18 Administrative Divisions */}
          {showDivisions && filteredDivisions.length > 0 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 border-b border-[#E7D8C8] pb-3">
                <span className="w-1.5 h-7 rounded-full bg-[#14532D]" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#14532D]">
                    {hi ? "प्रशासनिक मंडल" : "DIVISIONAL COMMISSIONERS"}
                  </p>
                  <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#2B201A]">
                    {hi ? "उत्तर प्रदेश के 18 प्रशासनिक मंडल" : "18 Administrative Divisions of UP"}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {filteredDivisions.map((div) => (
                  <button
                    key={div.id}
                    type="button"
                    onClick={() => {
                      setSelectedDivision(div.name);
                      setActiveTab("districts");
                    }}
                    className="rounded-xl bg-white border border-[#E7D8C8] hover:border-[#E86F1D] p-3 text-left transition-all cursor-pointer group"
                  >
                    <span className="text-[10px] font-extrabold text-[#E86F1D]">
                      {String(div.id).padStart(2, "0")}
                    </span>
                    <p className="text-sm font-bold text-[#2B201A] group-hover:text-[#E86F1D] mt-0.5">
                      {hi ? div.nameHi : div.name}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 5. All 75 Districts (DM Directory) */}
          {showDistricts && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7D8C8] pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-7 rounded-full bg-[#E86F1D]" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E86F1D]">
                      {hi ? "जिला प्रशासन" : "DISTRICT ADMINISTRATION"}
                    </p>
                    <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#2B201A]">
                      {hi
                        ? "सभी 75 जिलों की निर्देशिका (DM / जिलाधिकारी)"
                        : "All 75 Districts Directory (District Magistrates)"}
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={selectedDivision}
                    onChange={(e) => setSelectedDivision(e.target.value)}
                    className="rounded-xl border border-[#E7D8C8] bg-white px-3 py-1.5 text-xs font-bold text-[#2B201A] focus:outline-none focus:border-[#E86F1D]"
                  >
                    <option value="all">
                      {hi ? "सभी 18 मंडल" : "All 18 Divisions"}
                    </option>
                    {UP_DIVISIONS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {hi ? d.nameHi : d.name}
                      </option>
                    ))}
                  </select>
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#14532D]/10 text-[#14532D] text-xs font-bold">
                    <Users className="w-3.5 h-3.5" />
                    {filteredDistricts.length}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {filteredDistricts.map((dist) => (
                  <a
                    key={dist.name}
                    href={dist.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-white border border-[#E7D8C8] hover:border-[#E86F1D] p-3.5 shadow-warm-xs transition-all flex flex-col justify-between gap-2 group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-sm font-bold text-[#2B201A] group-hover:text-[#E86F1D]">
                          <MapPin className="w-3.5 h-3.5 text-[#E86F1D] shrink-0" />
                          {hi ? dist.nameHi : dist.name}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#8C6B3E] shrink-0" />
                      </div>
                      <p className="text-[11px] font-semibold text-[#8C6B3E] mt-1">
                        {hi ? `मंडल: ${dist.divisionHi}` : `Division: ${dist.division}`}
                      </p>
                      {(dist.dmNote || dist.dmNoteHi) && (
                        <p className="text-[11px] font-bold text-[#14532D] mt-1.5">
                          {hi ? dist.dmNoteHi : dist.dmNote}
                        </p>
                      )}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#8C6B3E] flex items-center gap-1 pt-1.5 border-t border-[#E7D8C8]/50">
                      <Building2 className="w-3 h-3" />
                      <span>{hi ? "जिला पोर्टल देखें" : "Official District Portal"}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
