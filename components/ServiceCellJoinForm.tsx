"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Clock, Loader2, ShieldCheck, Users } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SERVICE_CELLS, findServiceCell } from "@/lib/service-cells";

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
  const { lang } = useApp();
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
  const [declaration, setDeclaration] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    applicationId: string;
    cellTitle: string;
    cellTitleHi: string;
  } | null>(null);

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
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E86F1D]">
            {hi ? "हमारे मिशन से जुड़ें" : "JOIN OUR MISSION"}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2B201A]">
            {hi
              ? "राष्ट्रीय सेवा प्रकोष्ठ सदस्यता आवेदन"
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
                {hi ? "आवेदन समीक्षाधीन है" : "Application Submitted — Pending Review"}
              </h3>
              <p className="text-sm text-[#2B201A]/80 max-w-lg mx-auto leading-relaxed">
                {hi
                  ? `धन्यवाद, ${fullName}! आपका आवेदन (${submittedResult.cellTitleHi}) ट्रस्ट की टीम को प्राप्त हो गया है। जानकारी की जाँच के बाद अधिकृत पदाधिकारी द्वारा सदस्यता स्वीकृत की जाएगी।`
                  : `Thank you, ${fullName}! Your application for ${submittedResult.cellTitle} has been received. Our Trust team will review your details before final membership approval.`}
              </p>
              <div className="inline-block rounded-xl bg-[#FBF2E7] border border-[#E7D8C8] px-5 py-3 text-xs sm:text-sm">
                <span className="text-[#2B201A]/70">
                  {hi ? "आवेदन संदर्भ संख्या: " : "Application Reference ID: "}
                </span>
                <span className="font-mono font-bold text-[#14532D]">
                  {submittedResult.applicationId}
                </span>
              </div>
              <div className="pt-2">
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
                  className="text-xs font-bold uppercase tracking-wider text-[#E86F1D] hover:underline cursor-pointer"
                >
                  {hi ? "एक और आवेदन भरें" : "Submit another application"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Preferred Service Cell */}
              <div>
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

              {/* Prior Service Experience */}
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

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] disabled:opacity-60 text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-warm-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{hi ? "जमा हो रहा है..." : "Submitting Application..."}</span>
                  </>
                ) : (
                  <>
                    <Users className="w-4 h-4" />
                    <span>{hi ? "सदस्यता आवेदन जमा करें" : "Submit Service Cell Application"}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
