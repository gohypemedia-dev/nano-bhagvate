"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBag, Globe, Menu, X, Heart, User, ChevronDown, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useSmoothScroll } from "@/components/animation/SmoothScrollProvider";
import {
  SITE_LANGUAGES,
  SiteLanguageCode,
  getActiveTranslateCode,
  triggerGoogleTranslate,
} from "@/components/GoogleTranslateBridge";
import AccessibilityWidget from "@/components/AccessibilityWidget";

function LogoSubTagline({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`w-[118%] -mx-[9%] flex flex-col items-center select-none bg-transparent relative z-10 transition-transform group-hover:scale-105 ${compact ? "-mt-[5px]" : "-mt-[6px] xl:-mt-[9px]"}`}>
      <svg
        viewBox="0 0 240 32"
        className={`w-full h-auto ${compact ? "max-h-[15px] sm:max-h-[17px]" : "max-h-[15px] xl:max-h-[18px]"}`}
        fill="none"
      >
        {/* Top Dotted Ornamental Line */}
        <g className="text-[#6B1111]">
          <circle cx="4" cy="6" r="2" fill="currentColor" />
          <line x1="4" y1="6" x2="96" y2="6" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="236" cy="6" r="2" fill="currentColor" />
          <line x1="144" y1="6" x2="236" y2="6" stroke="currentColor" strokeWidth="1.2" />
          <path d="M120 1 L122 4.5 L120 8 L118 4.5 Z" fill="currentColor" />
          <path d="M120 8 L121.3 10.5 L120 12.2 L118.7 10.5 Z" fill="currentColor" />
          <path
            d="M115 6 C111 2 103 3 103 6.5 C103 9 107 9.5 108.5 7.5 C109.5 6 107.5 5 106 5.8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M125 6 C129 2 137 3 137 6.5 C137 9 133 9.5 131.5 7.5 C130.5 6 132.5 5 134 5.8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>

        {/* Tagline Text (scales proportionally, never clips) */}
        <text
          x="120"
          y="22.5"
          textAnchor="middle"
          fill="#6B1111"
          fontSize="13.2"
          fontWeight="700"
          fontFamily="sans-serif"
        >
          घर-घर संस्कार, घर-घर गीता, घर-घर सेवा
        </text>

        {/* Bottom Dotted Line */}
        <g className="text-[#6B1111]">
          <circle cx="4" cy="29" r="1.8" fill="currentColor" />
          <line x1="4" y1="29" x2="236" y2="29" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="236" cy="29" r="1.8" fill="currentColor" />
        </g>
      </svg>
    </div>
  );
}

