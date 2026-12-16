"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import HeadingDivider from "@/components/HeadingDivider";
import { TRANSPARENCY_CHARTER } from "@/lib/service-cells";

const TRUST_WHATSAPP = "918660665000";

export default function CsrPartnershipPage() {
  const { lang, openDonateModal } = useApp();
  const hi = lang === "hi";

  const [orgName, setOrgName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [focusArea, setFocusArea] = useState("Education & Youth Skill Training");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const csrPillars = [
    {
      icon: GraduationCap,
      title: hi ? "शिक्षा एवं कौशल विकास" : "Education & Youth Skill Training",
      desc: hi
        ? "जरूरतमंद विद्यार्थियों के लिए छात्रवृत्ति, स्कूल किट, डिजिटल शिक्षा और युवा रोजगार प्रशिक्षण।"
        : "Scholarships, school study kits, digital literacy, and vocational skill programs for underprivileged youth.",
    },
    {
      icon: HeartPulse,
      title: hi ? "स्वास्थ्य एवं चिकित्सा शिविर" : "Healthcare & Medical Camps",
      desc: hi
        ? "निःशुल्क स्वास्थ्य जाँच, नेत्र शिविर, रक्तदान और जरूरतमंद रोगियों को चिकित्सा सहायता।"
        : "Free health check-up camps, eye screening, blood donation drives, and essential medical aid.",
    },
    {
      icon: Users,
      title: hi ? "महिला सशक्तिकरण एवं आजीविका" : "Women Empowerment & Livelihood",
      desc: hi
        ? "सिलाई, कंप्यूटर, हस्तशिल्प और स्वयं सहायता समूहों के माध्यम से महिलाओं को आत्मनिर्भर बनाना।"
        : "Vocational training, self-help groups, and dignity-centered livelihood support for women.",
    },
    {
      icon: Leaf,
      title: hi ? "पर्यावरण एवं ग्राम विकास" : "Environment & Rural Upliftment",
      desc: hi
        ? "वृक्षारोपण, जल संरक्षण, स्वच्छता अभियान और किसानों के लिए प्राकृतिक कृषि जागरूकता।"
        : "Tree plantation drives, water conservation, cleanliness campaigns, and sustainable rural programs.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = [
      "CSR / Institutional Partnership Inquiry",
      `Organization: ${orgName}`,
      `Contact Person: ${contactName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Focus Area: ${focusArea}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${TRUST_WHATSAPP}?text=${encodeURIComponent(summary)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FFF9F2] text-[#2B201A] min-h-screen">
      {/* Hero Banner */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#E7D8C8] bg-gradient-to-b from-[#FBF2E7] to-[#FFF9F2]">
        <div className="page-container max-w-5xl text-center space-y-5">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[#E86F1D]">
            {hi ? "सीएसआर एवं संस्थागत सहभागिता" : "CSR & INSTITUTIONAL PARTNERSHIPS"}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2B201A] leading-tight">
            {hi
              ? "राष्ट्र एवं समाज निर्माण में संस्थागत सहभागिता"
              : "Partner With Us for Measurable Social Impact"}
          </h1>
          <HeadingDivider />
          <p className="text-sm sm:text-base md:text-lg text-[#2B201A]/80 max-w-3xl mx-auto leading-relaxed">
            {hi
              ? "नमो भगवते वासुदेवाय ट्रस्ट कॉर्पोरेट संस्थानों, विश्वविद्यालयों, अस्पतालों और समाजसेवी संगठनों को शिक्षा, स्वास्थ्य, महिला सशक्तिकरण, पर्यावरण और जनकल्याण के पारदर्शी अभियानों से जुड़ने के लिए आमंत्रित करता है।"
              : "Namo Bhagwate Vasudevaya Trust invites corporates, foundations, universities, and institutions to collaborate on transparent, grassroots initiatives across education, healthcare, women empowerment, and rural welfare."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#csr-inquiry"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-warm-sm transition-colors"
            >
              <Building2 className="w-4 h-4" />
              <span>{hi ? "सहभागिता प्रस्ताव भेजें" : "Propose a Partnership"}</span>
            </a>
            <button
              type="button"
              onClick={() => openDonateModal("CSR & Institutional Support")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-warm-sm transition-colors cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>{hi ? "प्रोजेक्ट में सहयोग करें" : "Support a Cause"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* CSR Focus Areas */}
      <section className="py-12 sm:py-16">
        <div className="page-container max-w-6xl space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E86F1D]">
              {hi ? "सहयोग के प्रमुख क्षेत्र" : "COLLABORATION PILLARS"}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2B201A]">
              {hi ? "प्रमुख CSR एवं संस्थागत कार्यक्रम" : "High-Impact Partnership Areas"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {csrPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white border border-[#E7D8C8] p-6 shadow-warm-xs hover:border-[#E86F1D]/60 transition-all space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FBF2E7] border border-[#E7D8C8] text-[#E86F1D] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#2B201A]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#2B201A]/80 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Governance & Documentation Assurance */}
          <div className="rounded-3xl bg-white border border-[#E7D8C8] p-6 sm:p-8 shadow-warm-sm space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#14532D]/10 text-[#14532D] flex items-center justify-center shrink-0">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-editorial text-xl font-bold text-[#2B201A]">
                  {hi ? TRANSPARENCY_CHARTER.titleHi : TRANSPARENCY_CHARTER.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-[#2B201A]/75 mt-0.5">
                  {hi
                    ? "हर संस्थागत सहयोग के लिए स्पष्ट कार्ययोजना, फोटो प्रलेखन और प्रभाव रिपोर्ट।"
                    : "Structured project proposals, execution documentation, and transparent impact reporting for every partner."}
                </p>
              </div>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(hi ? TRANSPARENCY_CHARTER.pointsHi : TRANSPARENCY_CHARTER.pointsEn).map(
                (point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#2B201A]/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* CSR Partnership Inquiry Form */}
      <section id="csr-inquiry" className="py-12 sm:py-16 bg-[#FBF2E7] border-t border-[#E7D8C8]">
        <div className="page-container max-w-3xl">
          <div className="rounded-3xl bg-white border border-[#E7D8C8] p-6 sm:p-10 shadow-warm-md space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#14532D]">
                <ShieldCheck className="w-4 h-4" />
                <span>{hi ? "संस्थागत संवाद" : "PARTNERSHIP DESK"}</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2B201A]">
                {hi ? "CSR / संस्थागत सहयोग फॉर्म" : "CSR & Institutional Inquiry"}
              </h2>
              <p className="text-xs sm:text-sm text-[#2B201A]/75">
                {hi
                  ? "अपना विवरण साझा करें—हमारी समन्वय टीम आपसे शीघ्र संपर्क करेगी।"
                  : "Share your organization details and preferred cause; our Trust coordination team will connect with you."}
              </p>
            </div>

            {submitted && (
              <div className="rounded-2xl bg-[#14532D]/10 border border-[#14532D]/25 p-4 text-xs sm:text-sm text-[#14532D] font-semibold text-center">
                {hi
                  ? "धन्यवाद! आपका CSR सहभागिता विवरण ट्रस्ट कार्यालय के WhatsApp पर तैयार कर दिया गया है।"
                  : "Thank you! Your CSR partnership inquiry has been prepared for our Trust coordination desk."}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1.5">
                    {hi ? "संस्था / कंपनी का नाम *" : "Organization / Company Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder={hi ? "उदा. ABC फाउंडेशन" : "e.g., ABC Foundation"}
                    className="w-full rounded-xl border border-[#E7D8C8] bg-[#FFF9F2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E86F1D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1.5">
                    {hi ? "संपर्क व्यक्ति का नाम *" : "Contact Person *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={hi ? "पूरा नाम" : "Full Name"}
                    className="w-full rounded-xl border border-[#E7D8C8] bg-[#FFF9F2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E86F1D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1.5">
                    {hi ? "आधिकारिक ईमेल *" : "Official Email *"}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@organization.org"
                    className="w-full rounded-xl border border-[#E7D8C8] bg-[#FFF9F2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E86F1D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1.5">
                    {hi ? "मोबाइल नंबर *" : "Phone Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-xl border border-[#E7D8C8] bg-[#FFF9F2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E86F1D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1.5">
                  {hi ? "सहयोग का क्षेत्र" : "Preferred Focus Area"}
                </label>
                <select
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className="w-full rounded-xl border border-[#E7D8C8] bg-[#FFF9F2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E86F1D]"
                >
                  <option value="Education & Youth Skill Training">
                    {hi ? "शिक्षा एवं युवा कौशल विकास" : "Education & Youth Skill Training"}
                  </option>
                  <option value="Healthcare & Medical Camps">
                    {hi ? "स्वास्थ्य एवं चिकित्सा शिविर" : "Healthcare & Medical Camps"}
                  </option>
                  <option value="Women Empowerment & Livelihood">
                    {hi ? "महिला सशक्तिकरण एवं आजीविका" : "Women Empowerment & Livelihood"}
                  </option>
                  <option value="Environment & Rural Upliftment">
                    {hi ? "पर्यावरण एवं ग्राम विकास" : "Environment & Rural Upliftment"}
                  </option>
                  <option value="Police / Armed Forces Family Welfare">
                    {hi ? "पुलिस एवं सैनिक परिवार कल्याण" : "Police / Armed Forces Family Welfare"}
                  </option>
                  <option value="General Institutional Alliance">
                    {hi ? "सामान्य संस्थागत सहभागिता" : "General Institutional Alliance"}
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1.5">
                  {hi ? "प्रस्ताव / संदेश" : "Proposal Brief / Message"}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    hi
                      ? "अपनी सहभागिता योजना या अपेक्षा लिखें..."
                      : "Briefly describe your CSR or institutional collaboration goals..."
                  }
                  className="w-full rounded-xl border border-[#E7D8C8] bg-[#FFF9F2] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#E86F1D]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link
                  href="/service-cells"
                  className="text-xs font-bold uppercase tracking-wider text-[#8C6B3E] hover:text-[#E86F1D] transition-colors"
                >
                  {hi ? "सभी 15 प्रकोष्ठ देखें →" : "Explore All 15 Wings →"}
                </Link>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-warm-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{hi ? "प्रस्ताव भेजें" : "Submit CSR Inquiry"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
