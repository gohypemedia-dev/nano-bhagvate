"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  sanitizeEmail,
  sanitizeMobile,
  sanitizeName,
  validateEmail,
  validateMobile,
  validateName,
} from "@/lib/validation/donation";
import {
  TextReveal,
  ParagraphReveal,
  SectionReveal,
} from "@/components/animation";
import HeadingDivider from "@/components/HeadingDivider";

function validateMessage(msg: string): string | null {
  const cleaned = msg.trim();
  if (!cleaned || cleaned.length < 5) {
    return "Please enter your message.";
  }
  return null;
}

export default function ContactPage() {
  const { lang } = useApp();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (field === "fullName") {
      const err = validateName(formData.fullName);
      setErrors((prev) => ({ ...prev, fullName: err || undefined }));
    } else if (field === "email") {
      const err = validateEmail(formData.email);
      setErrors((prev) => ({ ...prev, email: err || undefined }));
    } else if (field === "phone") {
      const err = validateMobile(formData.phone, false);
      setErrors((prev) => ({ ...prev, phone: err || undefined }));
    } else if (field === "message") {
      const err = validateMessage(formData.message);
      setErrors((prev) => ({ ...prev, message: err || undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nameErr = validateName(formData.fullName);
    const emailErr = validateEmail(formData.email);
    const phoneErr = validateMobile(formData.phone, false);
    const msgErr = validateMessage(formData.message);

    if (nameErr || emailErr || phoneErr || msgErr) {
      setErrors({
        fullName: nameErr || undefined,
        email: emailErr || undefined,
        phone: phoneErr || undefined,
        message: msgErr || undefined,
      });
      if (nameErr) document.getElementById("contact-fullname")?.focus();
      else if (emailErr) document.getElementById("contact-email")?.focus();
      else if (phoneErr) document.getElementById("contact-phone")?.focus();
      else if (msgErr) document.getElementById("contact-message")?.focus();
      return;
    }

    setFormData((prev) => ({
      ...prev,
      fullName: sanitizeName(prev.fullName),
      email: sanitizeEmail(prev.email),
      phone: sanitizeMobile(prev.phone),
      subject: prev.subject.trim(),
      message: prev.message.trim(),
    }));
    setFormSubmitted(true);
  };

  return (
    <div className="w-full space-y-0">
      {/* HERO SECTION */}
      <section className="relative py-14 md:py-20 bg-[#FBF2E7] border-b border-[#E7D8C8]">
        <div className="page-container text-center space-y-4 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E86F1D]">
            {lang === "hi" ? "संपर्क करें" : "REACH OUT TO US"}
          </p>
          <TextReveal as="h1" className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#E86F1D]">
            {lang === "hi" ? "हमसे जुड़े रहें" : "Let’s Stay Connected"}
          </TextReveal>
          <ParagraphReveal className="text-base sm:text-lg text-[#2B201A]/85 leading-relaxed font-sans max-w-2xl mx-auto">
            {lang === "hi"
              ? "सदस्यता, दान, सेवा प्रकल्पों, आयोजनों या किसी भी सामान्य जानकारी के लिए, ट्रस्ट से संपर्क करें। हमारी टीम आपकी पूरी सहायता करेगी।"
              : "For membership, donations, programs, events, or general enquiries, reach out to the Trust and our team will guide you to the right next step."}
          </ParagraphReveal>
        </div>
      </section>

      {/* MAIN CONTENT GRID */}
      <section className="section-py">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Contact Form */}
            <SectionReveal as="div" yOffset={30} className="lg:col-span-7 card-warm p-8 sm:p-10 space-y-6">
              <h2 className="font-editorial text-3xl font-bold text-[#E86F1D]">
                {lang === "hi" ? "हमें संदेश भेजें" : "Send Us a Message"}
              </h2>
              <HeadingDivider align="left" className="!py-0" />

              {formSubmitted ? (
                <div className="p-8 bg-[#FFF9F2] rounded-2xl text-center space-y-4 border border-[#2F5A43]">
                  <CheckCircle2 className="w-12 h-12 text-[#2F5A43] mx-auto" />
                  <h3 className="font-editorial text-2xl font-bold text-[#2B201A]">
                    {lang === "hi" ? "संदेश सफलतापूर्वक भेजा गया!" : "Message Sent Successfully!"}
                  </h3>
                  <p className="text-sm text-[#2B201A]/85">
                    {lang === "hi" ? (
                      <>
                        धन्यवाद, <strong>{formData.fullName}</strong>! आपकी पूछताछ दर्ज कर ली गई है और हमारी टीम २४ घंटे के भीतर <strong>{formData.email}</strong> पर संपर्क करेगी।
                      </>
                    ) : (
                      <>
                        Thank you, <strong>{formData.fullName}</strong>. Your enquiry has been logged and our team will respond to <strong>{formData.email}</strong> within 24 hours.
                      </>
                    )}
                  </p>
                  <button onClick={() => setFormSubmitted(false)} className="btn-primary">
                    {lang === "hi" ? "एक और संदेश भेजें" : "Send Another Message"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-fullname" className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1">
                        {lang === "hi" ? "पूरा नाम *" : "Full Name *"}
                      </label>
                      <input
                        id="contact-fullname"
                        type="text"
                        required
                        maxLength={60}
                        placeholder={lang === "hi" ? "आपका पूरा नाम" : "Your full name"}
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName && validateName(e.target.value) === null) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        onBlur={() => handleBlur("fullName")}
                        className="input-warm"
                      />
                      {errors.fullName && (touched.fullName || errors.fullName) && (
                        <p className="mt-1 text-xs font-semibold text-[#B3261E]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1">
                        {lang === "hi" ? "ईमेल पता *" : "Email Address *"}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={254}
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email && validateEmail(e.target.value) === null) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        onBlur={() => handleBlur("email")}
                        className="input-warm"
                      />
                      {errors.email && (touched.email || errors.email) && (
                        <p className="mt-1 text-xs font-semibold text-[#B3261E]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1">
                        {lang === "hi" ? "मोबाइल नंबर " : "Phone Number "}
                        <span className="font-normal text-[#2B201A]/50">({lang === "hi" ? "वैकल्पिक" : "optional"})</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="+91"
                        value={formData.phone}
                        onChange={(e) => {
                          const sanitized = e.target.value.replace(/\D/g, "").slice(0, 10);
                          setFormData({ ...formData, phone: sanitized });
                          if (errors.phone && validateMobile(sanitized, false) === null) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        onBlur={() => handleBlur("phone")}
                        className="input-warm"
                      />
                      {errors.phone && (touched.phone || errors.phone) && (
                        <p className="mt-1 text-xs font-semibold text-[#B3261E]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1">
                        {lang === "hi" ? "विषय" : "Subject"}
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        maxLength={120}
                        placeholder={lang === "hi" ? "उदा. सदस्यता या सेवा पूछताछ" : "e.g., Membership Enquiry"}
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="input-warm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-[#2B201A]/80 mb-1">
                      {lang === "hi" ? "संदेश *" : "Message *"}
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      maxLength={2000}
                      placeholder={lang === "hi" ? "नमो भगवते वासुदेवाय ट्रस्ट आपकी क्या सहायता कर सकता है?" : "How can Namo Bhagwate Vasudevaya Trust assist you today?"}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message && validateMessage(e.target.value) === null) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      onBlur={() => handleBlur("message")}
                      className="input-warm"
                    />
                    {errors.message && (touched.message || errors.message) && (
                      <p className="mt-1 text-xs font-semibold text-[#B3261E]">{errors.message}</p>
                    )}
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    <Send className="w-4 h-4" />
                    <span>{lang === "hi" ? "संदेश भेजें" : "Send Message"}</span>
                  </button>
                </form>
              )}
            </SectionReveal>

            {/* Right Contact Info Details & Map Card */}
            <SectionReveal as="div" yOffset={30} delay={0.2} className="lg:col-span-5 space-y-6">
              <div className="card-warm space-y-6">
                <h2 className="font-editorial text-2xl font-bold text-[#E86F1D]">
                  {lang === "hi" ? "ट्रस्ट संपर्क विवरण" : "Trust Contact Details"}
                </h2>
                <HeadingDivider align="left" className="!py-0" />

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-4">
                    <div className="p-3 bg-[#E86F1D]/10 text-[#E86F1D] rounded-xl shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2B201A]">{lang === "hi" ? "कार्यालय का पता" : "Office Address"}</h4>
                      <p className="text-[#2B201A]/85 text-xs leading-relaxed mt-0.5">
                        P6/10, 4th Floor, DLF Phase 2, Gurugram, Haryana 122008, India
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="p-3 bg-[#2F5A43]/10 text-[#2F5A43] rounded-xl shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2B201A]">{lang === "hi" ? "फ़ोन / व्हाट्सएप" : "Phone / WhatsApp"}</h4>
                      <a href="tel:+918860665000" className="text-xs text-[#E86F1D] hover:underline font-semibold">
                        +91 88606 65000
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="p-3 bg-[#B8893E]/10 text-[#B8893E] rounded-xl shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2B201A]">{lang === "hi" ? "ईमेल पता" : "Email Address"}</h4>
                      <a href="mailto:help@namobhagwatevasudevaya.com" className="text-xs text-[#E86F1D] hover:underline font-semibold">
                        help@namobhagwatevasudevaya.com
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="p-3 bg-[#E86F1D]/10 text-[#E86F1D] rounded-xl shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2B201A]">{lang === "hi" ? "सेवा कार्यालय का समय" : "Seva Office Hours"}</h4>
                      <p className="text-xs text-[#2B201A]/85">
                        {lang === "hi" ? "सोमवार – शनिवार: सुबह ९:३० – सायं ६:३० (IST)" : "Monday – Saturday: 9:30 AM – 6:30 PM (IST)"}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Campus Kirtan, Bhajan & Bhagavad Gita Paath Card */}
              <div className="card-warm bg-gradient-to-br from-[#FBF2E7] to-[#FFF9F2] border-[#E86F1D]/40 space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E86F1D]">
                  {lang === "hi" ? "शैक्षणिक संस्थान आयोजन" : "COLLEGES & UNIVERSITIES"}
                </p>
                <h3 className="font-editorial text-xl font-bold text-[#2B201A]">
                  {lang === "hi"
                    ? "कॉलेज / विश्वविद्यालय में कीर्तन, भजन एवं गीता पाठ"
                    : "Host Kirtan, Bhajan & Gita Paath at Your Campus"}
                </h3>
                <p className="text-xs sm:text-sm text-[#2B201A]/80 leading-relaxed">
                  {lang === "hi"
                    ? "यदि आप अपने कॉलेज, विश्वविद्यालय या संस्थान में भजन-कीर्तन, संकीर्तन अथवा श्रीमद्भगवद्गीता पाठ का आयोजन करवाना चाहते हैं, तो ट्रस्ट से सीधे जुड़ें।"
                    : "Colleges, universities, and educational institutions wishing to organize spiritual Kirtan, Bhajan, or Shrimad Bhagavad Gita Paath on campus can connect directly with the Trust."}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData((prev) => ({
                        ...prev,
                        subject:
                          lang === "hi"
                            ? "कॉलेज/विश्वविद्यालय में कीर्तन, भजन एवं गीता पाठ आयोजन"
                            : "Campus Kirtan, Bhajan & Bhagavad Gita Paath Request",
                      }));
                      document
                        .getElementById("contact-subject")
                        ?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className="px-4 py-2 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {lang === "hi" ? "फॉर्म में विषय भरें" : "Request via Form"}
                  </button>
                  <a
                    href={`https://wa.me/918860665000?text=${encodeURIComponent(
                      "Namaste! We would like to invite Namo Bhagwate Vasudevaya Trust to organize a Kirtan / Bhajan / Bhagavad Gita Paath at our College/University."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    {lang === "hi" ? "व्हाट्सएप पर जुड़ें" : "Connect on WhatsApp"}
                  </a>
                </div>
              </div>

              {/* Interactive Location Placeholder Card */}
              <div className="card-warm bg-[#FFF9F2] text-center space-y-3">
                <MapPin className="w-8 h-8 text-[#B8893E] mx-auto animate-bounce" />
                <h4 className="font-editorial text-xl font-bold text-[#2B201A]">
                  {lang === "hi" ? "डीएलएफ फेज़ २, गुरुग्राम आश्रम" : "DLF Phase 2, Gurugram Ashram"}
                </h4>
                <p className="text-xs text-[#2B201A]/75 max-w-xs mx-auto">
                  {lang === "hi"
                    ? "कार्यालय समय के दौरान भक्तों एवं आगंतुकों का स्वागत है। सामूहिक सत्संग व भेंट हेतु कृपया पूर्व सूचना दें।"
                    : "Visitors and devotees are welcome during office hours. Please call ahead for group satsang appointments."}
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
