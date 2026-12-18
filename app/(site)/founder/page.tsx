"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShieldCheck, Users } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AUDIENCE_MESSAGES } from "@/lib/founder-messages";
import {
  TextReveal,
  ParagraphReveal,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
  ParallaxSection,
  ParallaxImage,
} from "@/components/animation";
import HeadingDivider from "@/components/HeadingDivider";

export default function FounderPage() {
  const { lang, openDonateModal } = useApp();
  const hi = lang === "hi";

  return (
    <div className="w-full space-y-0 text-[#2B201A] font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#1F150E] md:bg-[#F7EDE1] border-b border-[#E7D8C8] min-h-[calc(100vh-68px)] sm:min-h-[calc(100vh-74px)] min-[1000px]:min-h-[calc(100vh-76px)] xl:min-h-[calc(100vh-82px)] md:flex md:items-center">
        {/* Desktop Panoramic Background Banner */}
        <div className="hidden md:block absolute inset-0 z-0 overflow-hidden">
          <ParallaxSection range={[0, 30]} className="w-full h-full">
            <div className="relative w-full h-[108%] -mt-4 sm:-mt-5 md:-mt-6">
              <Image
                src="/images/founder-hero-banner.png"
                alt="Pujaniya Sadhvi Vijeshanand Saraswati Ji - Founder"
                fill
                priority
                sizes="100vw"
                className="object-cover object-[80%_top] lg:object-[82%_top]"
              />
            </div>
            <div
              className="absolute -top-10 -bottom-10 inset-x-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, #F7EDE1 0%, #F7EDE1 47%, rgba(247,237,225,0.98) 51%, rgba(247,237,225,0.85) 56%, rgba(247,237,225,0.45) 62%, rgba(247,237,225,0.12) 67%, rgba(247,237,225,0) 72%)",
              }}
            />
          </ParallaxSection>
        </div>

        {/* MOBILE HERO */}
        <div className="md:hidden relative z-1 w-full h-[calc(100vh-68px)] min-h-[540px] flex items-center justify-center overflow-hidden">
          <ParallaxImage offset={30} className="absolute inset-0 w-full h-full">
            <Image
              src="/images/founder-mobile-hero.png"
              alt="Pujaniya Sadhvi Vijeshanand Saraswati Ji - Founder"
              fill
              priority
              sizes="100vw"
              className="w-full h-full object-cover object-top block select-none pointer-events-none"
            />
          </ParallaxImage>

          <div className="absolute bottom-0 inset-x-0 z-20 w-full px-4 pt-16 pb-6 bg-gradient-to-t from-black/95 via-black/70 to-transparent flex flex-col items-center gap-2 text-center pointer-events-auto">
            <p className={`text-[11px] font-bold text-[#FBBF24] ${hi ? "tracking-normal" : "uppercase tracking-widest"}`}>
              {hi ? "संस्थापक एवं राष्ट्रीय अध्यक्ष" : "Founder & National President"}
            </p>
            <TextReveal as="h2" className="font-editorial text-sm sm:text-base font-extrabold text-white tracking-wide leading-tight drop-shadow-md">
              {hi ? "पूजनीय साध्वी विजेशानंद सरस्वती जी" : "Pujaniya Sadhvi Vijeshanand Saraswati Ji"}
            </TextReveal>
            <div className="flex items-center justify-center gap-2.5 w-full max-w-xs pt-1">
              <a
                href="#founder-story"
                className="flex-1 py-2 px-3 rounded-lg bg-[#E86F1D] text-white font-bold text-xs uppercase tracking-wider text-center shadow-md active:scale-95 transition-transform"
              >
                {hi ? "जीवन यात्रा" : "Biography"}
              </a>
              <Link
                href="/membership#join-service-cell"
                className="flex-1 py-2 px-3 rounded-lg bg-white text-[#2B201A] font-bold text-xs uppercase tracking-wider text-center shadow-md flex items-center justify-center gap-1 active:scale-95 transition-transform"
              >
                <span>{hi ? "संकल्प से जुड़ें" : "Join"}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Hero Content */}
        <div className="hidden md:block relative z-10 page-container py-8 sm:py-12 md:py-24 w-full">
          <div className="md:max-w-[54%] lg:max-w-xl xl:max-w-2xl space-y-4 sm:space-y-5">
            <TextReveal
              as="h1"
              className={`font-editorial text-3xl md:text-[32px] lg:text-[40px] xl:text-[48px] font-bold text-[#1F1712] tracking-tight ${hi ? "leading-[1.38]" : "leading-[1.15]"
                }`}
            >
              {hi ? (
                <>
                  <span className="lg:whitespace-nowrap">संस्थापक एवं राष्ट्रीय अध्यक्ष</span> <br />
                  <span className="text-[#E86F1D]">
                    पूजनीय साध्वी <br />
                    विजेशानंद सरस्वती जी
                  </span>
                </>
              ) : (
                <>
                  <span className="lg:whitespace-nowrap">Founder &amp; National President</span> <br />
                  <span className="text-[#E86F1D]">
                    Pujaniya Sadhvi <br />
                    Vijeshanand Saraswati Ji
                  </span>
                </>
              )}
            </TextReveal>

            <p className={`text-xs sm:text-sm font-bold text-[#14532D] ${hi ? "tracking-normal" : "tracking-wide"}`}>
              {hi
                ? "एक जीवन — एक मंत्र — एक संकल्प — सम्पूर्ण सृष्टि के कल्याण के लिए समर्पित एक आध्यात्मिक यात्रा"
                : "One Life — One Mantra — One Resolve — A Spiritual Journey Dedicated to All Creation"}
            </p>

            <ParagraphReveal className="text-sm sm:text-base text-[#3E3129] leading-relaxed font-sans font-medium space-y-2">
              <p>
                {hi
                  ? "“मेरा जीवन मेरा नहीं, मेरे आराध्य प्रभु श्रीकृष्ण की अमानत है। मेरी प्रत्येक साँस में उनका नाम हो, मेरे प्रत्येक विचार में उनकी चेतना हो, मेरे प्रत्येक कर्म में उनकी सेवा हो और मेरे अस्तित्व का प्रत्येक क्षण उनकी बनाई हुई सम्पूर्ण सृष्टि के कल्याण के लिए समर्पित हो।”"
                  : "“My life is not mine—it is a sacred trust of my beloved Lord Shri Krishna. May His Name dwell in every breath, His consciousness in every thought, His service in every action, and every moment of my existence be dedicated to the welfare of all creation.”"}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#E86F1D]">
                {hi
                  ? "“मैं इस संसार से अपने लिए क्या लेकर जाऊँगी, यह महत्वपूर्ण नहीं है। महत्वपूर्ण यह है कि मेरे जाने के बाद इस संसार के लिए क्या छोड़कर जाऊँगी।”"
                  : "“What I take from this world for myself is not what matters—what matters is what I leave behind for this world after I am gone.”"}
              </p>
            </ParagraphReveal>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#founder-story"
                className="inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                <span>{hi ? "मेरी आध्यात्मिक यात्रा" : "Read Spiritual Journey"}</span>
              </a>
              <Link
                href="/membership#join-service-cell"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl bg-white/85 hover:bg-white text-[#2B201A] font-bold text-xs sm:text-sm uppercase tracking-wider border border-[#E7D8C8] shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <span>{hi ? "इस संकल्प से जुड़ें" : "Join This Resolve"}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IDENTITY, SPIRITUAL JOURNEY, NBVT & VASUDHAIVA KUTUMBAKAM */}
      <SectionReveal className="py-16 sm:py-20 lg:py-24 bg-[#FBF6EE]" id="founder-story">
        <div className="page-container max-w-5xl lg:max-w-6xl space-y-10">
          <div className="text-center space-y-2">
            <TextReveal as="h2" className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#E86F1D]">
              {hi
                ? "मेरी पहचान मेरा पद नहीं, मेरा संकल्प है"
                : "My Identity Is Not My Position, It Is My Resolve"}
            </TextReveal>
            <HeadingDivider className="my-1.5" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Card 1: Identity & Spiritual Journey */}
            <ParagraphReveal className="bg-white rounded-3xl border border-[#E7D8C8] p-6 sm:p-8 shadow-sm space-y-4 text-sm sm:text-base text-[#3E3129] leading-relaxed">
              <p>
                {hi
                  ? "मैं पूजनीय साध्वी विजेशानंद सरस्वती जी, अपने जीवन को भगवान श्रीकृष्ण के चरणों में समर्पित एक आध्यात्मिक साधना और मानवता की सेवा की यात्रा मानती हूँ। मेरे लिए जीवन का वास्तविक अर्थ अपने अस्तित्व को ऐसे उद्देश्य से जोड़ देना है, जिससे दूसरों के जीवन में प्रकाश उत्पन्न हो—निराश को आशा, असहाय को सहारा, भूखे को भोजन, बच्चे को शिक्षा, महिला को आत्मसम्मान, किसान को समृद्धि और युवा को उद्देश्य मिले।"
                  : "I, Pujaniya Sadhvi Vijeshanand Saraswati Ji, see my life as a journey of devotion at Lord Shri Krishna’s lotus feet and service to humanity. Life’s true meaning is uniting our existence with a purpose that brings light to others—hope to the despairing, support to the helpless, food to the hungry, education to every child, dignity to women, prosperity to farmers, and purpose to youth."}
              </p>

              <h3 className="font-editorial text-xl font-bold text-[#E86F1D] pt-1">
                {hi
                  ? "मेरी आध्यात्मिक यात्रा — बचपन से जीवन की अंतिम साँस तक"
                  : "My Spiritual Journey — From Childhood to My Last Breath"}
              </h3>

              <p>
                {hi ? (
                  <>
                    विद्यालय में पाँचवीं कक्षा से ही मंत्र साधना और प्रभु स्मरण के प्रति मेरी रुचि जागृत हुई। समय के साथ यह भावना केवल पूजा-पाठ तक सीमित नहीं रही—मेरे हृदय में एक महामंत्र निरंतर गूँजता रहा—<strong className="font-bold text-[#E86F1D]">“ॐ नमो भगवते वासुदेवाय”</strong>। यह मेरी आत्मा की पुकार और प्रत्येक कर्म को प्रभु के चरणों में अर्पित करने का माध्यम है।
                  </>
                ) : (
                  <>
                    From fifth grade in school, mantra meditation and remembrance of the Divine awakened within me. Over time, one Mahamantra echoed ceaselessly in my heart—<strong className="font-bold text-[#E86F1D]">“<span className="notranslate">ॐ</span> Namo Bhagwate Vasudevaya”</strong>—the voice of my soul and the medium to offer every deed at the Lord’s feet.
                  </>
                )}
              </p>

              <p>
                {hi
                  ? "मेरी इच्छा है कि जैसे साँसों का चलना स्वाभाविक है, वैसे ही प्रभु का स्मरण भी हर मनुष्य के जीवन का हिस्सा बने—चाहे वह मंदिर में हो या कार्यालय में, खेत में हो या प्रयोगशाला में, अस्पताल में हो या न्यायालय में, सीमा पर हो या संसद में।"
                  : "I wish that just as breathing is natural, remembering God becomes natural to every life—whether in a temple or office, field or laboratory, hospital or courtroom, at the border or in parliament."}
              </p>
            </ParagraphReveal>

            {/* Card 2: NBVT 2019 & Vasudhaiva Kutumbakam */}
            <ParagraphReveal className="bg-white rounded-3xl border border-[#E7D8C8] p-6 sm:p-8 shadow-sm space-y-4 text-sm sm:text-base text-[#3E3129] leading-relaxed">
              <h3 className="font-editorial text-xl font-bold text-[#E86F1D]">
                {hi
                  ? "नमो भगवते वासुदेवाय ट्रस्ट — एक संस्था नहीं, युगों तक चलने वाला संकल्प"
                  : "Namo Bhagwate Vasudevaya Trust — Not Just an Institution, An Eternal Resolve"}
              </h3>
              <p>
                {hi ? (
                  <>
                    <strong>वर्ष 2019 में नमो भगवते वासुदेवाय ट्रस्ट (NBVT)</strong> की स्थापना एक ऐसे विचार को धरातल पर उतारने के लिए की गई जहाँ श्रीकृष्ण भक्ति और मानव सेवा अलग न हों; जहाँ गीता का ज्ञान जीवन में उतरे; जहाँ शिक्षा के साथ संस्कार, विज्ञान के साथ विवेक, शक्ति के साथ करुणा, संपन्नता के साथ दानशीलता और नेतृत्व के साथ उत्तरदायित्व हो।
                  </>
                ) : (
                  <>
                    <strong>Founded in 2019, Namo Bhagwate Vasudevaya Trust (NBVT)</strong> began as a resolve where Shri Krishna devotion and human service are inseparable—where Gita wisdom is lived, education carries values, science carries wisdom, power carries compassion, and leadership carries accountability.
                  </>
                )}
              </p>

              <h3 className="font-editorial text-xl font-bold text-[#14532D] pt-1">
                {hi ? "मेरा विश्व दृष्टिकोण — वसुधैव कुटुम्बकम्" : "My Worldview — Vasudhaiva Kutumbakam"}
              </h3>
              <p>
                {hi
                  ? "सम्पूर्ण पृथ्वी एक परिवार है। मैं ऐसा विश्व देखना चाहती हूँ जहाँ युद्ध के स्थान पर संवाद हो, हिंसा के स्थान पर शांति हो, शोषण के स्थान पर न्याय हो और मनुष्य की पहचान जाति, भाषा, देश या पद से नहीं, बल्कि उसके चरित्र, कर्म और मानवीय संवेदना से हो।"
                  : "The whole earth is one family. I envision a world where dialogue replaces war, peace replaces violence, justice replaces exploitation, and humanity is recognized not by caste, language, nation, or status, but by character and compassion."}
              </p>
            </ParagraphReveal>
          </div>
        </div>
      </SectionReveal>

      {/* 3. LIFE PHILOSOPHY BANNER */}
      <section className="relative overflow-hidden py-16 sm:py-24 border-y border-[#E7D8C8] flex items-center">
        <ParallaxImage offset={35} className="absolute inset-0 z-0">
          <Image
            src="/images/founder-philosophy-bg.jpg"
            alt="Sacred Bhagavad Gita Scripture and Rudraksha Japa Mala"
            fill sizes="100vw"
            className="object-cover object-right sm:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6EE]/95 via-[#FAF6EE]/80 to-transparent sm:hidden" />
        </ParallaxImage>

        <div className="relative z-10 page-container px-6 sm:px-10 lg:px-12 w-full">
          <div className="max-w-2xl space-y-5 text-left">
            <p className={`font-sans text-xs sm:text-sm font-bold text-[#E86F1D] ${hi ? "tracking-normal" : "tracking-wider uppercase"}`}>
              {hi
                ? "मेरा जीवन दर्शन — भक्ति केवल भावना नहीं, जीवन का सर्वोच्च कर्तव्य है"
                : "My Life Philosophy — Devotion Is Life’s Highest Duty"}
            </p>

            <ParagraphReveal yOffset={20}>
              <div className="font-editorial text-base sm:text-lg md:text-xl font-semibold leading-relaxed text-[#1F1712] space-y-2">
                <p>
                  {hi
                    ? "यदि मंदिर में दीपक जलता है, तो किसी जरूरतमंद के जीवन में भी आशा का दीपक जलना चाहिए।"
                    : "If a lamp burns in a temple, a lamp of hope must also be lit in a needy person’s life."}
                </p>
                <p>
                  {hi
                    ? "यदि हाथ प्रभु की पूजा के लिए जुड़ते हैं, तो वही हाथ किसी पीड़ित को उठाने के लिए भी आगे बढ़ने चाहिए।"
                    : "If hands fold in worship, those same hands must extend to lift someone in pain."}
                </p>
                <p>
                  {hi
                    ? "यदि मुख से भगवान का नाम निकलता है, तो वाणी से किसी का हृदय नहीं दुखना चाहिए।"
                    : "If our lips speak God’s Name, our words must never wound another’s heart."}
                </p>
                <p>
                  {hi
                    ? "यदि हम भगवान की आराधना करते हैं, तो उनकी बनाई प्रत्येक जीवात्मा के प्रति सम्मान और करुणा भी रखनी चाहिए।"
                    : "If we worship the Creator, we must honour every living being He has created."}
                </p>
              </div>
            </ParagraphReveal>

            <p className="text-xs sm:text-sm text-[#3E3129] font-semibold leading-relaxed">
              {hi
                ? "भक्ति से हृदय पवित्र हो, ज्ञान से बुद्धि प्रकाशित हो और कर्म से संसार का कल्याण हो—यही मेरे जीवन का दर्शन है।"
                : "May devotion purify the heart, wisdom illuminate the intellect, and righteous action bless the world—this is my life’s philosophy."}
            </p>
          </div>
        </div>
      </section>

      {/* 4. MESSAGE FOR EVERY SECTION OF SOCIETY (18 GROUPS) + KALKI & LEGACY DEFINITION */}
      <SectionReveal className="py-16 sm:py-20 lg:py-24 bg-[#FBF6EE] border-b border-[#E7D8C8]">
        <div className="page-container space-y-12">
          <div className="text-center space-y-2.5 max-w-3xl mx-auto">
            <TextReveal as="h2" className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#E86F1D]">
              {hi
                ? "प्रत्येक व्यक्ति के लिए मेरा संदेश — आपका कर्तव्य ही आपकी सबसे बड़ी पूजा है"
                : "My Message to Everyone — Your Duty Is Your Highest Worship"}
            </TextReveal>
            <HeadingDivider className="my-1.5" />
            <p className="text-xs sm:text-sm text-[#3E3129]/85 leading-relaxed">
              {hi
                ? "कोई भी व्यक्ति छोटा नहीं है। कोई भी कर्तव्य छोटा नहीं है। कोई भी सच्ची सेवा व्यर्थ नहीं जाती।"
                : "No person is small. No duty is small. No sincere service ever goes in vain."}
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {AUDIENCE_MESSAGES.map((item, idx) => {
              const cardLinks = [
                "/councils?cat=saints",
                "/service-cells/sanatan-culture",
                "/councils?cat=scientists",
                "/service-cells/health-medical-assistance",
                "/service-cells/armed-forces-honour",
                "/councils?cat=police",
                "/councils?cat=judiciary",
                "/councils?cat=representatives",
                "/councils?cat=ias",
                "/service-cells/education-excellence",
                "/service-cells/farmer-rural-welfare",
                "/service-cells/csr-industry-partnership",
              ];
              const targetHref = cardLinks[idx] || "/councils";
              return (
                <StaggerItem key={idx}>
                  <Link
                    href={targetHref}
                    className="h-full bg-white hover:bg-[#FFFDF9] p-5 sm:p-6 rounded-2xl border border-[#E7D8C8] hover:border-[#E86F1D] shadow-xs hover:shadow-warm-md transition-all duration-200 flex flex-col justify-between gap-3 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#FBF2E7] border border-[#E7D8C8] text-xs font-extrabold text-[#E86F1D]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[14px] sm:text-[15px] font-bold text-[#E86F1D] text-right leading-snug">
                          {hi ? item.subtitleHi : item.subtitleEn}
                        </span>
                      </div>
                      <h3 className="font-editorial text-base sm:text-lg font-bold text-[#1F1712] group-hover:text-[#E86F1D] transition-colors leading-snug pt-0.5">
                        {hi ? item.titleHi : item.titleEn}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#3E3129]/85 leading-relaxed">
                        {hi ? item.bodyHi : item.bodyEn}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#14532D] group-hover:text-[#E86F1D] pt-2 border-t border-[#E7D8C8]/60">
                      {hi ? "प्रकोष्ठ एवं परिषद देखें →" : "Explore Council & Profiles →"}
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Kalki Vision + Definition of Success */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <ParagraphReveal className="bg-[#FFFDF9] rounded-3xl border border-[#E7D8C8] p-6 sm:p-8 space-y-3 text-sm sm:text-base text-[#3E3129] leading-relaxed shadow-xs">
              <h3 className="font-editorial text-xl font-bold text-[#E86F1D]">
                {hi
                  ? "मेरी सबसे बड़ी आध्यात्मिक परिकल्पना — पीढ़ियों तक जीवित रहने वाला संकल्प"
                  : "My Highest Spiritual Vision — A Resolve Alive Across Generations"}
              </h3>
              <p>
                {hi ? (
                  <>
                    सनातन परंपरा में भगवान विष्णु के कल्कि अवतार का वर्णन धर्म की पुनर्स्थापना के रूप में किया गया है। मेरी प्रार्थना है कि जब भी धर्म की पुनर्स्थापना का वह दिव्य समय आए, तब नमो भगवते वासुदेवाय ट्रस्ट सत्य, प्रेम, करुणा और मानव कल्याण के साथ एक सुव्यवस्थित आध्यात्मिक-सामाजिक परिवार के रूप में खड़ा हो—जिसकी प्रत्येक पीढ़ी के हृदय में मंत्र हो <strong className="font-bold text-[#E86F1D]">“ॐ नमो भगवते वासुदेवाय”</strong> और कर्म में भावना हो <strong>“मानव सेवा ही माधव सेवा”</strong>।
                  </>
                ) : (
                  <>
                    In Sanatan tradition, Lord Vishnu’s Kalki Avatar signifies the restoration of Dharma. My prayer is that whenever that divine hour arrives, NBVT stands firm in truth, love, and service—with every generation carrying <strong className="font-bold text-[#E86F1D]">“<span className="notranslate">ॐ</span> Namo Bhagwate Vasudevaya”</strong> in their hearts and <strong>“Service to Humanity is Service to Madhav”</strong> in their deeds.
                  </>
                )}
              </p>
            </ParagraphReveal>

            <ParagraphReveal className="bg-[#FFFDF9] rounded-3xl border border-[#E7D8C8] p-6 sm:p-8 space-y-3 text-sm sm:text-base text-[#3E3129] leading-relaxed shadow-xs">
              <h3 className="font-editorial text-xl font-bold text-[#E86F1D]">
                {hi
                  ? "मेरी सफलता की परिभाषा — मेरे बाद भी सेवा की ज्योति जलती रहे"
                  : "My Definition of Success — May the Lamp of Service Burn After Me"}
              </h3>
              <p>
                {hi
                  ? "मेरी सफलता पद, प्रतिष्ठा या आकार से नहीं—तब होगी जब किसी गरीब बच्चे को शिक्षा मिले, किसी महिला को आत्मनिर्भरता मिले, किसी किसान का परिवार सशक्त हो, किसी बीमार को इलाज मिले, किसी सैनिक के परिवार को सम्मान मिले और मेरे बाद आने वाली पीढ़ियाँ भी इस संकल्प को निभाती रहें। मेरा नाम याद रहे या न रहे, मेरे जीवन का उद्देश्य जीवित रहे।"
                  : "Success for me is not position or size—it is when a poor child gets education, a woman stands on her own feet, a farmer’s family thrives, a patient receives care, a soldier’s family is honoured, and future generations carry this resolve forward. Whether my name is remembered or not, may my life’s purpose live on."}
              </p>
            </ParagraphReveal>
          </div>
        </div>
      </SectionReveal>

      {/* 5. GREATEST LEGACY & UNTIL THE LAST BREATH */}
      <section className="relative overflow-hidden py-16 sm:py-24 md:py-28 border-y border-[#E7D8C8] flex items-center justify-center">
        <ParallaxImage offset={30} className="absolute inset-0 z-0">
          <Image
            src="/images/founder-karma-bg.jpg"
            alt="Bhagavad Gita Wisdom and Vedic Courtyard"
            fill sizes="100vw"
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/20 backdrop-brightness-95" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/25" />
        </ParallaxImage>

        <div className="relative z-10 page-container max-w-4xl px-4 sm:px-6 w-full">
          <div className="bg-white/85 sm:bg-[#FFFDF9]/85 backdrop-blur-md rounded-2xl sm:rounded-3xl border border-white/80 sm:border-[#E86F1D]/35 shadow-[0_20px_50px_rgba(0,0,0,0.22)] p-6 sm:p-10 md:p-12 text-center space-y-5">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#E86F1D]">
              {hi
                ? "मेरी सबसे बड़ी विरासत — मेरे जाने के बाद भी मानवता के लिए जीवित एक संकल्प"
                : "My Greatest Legacy — A Resolve That Lives On for Humanity"}
            </h2>

            <ParagraphReveal yOffset={15}>
              <p className="font-sans text-sm sm:text-base text-[#1F1712] font-medium leading-relaxed">
                {hi
                  ? "“इतिहास में लोग अपने लिए स्मारक बनवाते हैं, मैं ऐसा संगठन बनाना चाहती हूँ जो मेरे बाद भी मानवता के लिए कर्म करता रहे।”"
                  : "“In history, people build monuments for themselves; I wish to build an organization that continues working for humanity long after I am gone.”"}
              </p>
            </ParagraphReveal>

            {/* Sacred Mantra Divider */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 my-2 select-none">
              <span className="h-px w-10 sm:w-24 bg-[#E86F1D]/40" />
              <span className="font-hindi text-lg sm:text-2xl text-[#E86F1D] font-bold leading-none whitespace-nowrap notranslate">
                ॐ नमो भगवते वासुदेवाय
              </span>
              <span className="h-px w-10 sm:w-24 bg-[#E86F1D]/40" />
            </div>

            <ParagraphReveal yOffset={15}>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#3D2C24] font-medium leading-relaxed max-w-3xl mx-auto">
                {hi
                  ? "मैं रहूँ या न रहूँ, मेरा शरीर रहे या न रहे, लेकिन श्रीकृष्ण के नाम पर शुरू हुई सेवा की यह परंपरा जीवित रहे। जब तक साँस, तब तक सेवा।"
                  : "Whether I remain or not, may this tradition of service begun in Shri Krishna’s Name endure forever. Until my last breath, service shall continue."}
              </p>
            </ParagraphReveal>
          </div>
        </div>
      </section>

      {/* 6. OPEN INVITATION, FINAL PRAYER, LIFE MANTRA & MEMBERSHIP CTAs */}
      <SectionReveal className="py-16 sm:py-24 bg-[#FAF3EA] border-t border-[#E7D8C8]">
        <div className="page-container max-w-5xl space-y-10">
          {/* Open Invitation Box */}
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#E86F1D]">
              {hi
                ? "सम्पूर्ण विश्व के सेवाभावी नागरिकों के नाम खुला आमंत्रण"
                : "An Open Invitation to Every Compassionate Soul Worldwide"}
            </h2>
            <HeadingDivider className="my-1" />
            <p className="text-sm sm:text-base text-[#3E3129] leading-relaxed">
              {hi
                ? "आपके पास धन है तो संसाधनों से सहयोग कीजिए। ज्ञान है तो मार्गदर्शन दीजिए। समय है तो सेवा कीजिए। अनुभव है तो आने वाली पीढ़ियों को सिखाइए। और यदि आपके पास केवल एक सच्चा हृदय है, तो वही इस यात्रा की सबसे सुंदर शुरुआत है।"
                : "If you have resources, support the mission; if you have knowledge, guide; if you have time, serve; if you have experience, mentor; and if you have only a sincere heart, that itself is the most beautiful beginning."}
            </p>
          </div>

          {/* Prayer + Collective Mantra */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Final Prayer */}
            <div className="rounded-3xl bg-white border border-[#E7D8C8] p-6 sm:p-8 shadow-warm-sm space-y-3 text-left">
              <h3 className="font-editorial text-xl font-bold text-[#E86F1D]">
                {hi ? "प्रभु श्रीकृष्ण के चरणों में मेरी अंतिम प्रार्थना" : "My Final Prayer at the Feet of Lord Shri Krishna"}
              </h3>
              <div className="text-xs sm:text-sm text-[#3E3129] space-y-2.5 leading-relaxed">
                <p>
                  {hi
                    ? "हे मेरे आराध्य प्रभु श्रीकृष्ण! आप ही मेरे जीवन के आधार, मेरी चेतना, मेरी शक्ति और मार्गदर्शक हैं। मुझे अपने लिए कोई पद, प्रतिष्ठा या वैभव नहीं चाहिए—केवल इतना सामर्थ्य देना कि मेरा जीवन आपकी सृष्टि की सेवा में सार्थक हो सके।"
                    : "O my beloved Lord Shri Krishna! You are my foundation, consciousness, strength, and guide. I ask for no position or worldly splendour—only the grace that my life may serve Your creation."}
                </p>
                <p>
                  {hi
                    ? "मेरे भीतर कभी अहंकार या घृणा न आए, मेरी वाणी से किसी का हृदय न दुखे और मेरे हाथों से किसी का अहित न हो। जब तक मेरी साँसें चलें, हृदय में आपका नाम रहे—और जब साँसें थम जाएँ, तब भी यह सेवा संकल्प आने वाली पीढ़ियों के कर्मों में जीवित रहे। हे वासुदेव! मुझे सदैव अपना माध्यम बनाए रखना।"
                    : "Keep me free from ego and hatred; let my words never hurt and my hands never harm. As long as I breathe, let Your Name dwell in my heart—and even after my breath ceases, may this resolve live on in future generations. O Vasudeva, keep me always as Your instrument."}
                </p>
              </div>
              <p className="font-hindi text-sm font-bold text-[#E86F1D] pt-1 space-x-2">
                <span><span className="notranslate">ॐ</span> {hi ? "नमो भगवते वासुदेवाय।" : "Namo Bhagwate Vasudevaya."}</span>
              </p>
            </div>

            {/* Collective Mantra */}
            <div className="rounded-3xl bg-white border border-[#E7D8C8] p-6 sm:p-8 shadow-warm-sm flex flex-col justify-center text-center space-y-4">
              <h3 className={`font-editorial text-xl sm:text-2xl font-bold text-[#E86F1D] ${hi ? "tracking-normal" : "tracking-tight"}`}>
                {hi ? "हमारा सामूहिक जीवन मंत्र" : "Our Collective Life Mantra"}
              </h3>
              <p className="font-editorial text-lg sm:text-xl font-bold text-[#14532D] leading-snug">
                {hi ? (
                  <>
                    एक मंत्र<span className="hidden sm:inline"> — </span>
                    <br className="sm:hidden" />
                    एक चेतना<span className="hidden sm:inline"> — </span>
                    <br className="sm:hidden" />
                    एक मानवता
                  </>
                ) : (
                  <>
                    One Mantra<span className="hidden sm:inline"> — </span>
                    <br className="sm:hidden" />
                    One Consciousness<span className="hidden sm:inline"> — </span>
                    <br className="sm:hidden" />
                    One Humanity
                  </>
                )}
              </p>
              <p className="font-hindi text-sm sm:text-base font-bold text-[#E86F1D]">
                {hi
                  ? "हर घर संस्कार। हर घर गीता। हर घर सेवा।"
                  : "Sanskar in Every Home. Gita in Every Home. Seva in Every Home."}
              </p>
              <p className={`text-xs sm:text-sm font-semibold text-[#2B201A]/85 leading-relaxed ${hi ? "tracking-normal" : "tracking-wide"}`}>
                {hi
                  ? "भक्ति से चेतना • ज्ञान से विवेक • संस्कार से श्रेष्ठ समाज • सेवा से मानव उत्थान • मानवता से विश्व शांति"
                  : "Awakening through Devotion • Wisdom through Knowledge • Noble Society through Values • Upliftment through Service • World Peace through Humanity"}
              </p>
            </div>
          </div>

          {/* Signature & Direct Action CTAs */}
          <div className="text-center space-y-5 pt-2">
            <p className="text-xs sm:text-sm font-bold text-[#2B201A]/80">
              {hi
                ? "पूजनीय साध्वी विजेशानंद सरस्वती जी • संस्थापक एवं राष्ट्रीय अध्यक्ष • Namo Bhagwate Vasudevaya Trust (NBVT)"
                : "Pujaniya Sadhvi Vijeshanand Saraswati Ji • Founder & National President • Namo Bhagwate Vasudevaya Trust (NBVT)"}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <Link
                href="/membership#join-service-cell"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" />
                <span>
                  {hi ? "मैं इस संकल्प का हिस्सा बनना चाहता/चाहती हूँ" : "Join This Resolve (Membership)"}
                </span>
              </Link>
              <Link
                href="/service-cells"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-neutral-50 text-[#2B201A] font-bold text-xs sm:text-sm uppercase tracking-wider border border-[#E7D8C8] shadow-sm active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-[#E86F1D]" />
                <span>{hi ? "राष्ट्रीय सेवा प्रकोष्ठ देखें" : "Explore Service Cells"}</span>
              </Link>
              <button
                onClick={() => openDonateModal("Founder's Vision Seva")}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>{hi ? "सेवा मिशन में सहयोग करें" : "Support Mission"}</span>
              </button>
            </div>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}
