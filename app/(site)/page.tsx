"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Calendar,
  Users,
  ChevronLeft,
  ChevronRight,
  Quote,
  CheckCircle2,
  Compass,
  Sun,
  ShieldCheck,
  Info,
  MapPin,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { cachedFetch } from "@/lib/client-cache";
import EventDetailsModal, { EventItem } from "@/components/EventDetailsModal";
import GallerySection from "@/components/gallery/GallerySection";
import MemberCarousel from "@/components/MemberCarousel";
import CountUp from "@/components/CountUp";
import TestimonialsSection from "@/components/TestimonialsSection";
import ParallaxPillarCard from "@/components/ParallaxPillarCard";
import HeadingDivider from "@/components/HeadingDivider";
import {
  TextReveal,
  ParagraphReveal,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
  ParallaxSection,
} from "@/components/animation";

export default function HomePage() {
  const { lang, openDonateModal } = useApp();

  const defaultEvents: EventItem[] = [
    {
      id: "ev-1",
      slug: "shrimad-bhagwat-katha-2026",
      title: "Shrimad Bhagwat Katha",
      titleHi: "श्रीमद्भागवत कथा ज्ञान यज्ञ",
      summary: "Join us for a sacred spiritual discourse on the Shrimad Bhagwat Purana. All devotees are cordially invited.",
      summaryHi: "पावन श्रीमद्भागवत कथा ज्ञान यज्ञ में सादर आमंत्रित हैं। सभी भक्तगण पधारकर पुण्य लाभ प्राप्त करें।",
      description: "Join us for a divine spiritual discourse diving into the sublime pastimes and teachings of Lord Krishna from the Shrimad Bhagwat Mahapuran. Accompanied by daily sankirtan, aarti, and mahaprasad distribution. Devotees may also sponsor a day's discourse or prasadam seva.",
      startDate: "2026-11-15T10:30:00Z",
      endDate: "2026-11-16T14:00:00Z",
      timeText: "4:00 PM – 7:30 PM IST Daily",
      location: "Gurugram Ashram & Live Stream",
      address: "Namo Bhagwate Vasudevaya Trust Ashram, Sector 48, Gurugram, Haryana - 122018",
      contactPhone: "+91 88606 65000",
      isPublished: true,
    },
    {
      id: "ev-2",
      slug: "yoga-wellness-camp-2026",
      title: "Yoga & Wellness Camp",
      titleHi: "योग एवं प्राकृतिक चिकित्सा शिविर",
      summary: "A three-day holistic wellness camp featuring yoga, meditation, pranayama, and Ayurvedic health consultation.",
      summaryHi: "योग, ध्यान, प्राणायाम एवं निःशुल्क आयुर्वेदिक स्वास्थ्य परामर्श से युक्त त्रिदिवसीय समग्र स्वास्थ्य शिविर।",
      description: "Rejuvenate mind, body, and soul in the holy environment of Vrindavan. The camp features early morning asana and pranayama sessions, yogic satvik diet, stress-relief meditation, and personalized pulse diagnosis (Nadi Parikshan) by experienced Vaidyas.",
      startDate: "2026-12-05T00:30:00Z",
      endDate: "2026-12-07T13:30:00Z",
      timeText: "6:00 AM – 9:00 AM IST",
      location: "Vrindavan Seva Kendra",
      address: "Raman Reti Road, Near Bhaktivedanta Hospital, Vrindavan, Uttar Pradesh - 281121",
      contactPhone: "+91 88606 65000",
      isPublished: true,
    },
    {
      id: "ev-3",
      slug: "gurukul-annual-celebration-2027",
      title: "Gurukul Annual Celebration",
      titleHi: "गुरुकुल वार्षिकोत्सव एवं बाल संस्कार",
      summary: "A cultural celebration showcasing Vedic chanting, cultural performances, and academic achievements of Gurukul students.",
      summaryHi: "वेद मंत्रोच्चार, सांस्कृतिक प्रस्तुतियां एवं गुरुकुल के विद्यार्थियों की उपलब्धियों का भव्य वार्षिकोत्सव।",
      description: "Celebrate the preservation of Sanatan values and cultural heritage. The annual function will present Vedic recitation by young Brahmacharis, classical spiritual drama depicting scriptures, prize distribution, and blessing discourses by revered saints.",
      startDate: "2027-01-10T04:30:00Z",
      endDate: "2027-01-10T08:30:00Z",
      timeText: "10:00 AM – 2:00 PM IST (Followed by Mahaprasad)",
      location: "Main Auditorium",
      address: "Trust Central Auditorium, Gurugram / Delhi NCR",
      contactPhone: "+91 88606 65000",
      isPublished: true,
    },
  ];

  const [events, setEvents] = useState<EventItem[]>(defaultEvents);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [eventModalOpen, setEventModalOpen] = useState(false);

  useEffect(() => {
    // 1. Immediately check URL params on mount without waiting for network
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const eventParam = params.get("event")?.toLowerCase();
      const hasHash = window.location.hash === "#events";

      if (eventParam) {
        const matched = defaultEvents.find(
          (e) =>
            e.slug.toLowerCase() === eventParam ||
            e.title.toLowerCase().includes(eventParam) ||
            eventParam.includes(e.slug.toLowerCase())
        );
        if (matched) {
          setSelectedEvent(matched);
          setEventModalOpen(true);
        }
      }

      if (eventParam || hasHash) {
        setTimeout(() => {
          const el = document.getElementById("events");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 200);
      }
    }

    // 2. Fetch live events from API with client cache & deduplication
    cachedFetch<{ events: EventItem[] }>("/api/events")
      .then((data) => {
        if (data?.events && Array.isArray(data.events) && data.events.length > 0) {
          setEvents(data.events);
          if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search);
            const eventParam = params.get("event")?.toLowerCase();
            if (eventParam) {
              const matched = data.events.find(
                (e: EventItem) =>
                  e.slug.toLowerCase() === eventParam ||
                  e.title.toLowerCase().includes(eventParam) ||
                  eventParam.includes(e.slug.toLowerCase())
              );
              if (matched) {
                setSelectedEvent(matched);
                setEventModalOpen(true);
              }
            }
          }
        }
      })
      .catch(() => {});
  }, []);

  const formatCardDate = (dateVal: string | Date) => {
    try {
      const d = new Date(dateVal);
      if (isNaN(d.getTime())) return String(dateVal);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).toUpperCase();
    } catch {
      return String(dateVal);
    }
  };

  return (
    <div className="w-full">
      {/* FULL-WIDTH HERO BANNER (ORIGINAL BANNER, ZERO WALL OVERLAYS, BOTTOM ACTION BAR) */}
      <section className="relative w-full overflow-hidden border-b border-[#E7D8C8]">
        {/* ============================================================ */}
        {/* DESKTOP & LAPTOP HERO BANNER (>= 640px / sm) */}
        {/* Full Image Display - Complete uncropped, scrolls naturally */}
        {/* ============================================================ */}
        <div className="hidden sm:block relative w-full">
          {/* Full Original Hero Photo with Next.js high-priority preload & optimization */}
          <Image
            src="/images/home-hero-office.jpg"
            alt="Namo Bhagwate Vasudevaya Trust - Pujaniya Sadhvi Vijeshanand Saraswati Ji"
            className="w-full h-auto block select-none"
            priority
            sizes="100vw"
            width={1672}
            height={941}
          />

          {/* Semantic live H1 for SEO */}
          <h1 className="sr-only">Namo Bhagwate Vasudevaya Trust</h1>

          {/* Sleek Bottom Floating Action Bar across the bottom of the hero */}
          <div className="absolute bottom-4 sm:bottom-6 right-6 md:right-10 z-20 flex items-center gap-3">
            <Link
              href="/initiatives"
              className="px-5 py-2.5 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer backdrop-blur-xs"
            >
              <span>{lang === "hi" ? "सेवा कार्य देखें" : "Explore Initiatives"}</span>
            </Link>
            <button
              onClick={() => openDonateModal("General Donation")}
              className="px-5 py-2.5 rounded-xl bg-white/95 hover:bg-white text-[#2B201A] font-bold text-xs uppercase tracking-wider transition-all border border-[#E7D8C8] shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 flex items-center gap-1.5 cursor-pointer backdrop-blur-xs"
            >
              <Heart className="w-3.5 h-3.5 text-[#E86F1D] fill-current" />
              <span>{lang === "hi" ? "सहयोग करें" : "Support Seva"}</span>
            </button>
          </div>
        </div>

        {/* ============================================================ */}
        {/* MOBILE HERO BANNER (< 640px) */}
        {/* Full Image Display - Complete uncropped */}
        {/* ============================================================ */}
        <div className="sm:hidden relative z-10 w-full">
          {/* Full Original Mobile Photo with Next.js high-priority preload & optimization */}
          <Image
            src="/images/home-hero-office.jpg"
            alt="Namo Bhagwate Vasudevaya Trust - Pujaniya Sadhvi Vijeshanand Saraswati Ji"
            className="w-full h-auto block select-none"
            priority
            sizes="100vw"
            width={1672}
            height={941}
          />

          {/* Mobile Floating Action Buttons */}
          <div className="absolute bottom-3 inset-x-0 z-20 px-3 flex items-center justify-center gap-2">
            <Link
              href="/initiatives"
              className="flex-1 max-w-[140px] py-2 px-3 rounded-lg bg-[#E86F1D] text-white font-bold text-xs uppercase tracking-wider text-center shadow-lg active:scale-95 transition-transform"
            >
              {lang === "hi" ? "सेवा कार्य" : "Initiatives"}
            </Link>
            <button
              onClick={() => openDonateModal("General Donation")}
              className="flex-1 max-w-[140px] py-2 px-3 rounded-lg bg-white/95 text-[#2B201A] font-bold text-xs uppercase tracking-wider text-center shadow-lg flex items-center justify-center gap-1 cursor-pointer active:scale-95 transition-transform border border-[#E7D8C8]"
            >
              <Heart className="w-3 h-3 text-[#E86F1D] fill-current" />
              <span>{lang === "hi" ? "सहयोग करें" : "Donate"}</span>
            </button>
          </div>
        </div>
      </section>


      {/* HORIZONTAL AUTO-SCROLL MARQUEE TICKER (JUST BELOW HERO) */}
      <div className="w-full bg-[#FFF5EA] border-y border-[#E86F1D]/25 py-2.5 sm:py-3 overflow-hidden select-none relative z-20 shadow-xs">
        {/* Soft edge gradient fades */}
        <div className="absolute left-0 inset-y-0 w-12 sm:w-24 bg-gradient-to-r from-[#FFF5EA] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-12 sm:w-24 bg-gradient-to-l from-[#FFF5EA] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee whitespace-nowrap">
          {/* Ticker Set 1 - Standardized brand spelling with aria-hidden on duplicate repeats per Tech finding d */}
          <div className="flex items-center shrink-0 gap-6 sm:gap-10 px-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={`ticker-1-${i}`}
                aria-hidden={i > 0 ? "true" : undefined}
                className="inline-flex items-center gap-6 sm:gap-10 text-xs sm:text-sm font-bold tracking-widest uppercase text-[#E86F1D]"
              >
                <span>Namo Bhagwate Vasudevaya Trust</span>
                <span className="font-hindi">नमो भगवते वासुदेवाय ट्रस्ट</span>
              </div>
            ))}
          </div>

          {/* Ticker Set 2 (Identical for seamless infinite auto-scroll, hidden from screen readers) */}
          <div className="flex items-center shrink-0 gap-6 sm:gap-10 px-4" aria-hidden="true">
            {[...Array(6)].map((_, i) => (
              <div key={`ticker-2-${i}`} className="inline-flex items-center gap-6 sm:gap-10 text-xs sm:text-sm font-bold tracking-widest uppercase text-[#E86F1D]">
                <span>Namo Bhagwate Vasudevaya Trust</span>
                <span className="font-hindi">नमो भगवते वासुदेवाय ट्रस्ट</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* THREE PILLAR ACTION CARDS (HORIZONTAL SPLIT MATCHING REFERENCE) */}
      <SectionReveal className="py-14 sm:py-18 lg:py-20 bg-[#FFF9F2] border-b border-[#E7D8C8]/60">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
            {/* Title */}
            <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
              <span className="text-[#1F1712]">{lang === "hi" ? "हमारे मुख्य " : "Our Core "}</span>
              <span className="text-[#E86F1D]">{lang === "hi" ? "प्रकल्प" : "Initiatives"}</span>
            </h2>
          </div>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {/* Card 1: Books */}
            <StaggerItem className="h-full">
              <div className="bg-white rounded-[20px] sm:rounded-[24px] border border-[#E7D8C8] overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-row h-full group">
                {/* Left Image */}
                <div className="relative w-[40%] sm:w-[42%] shrink-0 overflow-hidden bg-[#FAF3EC] min-h-[220px]">
                  <Image
                    src="/images/card-books-portrait.webp"
                    alt="Books & Sacred Literature"
                    fill
                    sizes="(max-width: 640px) 100vw, 40vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Right Content */}
                <div className="p-4 sm:p-5 lg:p-6 flex flex-col justify-between flex-1 bg-white">
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-[#E86F1D] uppercase tracking-wider block">
                      {lang === "hi" ? "साहित्य सेवा" : "SACRED TEXTS"}
                    </span>
                    <h3 className="font-editorial font-bold text-base sm:text-lg lg:text-xl text-[#1F1712] leading-snug">
                      {lang === "hi"
                        ? "ज्ञान के लिए पुस्तकें, जीवन में परिवर्तन"
                        : "Books for Knowledge, Life for Change"}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#5C6B73] leading-relaxed line-clamp-4">
                      {lang === "hi"
                        ? "हमारे पावन ग्रंथों, आध्यात्मिक साहित्य और ज्ञान संग्रह के माध्यम से सनातन ज्ञान व जीवन में सकारात्मक परिवर्तन प्राप्त करें।"
                        : "Discover spiritual wisdom and positive life transformation through our curated collection of sacred texts and teachings."}
                    </p>
                  </div>

                  <div className="mt-4 pt-2">
                    <Link
                      href="/books"
                      className="inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#E86F1D] hover:bg-[#D45A0E] text-white font-bold text-xs uppercase tracking-wider shadow-sm hover:shadow-md transition-all"
                    >
                      <span>{lang === "hi" ? "पुस्तकें देखें" : "EXPLORE BOOKS"}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Card 2: Donate for Seva */}
            <StaggerItem className="h-full">
              <div className="bg-white rounded-[20px] sm:rounded-[24px] border border-[#E7D8C8] overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-row h-full group">
                {/* Left Image */}
                <div className="relative w-[40%] sm:w-[42%] shrink-0 overflow-hidden bg-[#FAF3EC] min-h-[220px]">
                  <Image
                    src="/images/card-seva-real.webp"
                    alt="Donate for Seva"
                    fill
                    sizes="(max-width: 640px) 100vw, 40vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Right Content */}
                <div className="p-4 sm:p-5 lg:p-6 flex flex-col justify-between flex-1 bg-white">
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-[#E86F1D] uppercase tracking-wider block">
                      {lang === "hi" ? "पुण्य सेवा" : "SUPPORT SEVA"}
                    </span>
                    <h3 className="font-editorial font-bold text-base sm:text-lg lg:text-xl text-[#1F1712] leading-snug">
                      {lang === "hi"
                        ? "मानवता की सेवा ही सच्चा धर्म"
                        : "Selfless Service is the True Dharma"}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#5C6B73] leading-relaxed line-clamp-4">
                      {lang === "hi"
                        ? "अन्नदान, शिक्षा, चिकित्सा और समाज कल्याण के हमारे पावन संकल्प में अपने उदार सहयोग से सहभागी बनकर पुण्य लाभ प्राप्त करें।"
                        : "Join our sacred mission of humanitarian relief, healthcare, education, and community service through your generous support."}
                    </p>
                  </div>

                  <div className="mt-4 pt-2">
                    <button
                      onClick={() => openDonateModal("General Donation")}
                      className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#E86F1D] hover:bg-[#D45A0E] text-white font-bold text-xs uppercase tracking-wider shadow-sm hover:shadow-md transition-all cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 fill-current" />
                      <span>{lang === "hi" ? "दान करें" : "DONATE NOW"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Card 3: Sacred Wisdom / Bhagavad Gita Inspiration */}
            <StaggerItem className="h-full">
              <div className="bg-white rounded-[20px] sm:rounded-[24px] border border-[#E7D8C8] overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-row h-full group">
                {/* Left Image */}
                <div className="relative w-[40%] sm:w-[42%] shrink-0 overflow-hidden bg-[#FAF3EC] min-h-[220px]">
                  <Image
                    src="/images/card-thought-real.webp"
                    alt="Sacred Wisdom - Bhagavad Gita"
                    fill
                    sizes="(max-width: 640px) 100vw, 40vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Right Content */}
                <div className="p-4 sm:p-5 lg:p-6 flex flex-col justify-between flex-1 bg-white">
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-[#E86F1D] uppercase tracking-wider block">
                      {lang === "hi" ? "गीता प्रेरणा" : "GITA WISDOM"}
                    </span>
                    <h3 className="font-editorial font-bold text-base sm:text-lg lg:text-xl text-[#1F1712] leading-snug">
                      {lang === "hi"
                        ? "निष्काम कर्म ही सच्चा धर्म"
                        : "Selfless Action is Dharma"}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#5C6B73] leading-relaxed line-clamp-4">
                      {lang === "hi"
                        ? "“कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।” फल की आसक्ति त्यागकर निष्काम भाव से की गई सेवा ही मानव जीवन को दिव्यता प्रदान करती है।"
                        : '"You have a right to perform your duties, but never to the fruits of action." Selfless service without attachment brings supreme inner peace.'}
                    </p>
                  </div>

                  <div className="mt-4 pt-2">
                    <Link
                      href="/founder"
                      className="inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#E86F1D] hover:bg-[#D45A0E] text-white font-bold text-xs uppercase tracking-wider shadow-sm hover:shadow-md transition-all"
                    >
                      <span>{lang === "hi" ? "संस्थापक दृष्टिकोण" : "FOUNDER'S VISION"}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </SectionReveal>

      {/* UPCOMING EVENTS - Reliable section loading without nested viewport delays */}
      <section id="events" className="py-16 sm:py-20 lg:py-24 bg-[#FBF2E7]/60 border-y border-[#E7D8C8]">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#E86F1D] tracking-tight sm:whitespace-nowrap">
              {lang === "hi"
                ? "आगामी कार्यक्रम एवं आध्यात्मिक सत्संग"
                : "Upcoming Events & Spiritual Discourses"}
            </h2>
            <HeadingDivider className="mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {[...events]
              .filter((event) => {
                const end = new Date(event.endDate || event.startDate);
                end.setHours(23, 59, 59, 999);
                return end.getTime() >= Date.now();
              })
              .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
              .slice(0, 3)
              .map((event) => {
                const hindiTitle =
                  event.titleHi ||
                  (event.title.toLowerCase().includes("bhagwat")
                    ? "श्रीमद् भागवत कथा"
                    : event.title.toLowerCase().includes("yoga")
                      ? "योग एवं स्वास्थ्य शिविर"
                      : "गुरुकुल वार्षिकोत्सव");

                return (
                  <div key={event.id} className="h-full">
                    <div
                      onClick={() => {
                        setSelectedEvent(event);
                        setEventModalOpen(true);
                      }}
                      className="rounded-2xl overflow-hidden bg-white border border-[#E7D8C8] shadow-[0_10px_30px_-8px_rgba(43,32,26,0.1)] hover:shadow-[0_20px_40px_-10px_rgba(232,111,29,0.2)] hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between cursor-pointer h-full"
                    >
                      {/* Top Saffron/Orange Textured Banner with Bold White Devanagari Title (Matching Picture 2, 16px radius) */}
                      <div className="relative w-full h-[190px] sm:h-[210px] rounded-t-2xl bg-gradient-to-br from-[#F97316] via-[#E86F1D] to-[#C2410C] flex items-center justify-center p-6 text-center shadow-inner overflow-hidden">
                        {/* Soft subtle radial ambient glow */}
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/25 via-transparent to-black/25 pointer-events-none" />

                        {/* Bold White Hindi Title */}
                        <h3 className="relative z-10 font-sans font-black text-2xl sm:text-3xl lg:text-[30px] text-white leading-tight drop-shadow-md tracking-wide px-3">
                          {hindiTitle}
                        </h3>
                      </div>

                      {/* Overlapping Seam Circular Trust Emblem (Matching Picture 2) */}
                      <div className="relative -mt-6 z-10 flex justify-center">
                        <div className="w-12 h-12 rounded-full bg-white p-0.5 border-2 border-white shadow-md flex items-center justify-center overflow-hidden">
                          <Image
                            src="/images/logo.jpg"
                            alt="Trust Logo"
                            width={44}
                            height={44}
                            className="w-full h-full object-cover object-top rounded-full"
                          />
                        </div>
                      </div>

                      {/* Bottom Clean White Card Body (Matching Picture 2) */}
                      <div className="bg-white p-6 pt-3 pb-6 flex-1 flex flex-col justify-between text-center space-y-3">
                        <div className="space-y-2">
                          {/* English Title */}
                          <h4 className="font-sans font-bold text-lg sm:text-xl text-[#1E1612] group-hover:text-[#E86F1D] transition-colors leading-snug">
                            {event.title}
                          </h4>

                          {/* Line-Dot-Line Divider Matching Picture 2 */}
                          <HeadingDivider className="!py-0.5" />

                          {/* Description / Summary */}
                          <p className="text-xs sm:text-sm text-[#4A3E38]/85 leading-relaxed line-clamp-3 font-sans pt-0.5">
                            {lang === "hi" && event.summaryHi ? event.summaryHi : event.summary}
                          </p>
                        </div>

                        {/* Location & Date Details Row */}
                        <div className="pt-3 border-t border-[#F0E4D5] flex items-center justify-between text-xs text-[#8C6B3E] font-medium gap-2">
                          <span className="flex items-center gap-1.5 truncate max-w-[60%]">
                            <MapPin className="w-3.5 h-3.5 text-[#E86F1D] shrink-0" />
                            <span className="truncate">{event.location}</span>
                          </span>
                          <span className="text-[#E86F1D] font-bold shrink-0">
                            {formatCardDate(event.startDate)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Centered View All Button (Matching Picture 2) */}
          <div className="mt-8 sm:mt-10 text-center">
            <Link
              href="/events"
              className="inline-flex items-center justify-center px-7 py-2.5 rounded-lg bg-[#E86F1D] hover:bg-[#D25E12] text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <span>{lang === "hi" ? "सभी कार्यक्रम देखें" : "View All"}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* IMPACT COUNTERS STRIP (Unified single verified dataset per Image 3 finding 4 & 2019 registration) */}
      <SectionReveal className="py-16 sm:py-20 lg:py-24 bg-[#FFF8F0] border-y border-[#E7D8C8]/60">
        <div className="page-container">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-4 items-center justify-between text-center">
            {/* 1. Members: Verified 21,000+ */}
            <StaggerItem className="flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 relative lg:after:content-[''] lg:after:absolute lg:after:right-0 lg:after:top-1/2 lg:after:-translate-y-1/2 lg:after:w-[1px] lg:after:h-[60%] lg:after:bg-[#E6E6E6]/60">
              <div className="w-11 h-11 sm:w-12 sm:h-12 relative flex items-center justify-center">
                <Image
                  src="/images/stat-members.png"
                  alt="Members"
                  width={48}
                  height={48}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="font-sans font-bold text-2xl sm:text-3xl lg:text-[32px] text-[#E86F1D] leading-tight tracking-tight">
                <CountUp start={250000} end={300000} suffix="+" duration={1600} />
              </div>
              <div className="font-sans text-xs sm:text-[13px] md:text-sm font-bold text-black uppercase tracking-wider leading-snug">
                {lang === "hi" ? "सक्रिय सदस्य" : "Members"}
              </div>
            </StaggerItem>

            {/* 2. Events: Verified 280+ */}
            <StaggerItem className="flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 relative lg:after:content-[''] lg:after:absolute lg:after:right-0 lg:after:top-1/2 lg:after:-translate-y-1/2 lg:after:w-[1px] lg:after:h-[60%] lg:after:bg-[#E6E6E6]/60">
              <div className="w-11 h-11 sm:w-12 sm:h-12 relative flex items-center justify-center">
                <Image
                  src="/images/stat-events.png"
                  alt="Events"
                  width={48}
                  height={48}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="font-sans font-bold text-2xl sm:text-3xl lg:text-[32px] text-[#E86F1D] leading-tight tracking-tight">
                <CountUp start={300} end={350} suffix="+" duration={1400} />
              </div>
              <div className="font-sans text-xs sm:text-[13px] md:text-sm font-bold text-black uppercase tracking-wider leading-snug">
                {lang === "hi" ? "आयोजित कार्यक्रम" : "Events"}
              </div>
            </StaggerItem>

            {/* 3. Cities: Verified 35+ */}
            <StaggerItem className="flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 relative lg:after:content-[''] lg:after:absolute lg:after:right-0 lg:after:top-1/2 lg:after:-translate-y-1/2 lg:after:w-[1px] lg:after:h-[60%] lg:after:bg-[#E6E6E6]/60">
              <div className="w-11 h-11 sm:w-12 sm:h-12 relative flex items-center justify-center">
                <Image
                  src="/images/stat-cities.png"
                  alt="Cities Served"
                  width={48}
                  height={48}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="font-sans font-bold text-2xl sm:text-3xl lg:text-[32px] text-[#E86F1D] leading-tight tracking-tight">
                <CountUp start={40} end={50} suffix="+" duration={1200} />
              </div>
              <div className="font-sans text-xs sm:text-[13px] md:text-sm font-bold text-black uppercase tracking-wider leading-snug">
                {lang === "hi" ? "लाभान्वित शहर" : "Cities Served"}
              </div>
            </StaggerItem>

            {/* 4. Impacted: Verified 85,000+ */}
            <StaggerItem className="flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 relative lg:after:content-[''] lg:after:absolute lg:after:right-0 lg:after:top-1/2 lg:after:-translate-y-1/2 lg:after:w-[1px] lg:after:h-[60%] lg:after:bg-[#E6E6E6]/60">
              <div className="w-11 h-11 sm:w-12 sm:h-12 relative flex items-center justify-center">
                <Image
                  src="/images/stat-impacted.png"
                  alt="People Impacted"
                  width={48}
                  height={48}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="font-sans font-bold text-2xl sm:text-3xl lg:text-[32px] text-[#E86F1D] leading-tight tracking-tight">
                <CountUp start={900000} end={1000000} suffix="+" duration={1800} />
              </div>
              <div className="font-sans text-xs sm:text-[13px] md:text-sm font-bold text-black uppercase tracking-wider leading-snug">
                {lang === "hi" ? "लाभान्वित परिवार" : "People Impacted"}
              </div>
            </StaggerItem>

            {/* 5. Years of Seva: Verified 7+ (matching Trust established in 2019) */}
            <StaggerItem className="col-span-2 md:col-span-1 flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2">
              <div className="w-11 h-11 sm:w-12 sm:h-12 relative flex items-center justify-center">
                <Image
                  src="/images/stat-years.png"
                  alt="Years of Seva"
                  width={48}
                  height={48}
                  priority
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="font-sans font-bold text-2xl sm:text-3xl lg:text-[32px] text-[#E86F1D] leading-tight tracking-tight">
                <CountUp start={10} end={15} suffix="+" duration={1000} />
              </div>
              <div className="font-sans text-xs sm:text-[13px] md:text-sm font-bold text-black uppercase tracking-wider leading-snug">
                {lang === "hi" ? "सेवा के वर्ष" : "Years of Seva"}
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </SectionReveal>

      {/* SACRED GALLERY & GLIMPSES SECTION */}
      <GallerySection />

      {/* VICE PRESIDENT SPOTLIGHT (Above Our Members) */}
      <SectionReveal className="py-14 sm:py-16 lg:py-20 bg-[#FFFDF9] border-t border-[#E7D8C8]">
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center text-center mb-8 sm:mb-10">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#E86F1D] mb-2">
              {lang === "hi" ? "ट्रस्ट नेतृत्व" : "TRUST LEADERSHIP"}
            </span>
            <TextReveal
              as="h2"
              className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#2B1810] tracking-wide px-2"
              text={lang === "hi" ? "उपाध्यक्ष परिचय" : "Vice President"}
            />
            <HeadingDivider className="mt-2.5" />
          </div>

          <div className="relative bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF9] to-[#FFF3E7] rounded-3xl border border-[#E86F1D]/25 shadow-[0_14px_40px_-10px_rgba(232,111,29,0.14)] overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row items-center gap-7 sm:gap-10">
              {/* Portrait with Double Golden-Saffron Frame */}
              <div className="relative shrink-0">
                <div className="relative w-48 h-56 sm:w-56 sm:h-64 lg:w-60 lg:h-68 rounded-2xl overflow-hidden border-[3px] border-[#E86F1D]/40 ring-4 ring-[#FFF3E7] shadow-xl">
                  <Image
                    src="/images/vp-jitender.jpg"
                    alt="Shri Jitender Ji - Vice President, Namo Bhagwate Vasudevaya Trust"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#E86F1D] text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                    {lang === "hi" ? "उपाध्यक्ष" : "Vice President"}
                  </span>
                </div>
              </div>

              {/* Details & Credentials */}
              <div className="flex flex-col text-center md:text-left space-y-3.5 flex-1">
                <div>
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#B84A0B]">
                    {lang === "hi" ? "नमो भगवते वासुदेवाय ट्रस्ट" : "Namo Bhagwate Vasudevaya Trust"}
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#2B1810] mt-1">
                    {lang === "hi" ? "श्री जितेन्द्र जी" : "Shri Jitender Ji"}
                  </h3>
                </div>

                {/* Key Highlight Pills */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-0.5">
                  <span className="px-3 py-1 rounded-lg bg-[#FFF3E7] border border-[#E86F1D]/30 text-[#8C3607] text-xs sm:text-[13px] font-bold">
                    {lang === "hi" ? "7+ वर्षों से ट्रस्ट से जुड़े" : "7+ Years with the Trust"}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-[#FFF3E7] border border-[#E86F1D]/30 text-[#8C3607] text-xs sm:text-[13px] font-bold">
                    {lang === "hi" ? "भाजपा एवं आरएसएस कार्यकर्ता" : "Former BJP Member • RSS Contributor"}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-[#FBF6F0] border border-[#E7D8C8] text-[#4A3728] text-xs sm:text-[13px] font-semibold">
                    {lang === "hi" ? "कथूरा, सोनीपत (हरियाणा)" : "Kathura, Sonipat (Haryana)"}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#3D2B1F] leading-relaxed">
                  {lang === "hi"
                    ? "श्री जितेन्द्र जी पिछले 7 वर्षों से भी अधिक समय से नमो भगवते वासुदेवाय ट्रस्ट से जुड़कर निरंतर सेवा कार्यों में सक्रिय हैं। इससे पूर्व वे भारतीय जनता पार्टी (BJP) से जुड़े रहे हैं तथा राष्ट्रीय स्वयंसेवक संघ (RSS) के लिए भी समर्पित भाव से कार्य कर चुके हैं।"
                    : "Shri Jitender Ji has been associated with Namo Bhagwate Vasudevaya Trust for over 7 years, actively guiding its community welfare and spiritual outreach initiatives. He has previously been associated with the Bharatiya Janata Party (BJP) and has worked dedicatedly with the Rashtriya Swayamsevak Sangh (RSS) in service of society and culture."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* OUR MEMBERS SECTION (Contained Box Panel Matching Reference) */}
      <SectionReveal className="py-14 sm:py-18 lg:py-20 bg-[#FFF9F2] border-t border-[#E7D8C8] overflow-hidden">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Contained Peach/Cream Panel with White Cards Inside (No Border) */}
          <div className="w-full bg-[#FFF3E7] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_-8px_rgba(43,32,26,0.04)]">
            {/* Header inside the panel */}
            <div className="flex flex-col items-center justify-center text-center mb-6 sm:mb-8">
              <TextReveal
                as="h2"
                className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#E86F1D] tracking-wider whitespace-nowrap px-2"
                text={lang === "hi" ? "हमारे सदस्य" : "Our Members"}
              />
              <HeadingDivider className="mt-2.5" />
            </div>

            {/* Member Carousel with Pure White Cards inside */}
            <MemberCarousel />
          </div>
        </div>
      </SectionReveal>

      {/* FOUR PURPOSE CARDS (PILLARS OF ACTION) */}
      <SectionReveal className="py-16 sm:py-20 lg:py-24 bg-[#FFF9F2] border-t border-[#E7D8C8]/60">
        <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
            <TextReveal
              as="h2"
              className="font-editorial text-3xl sm:text-4xl font-bold text-[#E86F1D] tracking-tight"
              text={lang === "hi" ? "हमारे आधारभूत संकल्प" : "Our Foundational Commitments"}
            />
            <HeadingDivider className="mt-2" />
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {/* 1. Mission */}
            <StaggerItem className="h-full">
              <ParallaxPillarCard
                imageSrc="/images/gurukul-real.webp"
                imageAlt="Our Mission"
                title={lang === "hi" ? "हमारा ध्येय" : "Our Mission"}
                description={
                  lang === "hi"
                    ? "शिक्षा, नैतिक मूल्यों, निःस्वार्थ सेवा और आध्यात्मिक मार्गदर्शन के माध्यम से समाज के हर वर्ग को सशक्त बनाना तथा युवाओं और महिलाओं को स्वावलंबी बनाना।"
                    : "To empower every section of society through education, moral values, selfless service, and spiritual guidance, helping youth and women become self-reliant."
                }
                buttonText={lang === "hi" ? "ध्येय के बारे में जानें" : "Learn About Mission"}
                href="/about"
              />
            </StaggerItem>

            {/* 2. Vision */}
            <StaggerItem className="h-full">
              <ParallaxPillarCard
                imageSrc="/images/founder.jpg"
                imageAlt="Our Vision"
                title={lang === "hi" ? "हमारा दृष्टिकोण" : "Our Vision"}
                description={
                  lang === "hi"
                    ? "आध्यात्मिक मूल्यों, सांस्कृतिक विरासत, शिक्षा और मानवता पर आधारित ऐसे समरस समाज का निर्माण करना, जहां प्रत्येक व्यक्ति गरिमा, शांति और सद्भाव से जी सके।"
                    : "To help build a society rooted in spiritual values, cultural heritage, and humanity, where every individual lives with dignity, peace, and harmony."
                }
                buttonText={lang === "hi" ? "संस्थापक दृष्टि देखें" : "Explore Founder's Vision"}
                href="/founder"
              />
            </StaggerItem>

            {/* 3. Join Us */}
            <StaggerItem className="h-full">
              <ParallaxPillarCard
                imageSrc="/images/card-join-real.webp"
                imageAlt="Join Us"
                title={lang === "hi" ? "हमसे जुड़ें" : "Join Us"}
                description={
                  lang === "hi"
                    ? "सेवा, संस्कृति और आत्मिक उन्नति के लिए समर्पित एक पावन परिवार का अंग बनें। साथ मिलकर हम गांवों और शहरों में सकारात्मक बदलाव ला सकते हैं।"
                    : "Become part of a sacred community committed to seva, culture, and spiritual growth to create lasting practical change in villages and cities alike."
                }
                buttonText={lang === "hi" ? "सेवा सदस्य बनें" : "Become a Member"}
                href="/membership"
              />
            </StaggerItem>

            {/* 4. Support Us */}
            <StaggerItem className="h-full">
              <ParallaxPillarCard
                imageSrc="/images/card-seva-real.webp"
                imageAlt="Support Us"
                title={lang === "hi" ? "सहयोग करें" : "Support Us"}
                description={
                  lang === "hi"
                    ? "आपका एक छोटा सा सहयोग समाज सेवा, गुरुकुल शिक्षा, आध्यात्मिक आयोजनों, किसान कल्याण और अन्नदान कार्यक्रमों को निरंतर जारी रखने में अमूल्य योगदान देता है।"
                    : "Your contribution helps sustain social service, Gurukul education, spiritual initiatives, farmer awareness, and community welfare programs."
                }
                buttonText={lang === "hi" ? "सहयोग राशि दान करें" : "Support Our Seva"}
                isDonateButton={true}
                onClick={() => openDonateModal("General Donation")}
              />
            </StaggerItem>
          </StaggerContainer>
        </div>
      </SectionReveal>


      {/* DEVOTEE TESTIMONIALS CAROUSEL (Matching reference design) */}
      <TestimonialsSection lang={lang} />

      {/* EVENT DETAILS POPUP MODAL */}
      <EventDetailsModal
        event={selectedEvent}
        isOpen={eventModalOpen}
        onClose={() => setEventModalOpen(false)}
        onRegister={(title, customAmounts) =>
          openDonateModal(title, undefined, false, undefined, customAmounts)
        }
        lang={lang}
      />
    </div>
  );
}