function BrandTagline({ compact = false }: { compact?: boolean }) {
  return (
    <div className="w-full flex flex-col items-center mt-0.5 select-none bg-transparent">
      {/* Top Golden Ornamental Line */}
      <svg
        viewBox="0 0 240 10"
        className={`w-full text-[#C59034] ${compact ? "h-[3.5px] sm:h-[4.5px]" : "h-[4.5px] xl:h-[5px]"}`}
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M4 7.5 L104 7.5 L107 6.5 L104 5.5 Z" fill="currentColor" />
        <path d="M236 7.5 L136 7.5 L133 6.5 L136 5.5 Z" fill="currentColor" />
        <path d="M120 1 L123 5 L120 8.5 L117 5 Z" fill="currentColor" />
        <path
          d="M116.5 6.5 C113 4.5 110 6 111.5 8 C112.5 9.2 114.5 8 114.5 6.8"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M123.5 6.5 C127 4.5 130 6 128.5 8 C127.5 9.2 125.5 8 125.5 6.8"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>

      {/* Tagline Text */}
      <div
        className={`w-full flex items-center justify-between font-bold text-[#1A4D2E] leading-[1.45] whitespace-nowrap overflow-x-hidden px-0.5 py-[1px] ${compact
          ? "text-[4.2px] min-[360px]:text-[4.8px] min-[400px]:text-[5.5px] sm:text-[6.8px]"
          : "text-[6px] lg:text-[6.2px] xl:text-[7.2px] 2xl:text-[8px]"
          }`}
      >
        <span>भक्ति</span>
        <span className="text-[#C59034] font-normal">|</span>
        <span>सेवा</span>
        <span className="text-[#C59034] font-normal">|</span>
        <span>संस्कार</span>
        <span className="text-[#C59034] font-normal">|</span>
        <span>समर्पण</span>
        <span className="text-[#C59034] font-normal">|</span>
        <span>मानव कल्याण</span>
      </div>

      {/* Bottom Golden Ornamental Line */}
      <svg
        viewBox="0 0 240 10"
        className={`w-full text-[#C59034] ${compact ? "h-[3.5px] sm:h-[4.5px]" : "h-[4.5px] xl:h-[5px]"}`}
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M16 2.5 L104 2.5 L107 3.5 L104 4.5 Z" fill="currentColor" />
        <path d="M224 2.5 L136 2.5 L133 3.5 L136 4.5 Z" fill="currentColor" />
        <path d="M120 9 L122.5 5 L120 1.5 L117.5 5 Z" fill="currentColor" />
        <path
          d="M116.5 3.5 C113 5.5 110 4 111.5 2 C112.5 0.8 114.5 2 114.5 3.2"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M123.5 3.5 C127 5.5 130 4 128.5 2 C127.5 0.8 125.5 2 125.5 3.2"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang, cartCount, setIsCartOpen, openDonateModal, user, isLoadingUser, openAuthModal } = useApp();
  const { lenis } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [initiativesOpen, setInitiativesOpen] = useState(false);
  const [mobileInitiativesOpen, setMobileInitiativesOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileLangMenuOpen, setMobileLangMenuOpen] = useState(false);
  const [activeSiteLang, setActiveSiteLang] = useState<SiteLanguageCode>("en");
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const mobileLangMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
    const activeGt = getActiveTranslateCode();
    if (activeGt) {
      setActiveSiteLang(activeGt);
      if (lang !== "en") setLang("en");
    } else {
      setActiveSiteLang(lang);
    }
  }, [lang, setLang]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
      if (mobileLangMenuRef.current && !mobileLangMenuRef.current.contains(event.target as Node)) {
        setMobileLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectLanguage = (code: SiteLanguageCode) => {
    setActiveSiteLang(code);
    setLangMenuOpen(false);
    setMobileLangMenuOpen(false);
    if (code === "en" || code === "hi") {
      setLang(code);
      triggerGoogleTranslate("en");
    } else {
      setLang("en");
      triggerGoogleTranslate(code);
    }
  };

  const currentLangOption =
    SITE_LANGUAGES.find((item) => item.code === activeSiteLang) ?? SITE_LANGUAGES[0];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    let unsubscribeLenis: (() => void) | undefined;
    if (lenis) {
      const lenisHandler = (e: any) => {
        const scrollY = e.scroll ?? window.scrollY ?? 0;
        setScrolled(scrollY > 20);
      };
      lenis.on("scroll", lenisHandler);
      unsubscribeLenis = () => {
        lenis.off("scroll", lenisHandler);
      };
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (unsubscribeLenis) unsubscribeLenis();
    };
  }, [lenis]);

  // Navigation Links including dedicated Gallery page
  const navLinks = [
    { href: "/", label: lang === "hi" ? "मुख्य पृष्ठ" : "Home" },
    { href: "/about", label: lang === "hi" ? "हमारे बारे में" : "About Us" },
    {
      href: "/initiatives",
      label: lang === "hi" ? "हमारी पहल" : "Our Initiatives",
      children: [
        {
          href: "/initiatives",
          label: lang === "hi" ? "हमारी पहल" : "Our Initiatives",
          sub: lang === "hi" ? "मुख्य सेवा परियोजनाएँ" : "Core Seva Programs",
        },
        {
          href: "/service-cells",
          label: lang === "hi" ? "राष्ट्रीय सेवा प्रकोष्ठ" : "National Service Cells",
          sub: lang === "hi" ? "01 से 17 राष्ट्रीय प्रकोष्ठ" : "17 National Wings (01–17)",
        },
        {
          href: "/service-cells/national-social-service",
          label: lang === "hi" ? "राष्ट्रीय समाजसेवी प्रकोष्ठ" : "Social Service Wing",
          sub: lang === "hi" ? "प्रतिष्ठित समाजसेवी एवं मानव सेवा" : "Humanitarian Leadership",
        },
        {
          href: "/councils",
          label: lang === "hi" ? "राष्ट्रीय विशेषज्ञ परिषद" : "Expert Councils",
          sub: lang === "hi" ? "IAS, पुलिस, न्याय, संत व समाजसेवी" : "IAS, Police, Judiciary, Saints & More",
        },
        {
          href: "/up-directory",
          label: lang === "hi" ? "उत्तर प्रदेश प्रशासन निर्देशिका" : "UP Admin Directory",
          sub: lang === "hi" ? "75 जिले, 18 मंडल, मंत्रिपरिषद" : "75 Districts, Divisions & Govt",
        },
        {
          href: "/csr",
          label: lang === "hi" ? "सीएसआर एवं संस्थागत सहभागिता" : "CSR & Partnerships",
          sub: lang === "hi" ? "कॉर्पोरेट व संस्थागत सहयोग" : "Corporate & Institutional Alliances",
        },
      ],
    },
    { href: "/gallery", label: lang === "hi" ? "झलकियाँ" : "Gallery" },
    { href: "/founder", label: lang === "hi" ? "संस्थापक का दृष्टिकोण" : "Founder’s Vision" },
    { href: "/membership", label: lang === "hi" ? "सदस्यता" : "Membership" },
    { href: "/books", label: lang === "hi" ? "पुस्तकें" : "Books" },
    { href: "/contact", label: lang === "hi" ? "संपर्क" : "Contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-[#FFF9F2]/95 backdrop-blur-md shadow-warm-sm border-b border-[#E7D8C8]"
          : "bg-[#FFF9F2] border-b border-[#E7D8C8]/60"
          }`}
      >
        {/* DESKTOP & LAPTOP 3-ZONE LAYOUT (visible >= 1024px / lg) */}
        <div className="max-w-[1560px] w-full mx-auto px-3 sm:px-4 lg:px-2.5 xl:px-5 2xl:px-8 box-border">
          {/* DESKTOP / LAPTOP HEADER (visible >= 1024px) */}
          <div className="hidden lg:flex items-center justify-between h-[70px] xl:h-[80px] 2xl:h-[84px] gap-1.5 xl:gap-3 2xl:gap-5">

            {/* 1. LEFT: Trust Logo + Brand Name */}
            <Link href="/" className="flex items-center gap-1.5 xl:gap-2.5 2xl:gap-3 shrink-0 group whitespace-nowrap">
              <div className="flex flex-col items-center justify-center shrink-0 w-[44px] xl:w-[60px] 2xl:w-[74px]">
                <div className="relative w-[42px] h-[42px] xl:w-[58px] xl:h-[58px] 2xl:w-[72px] 2xl:h-[72px] overflow-hidden transition-transform group-hover:scale-105 shrink-0 mix-blend-multiply">
                  <Image
                    src="/images/logo.jpg"
                    alt="Namo Bhagwate Vasudevaya Trust Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <LogoSubTagline />
              </div>
              <div className="flex flex-col shrink-0 justify-center">
                <span className={`font-editorial font-bold text-[#E86F1D] leading-tight transition-colors whitespace-nowrap ${lang === "hi" ? "text-[13px] xl:text-[16.5px] 2xl:text-[20px] tracking-[0.28em] xl:tracking-[0.32em] 2xl:tracking-[0.34em]" : "text-[11px] xl:text-[14.5px] 2xl:text-[18px] tracking-[0.06em] xl:tracking-[0.12em] 2xl:tracking-[0.17em]"}`}>
                  {lang === "hi" ? "नमो भगवते" : "NAMO BHAGWATE"}
                </span>
                <span className={`font-editorial font-bold text-[#E86F1D] uppercase leading-tight whitespace-nowrap ${lang === "hi" ? "text-[13px] xl:text-[16.5px] 2xl:text-[20px] tracking-[0.12em] xl:tracking-[0.14em] 2xl:tracking-[0.15em]" : "text-[11px] xl:text-[14.5px] 2xl:text-[18px] tracking-[0.01em] xl:tracking-[0.03em] 2xl:tracking-[0.05em]"}`}>
                  {lang === "hi" ? "वासुदेवाय ट्रस्ट" : "VASUDEVAYA TRUST"}
                </span>
                <BrandTagline />
              </div>
            </Link>

            {/* 2. CENTER: Navigation Menu */}
            <nav className="flex items-center justify-center gap-0 xl:gap-0.5 2xl:gap-1.5 shrink-0 whitespace-nowrap">
              {navLinks.map((link) => {
                if (link.children) {
                  const isGroupActive =
                    pathname === "/initiatives" ||
                    pathname.startsWith("/service-cells") ||
                    pathname === "/councils" ||
                    pathname === "/up-directory" ||
                    pathname === "/csr";
                  return (
                    <div
                      key={link.href}
                      className="relative"
                      onMouseEnter={() => setInitiativesOpen(true)}
                      onMouseLeave={() => setInitiativesOpen(false)}
                    >
                      <button
                        type="button"
                        onClick={() => setInitiativesOpen((prev) => !prev)}
                        aria-expanded={initiativesOpen}
                        className={`inline-flex items-center gap-0.5 xl:gap-1 px-1.5 xl:px-2 2xl:px-2.5 py-1 xl:py-1.5 rounded-lg text-[11px] xl:text-[13px] 2xl:text-[15px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${isGroupActive
                          ? "text-[#E86F1D] bg-[#FBF2E7] font-bold shadow-xs"
                          : "text-[#2B201A]/85 hover:text-[#E86F1D] hover:bg-[#FBF2E7]/70"
                          }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${initiativesOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>

                      {initiativesOpen && (
                        <div className="absolute left-0 top-full pt-2 z-50 w-56">
                          <div className="rounded-2xl bg-[#FFF9F2] border border-[#E7D8C8] shadow-xl p-1.5 space-y-1">
                            {link.children.map((child) => {
                              const childActive =
                                child.href === "/service-cells"
                                  ? pathname.startsWith("/service-cells")
                                  : pathname === child.href;
                              return (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setInitiativesOpen(false)}
                                  className={`block rounded-xl px-3.5 py-2.5 transition-colors whitespace-normal ${childActive
                                    ? "bg-[#FBF2E7] text-[#E86F1D]"
                                    : "text-[#2B201A] hover:bg-[#FBF2E7]/80"
                                    }`}
                                >
                                  <p className="text-xs sm:text-sm font-bold leading-snug">
                                    {child.label}
                                  </p>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-1.5 xl:px-2 2xl:px-2.5 py-1 xl:py-1.5 rounded-lg text-[11px] xl:text-[13px] 2xl:text-[15px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${isActive
                      ? "text-[#E86F1D] bg-[#FBF2E7] font-bold shadow-xs"
                      : "text-[#2B201A]/85 hover:text-[#E86F1D] hover:bg-[#FBF2E7]/70"
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* 3. RIGHT: Listen + Language Selector + Cart + Account + Orange Donate Button */}
            <div className="flex items-center justify-end gap-1 xl:gap-2 2xl:gap-3 shrink-0 whitespace-nowrap">
              <AccessibilityWidget />
              {/* Language Selector Dropdown (6 Languages) */}
              <div className="relative notranslate" ref={langMenuRef}>
                <button
                  type="button"
                  onClick={() => setLangMenuOpen((prev) => !prev)}
                  aria-expanded={langMenuOpen}
                  className="flex items-center gap-1 px-1.5 xl:px-2.5 py-1 xl:py-1.5 rounded-lg xl:rounded-xl border border-[#E7D8C8] text-[10.5px] xl:text-xs font-bold text-[#2B201A] hover:bg-[#FBF2E7] transition-colors min-h-[32px] xl:min-h-[40px] shrink-0 cursor-pointer"
                  title="Change Language"
                >
                  <Globe className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#B8893E]" />
                  <span>{currentLangOption.nativeLabel}</span>
                  <ChevronDown
                    className={`w-3 h-3 text-[#2B201A]/70 transition-transform duration-200 ${langMenuOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {langMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 z-50 w-48 rounded-2xl bg-[#FFF9F2] border border-[#E7D8C8] shadow-xl p-1.5 space-y-0.5">
                    {SITE_LANGUAGES.map((item) => {
                      const isSelected = activeSiteLang === item.code;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => handleSelectLanguage(item.code)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition-colors cursor-pointer ${isSelected
                            ? "bg-[#FBF2E7] text-[#E86F1D] font-bold"
                            : "text-[#2B201A] hover:bg-[#FBF2E7]/80 font-semibold"
                            }`}
                        >
                          <div>
                            <span className="block leading-tight">{item.nativeLabel}</span>
                            {item.nativeLabel !== item.englishLabel && (
                              <span className="block text-[10px] text-[#2B201A]/60 font-medium">
                                {item.englishLabel}
                              </span>
                            )}
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#E86F1D] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Cart Icon */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-1 xl:p-2 text-[#2B201A] hover:text-[#E86F1D] rounded-lg xl:rounded-xl hover:bg-[#FBF2E7] transition-colors min-h-[32px] min-w-[32px] xl:min-h-[40px] xl:min-w-[40px] flex items-center justify-center border border-transparent hover:border-[#E7D8C8] shrink-0"
                aria-label="View Cart"
              >
                <ShoppingBag className="w-4 h-4 xl:w-5 xl:h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#E86F1D] text-white text-[10px] font-bold w-4 h-4 xl:w-5 xl:h-5 rounded-full flex items-center justify-center animate-pulse">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Account Icon (Instant 0ms render, no layout shift or delayed pop-in) */}
              {user ? (
                <Link
                  href="/account"
                  className="relative p-1 xl:p-2 text-[#E86F1D] hover:text-[#D25E12] rounded-lg xl:rounded-xl border border-[#B8893E] bg-[#FBF2E7] hover:bg-[#E7D8C8]/60 transition-colors min-h-[32px] min-w-[32px] xl:min-h-[40px] xl:min-w-[40px] flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="My Account & Orders"
                  title={`Signed in as ${user.name}`}
                >
                  <User className="w-4 h-4 xl:w-5 xl:h-5" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => openAuthModal()}
                  className="flex p-1 xl:p-2 text-[#2B201A] hover:text-[#E86F1D] rounded-lg xl:rounded-xl border border-[#E7D8C8] hover:bg-[#FBF2E7] transition-colors min-h-[32px] min-w-[32px] xl:min-h-[40px] xl:min-w-[40px] items-center justify-center shrink-0 cursor-pointer"
                  aria-label={lang === "hi" ? "साइन इन करें" : "Sign in"}
                  title={lang === "hi" ? "साइन इन करें" : "Sign in"}
                >
                  <User className="w-4 h-4 xl:w-5 xl:h-5" />
                </button>
              )}

              {/* Orange Donate CTA Button */}
              <button
                onClick={() => openDonateModal("General Donation")}
                className="flex items-center gap-1 xl:gap-1.5 h-[32px] xl:h-[40px] 2xl:h-[46px] px-2 xl:px-3.5 2xl:px-5 bg-[#E86F1D] hover:bg-[#D25E12] text-white text-[10px] xl:text-xs font-bold uppercase tracking-wider rounded-lg xl:rounded-[14px] shadow-warm-sm hover:shadow-warm-md transition-all shrink-0 cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 xl:w-4 xl:h-4 fill-current text-white" />
                <span>{lang === "hi" ? "दान करें" : "Donate"}</span>
              </button>
            </div>

          </div>

        {/* MOBILE / TABLET HEADER BAR (< 1024px) */}
        <div className="flex lg:hidden items-center justify-between h-[68px] sm:h-[74px] gap-2">
          {/* Mobile Logo + Brand (Enlarged & aligned with desktop) */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 group shrink">
            <div className="flex flex-col items-center justify-center shrink-0 w-[52px] sm:w-[58px]">
              <div className="relative w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] overflow-hidden transition-transform group-hover:scale-105 shrink-0 mix-blend-multiply">
                <Image
                  src="/images/logo.jpg"
                  alt="Namo Bhagwate Vasudevaya Trust Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <LogoSubTagline compact />
            </div>
            <div className="flex flex-col min-w-0 shrink">
              <span className={`font-editorial font-bold text-[#E86F1D] leading-tight whitespace-nowrap truncate ${lang === "hi" ? "text-[13px] min-[400px]:text-[15px] sm:text-[17px] tracking-[0.08em]" : "text-[11.5px] min-[400px]:text-[13px] sm:text-[15.5px] tracking-[0.11em] min-[400px]:tracking-[0.14em] sm:tracking-[0.16em]"}`}>
                {lang === "hi" ? "नमो भगवते" : "NAMO BHAGWATE"}
              </span>
              <span className={`font-editorial font-bold text-[#E86F1D] uppercase leading-tight whitespace-nowrap truncate ${lang === "hi" ? "text-[13px] min-[400px]:text-[15px] sm:text-[17px] tracking-[0.04em]" : "text-[11.5px] min-[400px]:text-[13px] sm:text-[15.5px] tracking-[0.03em] min-[400px]:tracking-[0.05em] sm:tracking-[0.07em]"}`}>
                {lang === "hi" ? "वासुदेवाय ट्रस्ट" : "VASUDEVAYA TRUST"}
              </span>
              <BrandTagline compact />
            </div>
          </Link>

          {/* Mobile Controls: Listen + Language + Cart + Hamburger */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <AccessibilityWidget compact />
            {/* Language Dropdown (Mobile) */}
            <div className="relative notranslate" ref={mobileLangMenuRef}>
              <button
                type="button"
                onClick={() => setMobileLangMenuOpen((prev) => !prev)}
                aria-expanded={mobileLangMenuOpen}
                className="flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-1.5 rounded-lg border border-[#E7D8C8] text-[11px] font-bold text-[#2B201A] hover:bg-[#FBF2E7] transition-colors min-h-[36px] cursor-pointer"
                title="Change Language"
              >
                <Globe className="w-3.5 h-3.5 text-[#B8893E]" />
                <span>{currentLangOption.nativeLabel}</span>
                <ChevronDown
                  className={`w-3 h-3 text-[#2B201A]/70 transition-transform duration-200 ${
                    mobileLangMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileLangMenuOpen && (
                <div className="absolute right-0 top-full mt-2 z-50 w-44 rounded-2xl bg-[#FFF9F2] border border-[#E7D8C8] shadow-xl p-1.5 space-y-0.5">
                  {SITE_LANGUAGES.map((item) => {
                    const isSelected = activeSiteLang === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => handleSelectLanguage(item.code)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#FBF2E7] text-[#E86F1D] font-bold"
                            : "text-[#2B201A] hover:bg-[#FBF2E7]/80 font-semibold"
                        }`}
                      >
                        <span>
                          {item.nativeLabel}
                          {item.nativeLabel !== item.englishLabel ? ` (${item.englishLabel})` : ""}
                        </span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#E86F1D] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Cart Icon */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-1.5 sm:p-2 text-[#2B201A] rounded-lg hover:bg-[#FBF2E7] min-h-[36px] min-w-[36px] flex items-center justify-center"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#E86F1D] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 text-[#2B201A] rounded-lg hover:bg-[#FBF2E7] min-h-[36px] min-w-[36px] flex items-center justify-center"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

          {/* MOBILE / TABLET MENU DRAWER (< 1024px) - PORTAL SLIDE-OVER DRAWER */}
          {mounted && mobileMenuOpen && createPortal(
            <div className="lg:hidden fixed inset-0 z-[9999]">
              {/* Dimmed Backdrop */}
              <div
                onClick={() => setMobileMenuOpen(false)}
                className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
                aria-hidden="true"
              />

              {/* Narrow Slide-Over Drawer on Right Edge (Max 340px) */}
              <div className="absolute top-0 right-0 bottom-0 w-[85%] max-w-[340px] bg-[#FFF9F2] shadow-2xl flex flex-col justify-between p-5 border-l border-[#E7D8C8] animate-in slide-in-from-right duration-250 z-10 overflow-y-auto">
                <div>
                  {/* Drawer Top Header: Logo + Close */}
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E7D8C8]/70 mb-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="flex flex-col items-center justify-center shrink-0 w-[52px]">
                        <div className="relative w-[52px] h-[52px] overflow-hidden shrink-0 mix-blend-multiply">
                          <Image
                            src="/images/logo.jpg"
                            alt="Trust Logo"
                            fill
                            className="object-contain"
                          />
                        </div>
                        <LogoSubTagline compact />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <h3 className="font-editorial text-[13px] min-[380px]:text-[14.5px] font-bold tracking-[0.12em] text-[#E86F1D] leading-tight whitespace-nowrap truncate">
                          {lang === "hi" ? "नमो भगवते" : "NAMO BHAGWATE"}
                        </h3>
                        <p className="font-editorial text-[13px] min-[380px]:text-[14.5px] font-bold tracking-[0.03em] text-[#E86F1D] uppercase leading-tight whitespace-nowrap truncate">
                          {lang === "hi" ? "वासुदेवाय ट्रस्ट" : "VASUDEVAYA TRUST"}
                        </p>
                        <BrandTagline compact />
                      </div>
                    </div>

                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-1.5 rounded-lg border border-[#E7D8C8] text-[#2B201A] hover:bg-[#FBF2E7] transition-colors cursor-pointer shrink-0"
                      aria-label="Close menu"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Navigation Links */}
                  <nav className="grid gap-1 py-1" aria-label="Mobile Navigation">
                    {navLinks.map((link) => {
                      if (link.children) {
                        const isGroupActive =
                          pathname === "/initiatives" ||
                          pathname.startsWith("/service-cells") ||
                          pathname === "/councils" ||
                          pathname === "/up-directory" ||
                          pathname === "/csr";
                        return (
                          <div key={link.href} className="space-y-1">
                            <button
                              type="button"
                              onClick={() => setMobileInitiativesOpen((prev) => !prev)}
                              className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between min-h-[42px] cursor-pointer ${isGroupActive
                                ? "bg-[#FBF2E7] text-[#E86F1D] font-bold border border-[#E86F1D]/20 shadow-xs"
                                : "text-[#2B201A] hover:bg-[#FBF2E7]"
                                }`}
                            >
                              <span>{link.label}</span>
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-200 ${mobileInitiativesOpen ? "rotate-180" : ""
                                  }`}
                              />
                            </button>
                            {mobileInitiativesOpen && (
                              <div className="pl-3 space-y-1">
                                {link.children.map((child) => {
                                  const childActive =
                                    child.href === "/service-cells"
                                      ? pathname.startsWith("/service-cells")
                                      : pathname === child.href;
                                  return (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      onClick={() => {
                                        setMobileMenuOpen(false);
                                        setMobileInitiativesOpen(false);
                                      }}
                                      className={`block px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${childActive
                                        ? "bg-[#FBF2E7] text-[#E86F1D] font-bold"
                                        : "text-[#2B201A]/85 hover:bg-[#FBF2E7]"
                                        }`}
                                    >
                                      {child.label}
                                    </Link>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      }

                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center min-h-[42px] ${pathname === link.href
                            ? "bg-[#FBF2E7] text-[#E86F1D] font-bold border border-[#E86F1D]/20 shadow-xs"
                            : "text-[#2B201A] hover:bg-[#FBF2E7]"
                            }`}
                        >
                          {link.label}
                        </Link>
                      );
                    })}

                    {!user && !isLoadingUser && (
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          openAuthModal();
                        }}
                        className="px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 min-h-[42px] text-[#2B201A] hover:bg-[#FBF2E7] text-left cursor-pointer"
                      >
                        <User className="w-4 h-4 text-[#E86F1D]" />
                        <span>{lang === "hi" ? "साइन इन करें" : "Sign in"}</span>
                      </button>
                    )}
                    {user && (
                      <Link
                        href="/account"
                        onClick={() => setMobileMenuOpen(false)}
                        className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 min-h-[42px] ${pathname === "/account"
                          ? "bg-[#FBF2E7] text-[#E86F1D] font-bold border border-[#E86F1D]/20 shadow-xs"
                          : "text-[#2B201A] hover:bg-[#FBF2E7]"
                          }`}
                      >
                        <User className="w-4 h-4 text-[#E86F1D]" />
                        <span>{lang === "hi" ? "मेरा खाता एवं आर्डर्स" : "My Account & Orders"}</span>
                      </Link>
                    )}
                  </nav>
                </div>

                {/* Drawer Bottom Actions: Donate CTA */}
                <div className="pt-4 border-t border-[#E7D8C8]/70 space-y-2.5">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openDonateModal("General Donation");
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-[#E86F1D] hover:bg-[#D25E12] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-warm-sm active:scale-95 transition-all min-h-[44px] cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                    <span>{lang === "hi" ? "दान करें" : "Donate Now"}</span>
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )}

      </header>
      {/* Invisible spacer so fixed header does not collapse the flow of following content */}
      <div
        className="h-[68px] sm:h-[74px] lg:h-[70px] xl:h-[80px] 2xl:h-[84px] w-full shrink-0 pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
}
