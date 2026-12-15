"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { CheckCheck, Clock, Copy, Loader2, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SERVICE_CELLS, findServiceCell } from "@/lib/service-cells";
import { formatINR } from "@/lib/donation-config";
import HeadingDivider from "@/components/HeadingDivider";

const SERVICE_CELL_FEE = 1100;

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi NCR",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Chandigarh",
  "Jammu & Kashmir",
  "Ladakh",
  "Puducherry",
  "Other / Outside India",
];

export default function ServiceCellJoinForm() {
  const { lang, openDonateModal, refreshUser, user } = useApp();
  const hi = lang === "hi";
  const searchParams = useSearchParams();
  const cellParam = searchParams.get("cell") ?? "";

  const [cellSlug, setCellSlug] = useState<string>(
    findServiceCell(cellParam)?.slug ?? SERVICE_CELLS[0].slug
  );
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState("Haryana");
  const [district, setDistrict] = useState("");
  const [occupation, setOccupation] = useState("");
  const [education, setEducation] = useState("");
  const [specialSkill, setSpecialSkill] = useState("");
  const [availability, setAvailability] = useState("");
  const [experience, setExperience] = useState("");
  const [password, setPassword] = useState("");
  const [declaration, setDeclaration] = useState(false);

  const [upiId, setUpiId] = useState("yespay.smessi49188@yesbankltd");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    applicationId: string;
    cellTitle: string;
    cellTitleHi: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/upi-config")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.upiId && typeof data.upiId === "string") {
          setUpiId(data.upiId);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const matched = findServiceCell(cellParam);
    if (matched) {
      setCellSlug(matched.slug);
      const el = document.getElementById("join-service-cell");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [cellParam]);

  const handleCopyUpi = () => {
    if (!upiId) return;
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !phone.trim() || !email.trim() || !state.trim() || !district.trim()) {
      setErrorMsg(
        hi
          ? "कृपया सभी आवश्यक (*) जानकारी भरें।"
          : "Please fill in all required (*) fields."
      );
      return;
    }

    if (!declaration) {
      setErrorMsg(
        hi
          ? "आवेदन जमा करने के लिए कृपया घोषणा स्वीकार करें।"
          : "Please accept the declaration to submit your application."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/service-cells/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          state,
          district,
          occupation,
          education,
          experience,
          cellSlug,
          specialSkill,
          availability,
          password: password.trim() || undefined,
          declaration,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(json.error || (hi ? "आवेदन जमा नहीं हो सका।" : "Could not submit application."));
        return;
      }

      setSubmittedResult({
        applicationId: json.applicationId,
        cellTitle: json.cellTitle,
        cellTitleHi: json.cellTitleHi,
      });
      void refreshUser();

      openDonateModal(
        `National Service Cell — ${json.cellTitle}`,
        SERVICE_CELL_FEE,
        false,
        {
          name: fullName.trim(),
          email: email.trim(),
          mobile: phone.trim(),
          password: password.trim().length >= 6 ? password.trim() : undefined,
        }
      );
    } catch {
      setErrorMsg(
        hi ? "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।" : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="join-service-cell"
      className="section-py bg-[#FFF9F2] border-t border-[#E7D8C8] scroll-mt-24"
    >
      <div className="page-container max-w-4xl">
        <div className="text-center space-y-2 mb-8 sm:mb-10">
          <p
            className={`text-sm sm:text-base font-bold text-[#E86F1D] ${
              hi ? "tracking-normal" : "uppercase tracking-[0.2em]"
            }`}
          >
            {hi ? "हमारे मिशन से जुड़ें" : "JOIN OUR MISSION"}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2B201A]">
            {hi
              ? "राष्ट्रीय सेवा प्रकोष्ठ सदस्यता"
              : "National Service Cell Membership"}
          </h2>
          <p className="text-xs sm:text-sm text-[#2B201A]/75 max-w-2xl mx-auto leading-relaxed">
            {hi
              ? "आइए, सेवा, संस्कार, समर्पण और मानव कल्याण के इस अभियान से जुड़ें। अपनी रुचि के अनुसार सेवा प्रकोष्ठ चुनें।"
              : "Become a part of our mission of Seva, Sanskar, Samarpan, and Human Welfare. Choose your preferred National Service Cell below."}
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#E7D8C8] shadow-warm-md p-6 sm:p-10">
          {submittedResult ? (
            <div className="text-center py-6 space-y-4">
              <Clock className="w-14 h-14 text-[#B8893E] mx-auto" />
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2B201A]">
                {hi ? "आवेदन जमा हुआ — भुगतान सत्यापन शेष" : "Application Submitted — Payment Verification Pending"}
              </h3>
              <p className="text-sm text-[#2B201A]/80 max-w-lg mx-auto leading-relaxed">
                {hi
                  ? `धन्यवाद, ${fullName}! आपका आवेदन (${submittedResult.cellTitleHi}) ट्रस्ट की टीम को प्राप्त हो गया है। ${formatINR(SERVICE_CELL_FEE)} के भुगतान की पुष्टि के बाद अधिकृत पदाधिकारी द्वारा सदस्यता स्वीकृत की जाएगी।`
                  : `Thank you, ${fullName}! Your application for ${submittedResult.cellTitle} has been received. After verifying your ${formatINR(SERVICE_CELL_FEE)} contribution, our Trust team will review and approve your membership.`}
              </p>
              <div className="inline-block rounded-xl bg-[#FBF2E7] border border-[#E7D8C8] px-5 py-3 text-xs sm:text-sm">
                <span className="text-[#2B201A]/70">
                  {hi ? "आवेदन संदर्भ संख्या: " : "Application Reference ID: "}
                </span>
                <span className="font-mono font-bold text-[#14532D]">
                  {submittedResult.applicationId}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openDonateModal(
                      `National Service Cell — ${submittedResult.cellTitle}`,
                      SERVICE_CELL_FEE,
                      false,
                      {
                        name: fullName.trim(),
                        email: email.trim(),
                        mobile: phone.trim(),
                      }
                    )
                  }
                  className="px-5 py-2.5 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white text-xs font-bold uppercase tracking-wider shadow-warm-sm cursor-pointer"
                >
                  {hi ? `भुगतान पूरा करें (${formatINR(SERVICE_CELL_FEE)})` : `Complete Payment (${formatINR(SERVICE_CELL_FEE)})`}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedResult(null);
                    setFullName("");
                    setPhone("");
                    setEmail("");
                    setDistrict("");
                    setOccupation("");
                    setEducation("");
                    setSpecialSkill("");
                    setAvailability("");
                    setExperience("");
                    setDeclaration(false);
                  }}
                  className="text-xs font-bold uppercase tracking-wider text-[#2B201A]/70 hover:text-[#E86F1D] hover:underline cursor-pointer px-3 py-2"
                >
                  {hi ? "एक और आवेदन भरें" : "Submit another application"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Preferred Service Cell & Fixed Fee */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                <div className="md:col-span-8">
                  <label
                    htmlFor="sc-cell"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "अपना सेवा प्रकोष्ठ चुनें *" : "Select Your Preferred Service Cell *"}
                  </label>
                  <select
                    id="sc-cell"
                    value={cellSlug}
                    onChange={(e) => setCellSlug(e.target.value)}
                    className="input-warm font-semibold"
                    required
                  >
                    {SERVICE_CELLS.map((cell) => (
                      <option key={cell.slug} value={cell.slug}>
                        {cell.number}. {hi ? cell.titleHi : cell.titleEn}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-4 rounded-xl bg-[#FBF2E7] border border-[#E7D8C8] px-4 py-2.5 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2B201A]/75">
                    {hi ? "सदस्यता शुल्क" : "Membership Fee"}
                  </span>
                  <span className="text-lg font-extrabold text-[#E86F1D] tabular-nums">
                    {formatINR(SERVICE_CELL_FEE)}
                  </span>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="sc-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "पूरा नाम *" : "Full Name *"}
                  </label>
                  <input
                    id="sc-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={hi ? "आवेदक का पूरा नाम" : "Applicant full name"}
                    className="input-warm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sc-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "मोबाइल / WhatsApp नंबर *" : "Mobile / WhatsApp Number *"}
                  </label>
                  <input
                    id="sc-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="input-warm"
                  />
                </div>
              </div>

              {/* Email, State, District */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="sc-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "ईमेल आईडी *" : "Email Address *"}
                  </label>
                  <input
                    id="sc-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="input-warm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sc-state"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "राज्य *" : "State *"}
                  </label>
                  <select
                    id="sc-state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="input-warm"
                    required
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="sc-district"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "जिला *" : "District / City *"}
                  </label>
                  <input
                    id="sc-district"
                    type="text"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder={hi ? "आपका जिला" : "Your district"}
                    className="input-warm"
                  />
                </div>
              </div>

              {/* Occupation & Education */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="sc-occupation"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "व्यवसाय" : "Occupation"}
                  </label>
                  <input
                    id="sc-occupation"
                    type="text"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    placeholder={hi ? "नौकरी, व्यापार, सामाजिक कार्य आदि" : "Job, business, social work, etc."}
                    className="input-warm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sc-education"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "शिक्षा" : "Education"}
                  </label>
                  <input
                    id="sc-education"
                    type="text"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    placeholder={hi ? "शैक्षणिक योग्यता" : "Highest educational qualification"}
                    className="input-warm"
                  />
                </div>
              </div>

              {/* Special Skill & Time Commitment */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="sc-skill"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "विशेष योग्यता" : "Special Skill / Expertise"}
                  </label>
                  <input
                    id="sc-skill"
                    type="text"
                    value={specialSkill}
                    onChange={(e) => setSpecialSkill(e.target.value)}
                    placeholder={hi ? "कानून, चिकित्सा, शिक्षा, प्रशासन आदि" : "Law, medical, teaching, admin, etc."}
                    className="input-warm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sc-time"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "सेवा का समय" : "Time Commitment"}
                  </label>
                  <input
                    id="sc-time"
                    type="text"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    placeholder={hi ? "सप्ताह में कितना समय दे सकते हैं?" : "e.g. Weekends / 4 hours per week"}
                    className="input-warm"
                  />
                </div>
              </div>

              {/* Prior Service Experience & Password */}
              <div className={`grid grid-cols-1 ${!user ? "sm:grid-cols-2" : ""} gap-4`}>
                <div>
                  <label
                    htmlFor="sc-experience"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                  >
                    {hi ? "सेवा अनुभव" : "Prior Social Service Experience"}
                  </label>
                  <textarea
                    id="sc-experience"
                    rows={3}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder={
                      hi
                        ? "पहले किए गए सामाजिक या सेवा कार्यों का संक्षिप्त विवरण"
                        : "Briefly describe any previous social or community service experience"
                    }
                    className="input-warm resize-none"
                  />
                </div>

                {!user && (
                  <div>
                    <label
                      htmlFor="sc-password"
                      className="block text-xs font-bold uppercase tracking-wider text-[#2B201A] mb-1.5"
                    >
                      {hi ? "अकाउंट पासवर्ड बनाएं *" : "Create Account Password *"}
                    </label>
                    <input
                      id="sc-password"
                      type="password"
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={hi ? "लॉगिन के लिए कम से कम 6 अक्षर" : "At least 6 characters for future login"}
                      className="input-warm"
                    />
                    <p className="text-[11px] text-[#2B201A]/65 mt-1.5">
                      {hi
                        ? "भविष्य में इसी ईमेल और पासवर्ड से लॉगिन करके अपनी सदस्यता देख सकेंगे।"
                        : "Use this email & password anytime to sign in and view your membership."}
                    </p>
                  </div>
                )}
              </div>

              {/* Declaration */}
              <div className="rounded-2xl bg-[#FBF2E7] border border-[#E7D8C8] p-4 space-y-2.5">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={declaration}
                    onChange={(e) => setDeclaration(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#B8893E] text-[#14532D] focus:ring-[#14532D] shrink-0"
                  />
                  <span className="text-xs sm:text-sm text-[#2B201A]/90 leading-relaxed">
                    {hi
                      ? "मैं नमो भगवते वासुदेवाय ट्रस्ट के उद्देश्यों, सेवा भावना, अनुशासन, पारदर्शिता एवं सामाजिक मर्यादाओं के प्रति अपनी प्रतिबद्धता व्यक्त करता/करती हूँ। मैं बिना किसी भेदभाव के मानवता की सेवा करने के लिए इच्छुक हूँ।"
                      : "I express my commitment to the objectives, spirit of service, discipline, transparency, and social values of Namo Bhagwate Vasudevaya Trust, and wish to serve humanity without discrimination."}
                  </span>
                </label>
                <p className="text-[11px] text-[#2B201A]/70 flex items-center gap-1.5 pl-7">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#14532D] shrink-0" />
                  <span>
                    {hi
                      ? "नोट: फॉर्म भरना सदस्यता की स्वतः स्वीकृति नहीं है। अंतिम स्वीकृति ट्रस्ट के नियमों और अधिकृत पदाधिकारी के अनुमोदन से होगी।"
                      : "Note: Submitting this form does not grant automatic membership. Final approval is subject to Trust review and authorized office bearers."}
                  </span>
                </p>
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-xs sm:text-sm font-medium">
                  {errorMsg}
                </div>
              )}

              {/* PAYMENT & QR SECTION (Single Fixed Amount: ₹1,100) */}
              <div className="pt-6 border-t border-[#E7D8C8] space-y-6">
                <div className="space-y-1.5 text-left">
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#E86F1D]">
                    {hi ? "सदस्यता भुगतान" : "Membership Payment"}
                  </h3>
                  <HeadingDivider align="left" className="!py-0.5" />
                  <p className="text-xs sm:text-sm text-[#4B5563] pt-0.5">
                    {hi
                      ? `कृपया नीचे दिए गए QR कोड को स्कैन करके अपना ${formatINR(SERVICE_CELL_FEE)} सदस्यता सहयोग पूरा करें।`
                      : `Please complete your ${formatINR(SERVICE_CELL_FEE)} membership payment by scanning the QR code below.`}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
                  {/* LEFT COLUMN: QR Code & UPI Copy */}
                  <div className="md:col-span-5 flex flex-col items-center text-center space-y-3.5">
                    <div className="relative w-full max-w-[260px] sm:max-w-[300px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-sm bg-white">
                      <Image
                        src="/images/trust-payment-qr.png"
                        alt="Namo Bhagwate Trust UPI QR Code"
                        fill
                        sizes="300px"
                        className="object-contain"
                      />
                    </div>

                    <div className="w-full max-w-[260px] sm:max-w-[300px] flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB]">
                      <span className="text-xs font-mono font-bold text-[#1F1712] truncate">
                        {upiId}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#E86F1D] hover:text-[#D45A0E] cursor-pointer shrink-0"
                      >
                        {copiedUpi ? (
                          <>
                            <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">
                              {hi ? "कॉपी हुआ!" : "Copied!"}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{hi ? "कॉपी" : "Copy"}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Instructions & Continue CTA */}
                  <div className="md:col-span-7 flex flex-col space-y-4">
                    <ol className="text-xs sm:text-sm text-[#374151] space-y-3 list-decimal list-inside bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 leading-relaxed">
                      <li className="font-medium">
                        <span>
                          {hi
                            ? "अपने पसंदीदा UPI ऐप (GPay, PhonePe, Paytm, BHIM) से QR कोड स्कैन करें।"
                            : "Scan the QR code using your preferred UPI app."}
                        </span>
                      </li>
                      <li className="font-medium">
                        <span>
                          {hi
                            ? `सदस्यता शुल्क का भुगतान करें: ${formatINR(SERVICE_CELL_FEE)}`
                            : `Pay the membership fee: ${formatINR(SERVICE_CELL_FEE)}`}
                        </span>
                      </li>
                      <li className="font-medium">
                        <span>
                          {hi
                            ? "भुगतान का स्क्रीनशॉट ट्रस्ट कार्यालय को व्हाट्सएप पर भेजें: +91 88606 65000"
                            : "Share the screenshot over WhatsApp with Trust Office Incharge at +91 88606 65000."}
                        </span>
                      </li>
                      <li className="font-medium">
                        <span>
                          {hi
                            ? "हमारी टीम भुगतान का सत्यापन करके आपके आवेदन की स्वीकृति और प्रमाणपत्र जारी करेगी।"
                            : "Our team will verify the payment, approve your application, and issue your membership certificate."}
                        </span>
                      </li>
                    </ol>

                    <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-xs sm:text-sm text-[#374151] flex items-center gap-2.5">
                      <ShieldCheck className="w-5 h-5 text-[#2F5A43] shrink-0" />
                      <span>
                        {hi
                          ? "आवेदन सबमिट करने के बाद आप UPI द्वारा ₹1,100 का भुगतान कर सकेंगे। ट्रस्ट द्वारा पुष्टि होने पर सदस्यता स्वीकृति ईमेल कर दी जाएगी।"
                          : "Next, you'll pay ₹1,100 by UPI to the Trust's account. Once confirmed, your membership approval and certificate are emailed to you."}
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 px-6 rounded-xl bg-[#E86F1D] hover:bg-[#D45A0E] disabled:opacity-60 text-white font-bold text-sm sm:text-base uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{hi ? "जमा हो रहा है..." : "Submitting..."}</span>
                        </>
                      ) : (
                        <span>
                          {hi ? "भुगतान जारी रखें — " : "CONTINUE TO PAYMENT — "}
                          {formatINR(SERVICE_CELL_FEE)}
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
