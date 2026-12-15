"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useApp } from "@/context/AppContext";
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

  const spiritualCommitments = [
    {
      title: "Mantra Sadhana & Krishna Bhakti",
      titleHi: "मंत्र साधना एवं कृष्ण भक्ति",
      desc: "Spreading the sacred 'ॐ Namo Bhagwate Vasudevaya' Mahamantra worldwide and encouraging collective mantra meditation.",
      descHi: "ॐ नमो भगवते वासुदेवाय महामंत्र का विश्वव्यापी प्रचार-प्रसार एवं सामूहिक मंत्र साधना को प्रोत्साहन।",
    },
    {
      title: "Spreading the Shrimad Bhagavad Gita",
      titleHi: "श्रीमद्भगवद्गीता का प्रचार",
      desc: "Sharing the divine wisdom of Karma Yoga, Bhakti Yoga, and timeless life values from the Gita with every household.",
      descHi: "गीता के दिव्य ज्ञान, कर्मयोग, भक्तियोग और जीवन मूल्यों को जन-जन तक पहुँचाना।",
    },
    {
      title: "Sanatan Culture & Sanskar",
      titleHi: "सनातन संस्कृति एवं संस्कार",
      desc: "Preserving and nurturing Indian spiritual traditions, Vedic wisdom, and strong family values.",
      descHi: "भारतीय आध्यात्मिक परंपराओं, वैदिक ज्ञान, संस्कृति और पारिवारिक संस्कारों का संरक्षण एवं संवर्धन।",
    },
    {
      title: "Yoga, Meditation & Spiritual Awakening",
      titleHi: "योग, ध्यान एवं आध्यात्मिक जागरण",
      desc: "Promoting yoga, meditation, and sadhana to empower individuals physically, mentally, and spiritually.",
      descHi: "व्यक्ति को शारीरिक, मानसिक और आध्यात्मिक रूप से सशक्त बनाने के लिए योग, ध्यान एवं साधना का प्रसार।",
    },
    {
      title: "Women’s Empowerment",
      titleHi: "महिला सशक्तिकरण",
      desc: "Encouraging self-confidence, dignity, spiritual awareness, leadership, and active social participation among women.",
      descHi: "महिलाओं में आत्मविश्वास, आत्मसम्मान, आध्यात्मिक चेतना, नेतृत्व क्षमता और सामाजिक सहभागिता को प्रोत्साहित करना।",
    },
    {
      title: "Youth Awakening & Character Building",
      titleHi: "युवा जागरण एवं चरित्र निर्माण",
      desc: "Connecting youth with moral values, discipline, patriotism, ethics, and a positive outlook on life.",
      descHi: "युवाओं को संस्कार, अनुशासन, राष्ट्रप्रेम, नैतिकता और सकारात्मक जीवन दृष्टि से जोड़ना।",
    },
    {
      title: "Education & Humanitarian Service",
      titleHi: "शिक्षा एवं मानव सेवा",
      desc: "Promoting education, assistance for the underprivileged, social upliftment, and human compassion.",
      descHi: "शिक्षा, जरूरतमंदों की सहायता, सामाजिक उत्थान और मानवीय संवेदनाओं को प्रोत्साहित करना।",
    },
    {
      title: "Harmony in Family & Society",
      titleHi: "परिवार एवं समाज में सद्भाव",
      desc: "Cultivating love, respect, values, unity, and a spiritual environment within families and communities.",
      descHi: "परिवारों में प्रेम, सम्मान, संस्कार, एकता और आध्यात्मिक वातावरण का निर्माण करना।",
    },
    {
      title: "Global Spiritual Unity",
      titleHi: "वैश्विक आध्यात्मिक एकता",
      desc: "Uniting people across nations through devotion, love, humanity, and timeless Sanatan spiritual values.",
      descHi: "विश्व के विभिन्न देशों के लोगों को भक्ति, प्रेम, मानवता और सनातन आध्यात्मिक मूल्यों के सूत्र में जोड़ना।",
    },
  ];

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
                alt="Pujya Sadhvi Vijeshanand Saraswati Ji - Founder"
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
              alt="Pujya Sadhvi Vijeshanand Saraswati Ji - Founder"
              fill
              priority
              sizes="100vw"
              className="w-full h-full object-cover object-top block select-none pointer-events-none"
            />
          </ParallaxImage>

          <div className="absolute bottom-0 inset-x-0 z-20 w-full px-4 pt-16 pb-6 bg-gradient-to-t from-black/95 via-black/70 to-transparent flex flex-col items-center gap-2 text-center pointer-events-auto">
            <p className={`text-[11px] font-bold text-[#FBBF24] ${hi ? "tracking-normal" : "uppercase tracking-widest"}`}>
              {hi ? "संस्थापक एवं राष्ट्रीय अध्यक्षा" : "Founder & National President"}
            </p>
            <TextReveal as="h2" className="font-editorial text-sm sm:text-base font-extrabold text-white tracking-wide leading-tight drop-shadow-md">
              {hi ? "पूज्य साध्वी विजेशानंद सरस्वती जी" : "Pujya Sadhvi Vijeshanand Saraswati Ji"}
            </TextReveal>
            <div className="flex items-center justify-center gap-2.5 w-full max-w-xs pt-1">
              <a
                href="#founder-story"
                className="flex-1 py-2 px-3 rounded-lg bg-[#E86F1D] text-white font-bold text-xs uppercase tracking-wider text-center shadow-md active:scale-95 transition-transform"
              >
                {hi ? "जीवन यात्रा" : "Biography"}
              </a>
              <button
                onClick={() => openDonateModal()}
                className="flex-1 py-2 px-3 rounded-lg bg-white text-[#2B201A] font-bold text-xs uppercase tracking-wider text-center shadow-md flex items-center justify-center gap-1 cursor-pointer active:scale-95 transition-transform"
              >
                <Heart className="w-3 h-3 text-[#E86F1D] fill-current" />
                <span>{hi ? "सहयोग करें" : "Support"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Hero Content */}
        <div className="hidden md:block relative z-10 page-container py-8 sm:py-12 md:py-24 w-full">
          <div className="max-w-xl lg:max-w-2xl xl:max-w-3xl space-y-4 sm:space-y-5">
            <TextReveal
              as="h1"
              className={`font-editorial text-3xl xs:text-4xl sm:text-5xl lg:text-[42px] xl:text-[50px] font-bold text-[#1F1712] tracking-tight ${
                hi ? "leading-[1.38]" : "leading-[1.15]"
              }`}
            >
              {hi ? (
                <>
                  <span className="sm:whitespace-nowrap">संस्थापक एवं राष्ट्रीय अध्यक्षा</span> <br />
                  <span className="text-[#E86F1D]">
                    पूज्य साध्वी <br />
                    विजेशानंद सरस्वती जी
                  </span>
                </>
              ) : (
                <>
                  <span className="sm:whitespace-nowrap">Founder &amp; National President</span> <br />
                  <span className="text-[#E86F1D]">
                    Pujya Sadhvi <br />
                    Vijeshanand Saraswati Ji
                  </span>
                </>
              )}
            </TextReveal>

            <ParagraphReveal className="text-sm sm:text-base md:text-lg text-[#3E3129] leading-relaxed font-sans font-medium">
              {hi
                ? "भक्ति, प्रेम, मानवता, सनातन संस्कृति और विश्व कल्याण के लिए समर्पित एक आध्यात्मिक जीवन।"
                : "A spiritual life dedicated to devotion, love, humanity, Sanatan culture, and global welfare."}
            </ParagraphReveal>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 sm:pt-4">
              <a
                href="#founder-story"
                className="inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                <span>{hi ? "मेरी साधना व जीवन यात्रा" : "Read Life Journey & Mission"}</span>
              </a>
              <button
                type="button"
                onClick={() => openDonateModal("Founder's Vision Seva")}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl bg-white/80 hover:bg-white text-[#2B201A] font-bold text-xs sm:text-sm uppercase tracking-wider border border-[#E7D8C8] shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <span>{hi ? "सेवा मिशन में सहयोग करें" : "Support Her Mission"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SADHVI JI, SPIRITUAL JOURNEY & GLOBAL MISSION */}
      <SectionReveal className="py-16 sm:py-20 lg:py-24 bg-[#FBF6EE]" id="founder-story">
        <div className="page-container max-w-5xl lg:max-w-6xl space-y-10">
          <div className="text-center space-y-2">
            <TextReveal as="h2" className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#E86F1D]">
              {hi
                ? "साध्वी जी का परिचय — मेरी साधना, मेरा संकल्प, मेरा जीवन"
                : "About Sadhvi Ji — My Devotion, My Resolve, My Life"}
            </TextReveal>
            <HeadingDivider className="my-1.5" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Card 1: About & Childhood Sadhana */}
            <ParagraphReveal className="bg-white rounded-3xl border border-[#E7D8C8] p-6 sm:p-8 shadow-sm space-y-4 text-sm sm:text-base text-[#3E3129] leading-relaxed">
              <p>
                {hi ? (
                  <>
                    <strong>पूज्य साध्वी विजेशानंद सरस्वती जी</strong> एक प्रतिष्ठित आध्यात्मिक मार्गदर्शिका, समाजसेविका, श्रीमद्भगवद्गीता की प्रेरणादायी प्रचारक एवं सनातन संस्कृति की संवाहिका हैं। उनका संपूर्ण जीवन भगवान श्रीकृष्ण की अनन्य भक्ति, मानवता की सेवा, आध्यात्मिक चेतना के जागरण और विश्व कल्याण के संकल्प को समर्पित है।
                  </>
                ) : (
                  <>
                    <strong>Pujya Sadhvi Vijeshanand Saraswati Ji</strong> is a revered spiritual guide, humanitarian, inspiring exponent of the Shrimad Bhagavad Gita, and bearer of Sanatan culture. Her entire life is dedicated to unwavering devotion to Lord Shri Krishna, service to humanity, awakening spiritual consciousness, and global welfare.
                  </>
                )}
              </p>

              <h3 className="font-editorial text-xl font-bold text-[#E86F1D] pt-2">
                {hi ? "आध्यात्मिक यात्रा — बाल्यकाल से प्रभु चरणों तक" : "Spiritual Journey — From Childhood to the Divine"}
              </h3>

              <p>
                {hi ? (
                  <>
                    उनकी आध्यात्मिक यात्रा अत्यंत बाल्यकाल से प्रारंभ हुई। जब वे पाँचवीं कक्षा में थीं, तभी उन्हें पवित्र महामंत्र <strong className="font-bold text-[#E86F1D]">“ॐ नमो भगवते वासुदेवाय”</strong> के निरंतर जप की प्रेरणा प्राप्त हुई। समय के साथ यह साधना उनके जीवन का अभिन्न अंग बन गई—यह मंत्र केवल जप का माध्यम नहीं, बल्कि जीवन की चेतना, प्रत्येक कर्म की प्रेरणा और प्रत्येक श्वास का आध्यात्मिक आधार है।
                  </>
                ) : (
                  <>
                    Her spiritual journey began in early childhood. While in the fifth grade, she received the sacred inspiration to chant the Mahamantra <strong className="font-bold text-[#E86F1D]">“<span className="notranslate">ॐ</span> Namo Bhagwate Vasudevaya”</strong> continuously. Over time, this sadhana became inseparable from her life—not merely a chant, but the consciousness behind every action and every breath.
                  </>
                )}
              </p>

              <p>
                {hi ? (
                  <>
                    वे अपने जीवन की प्रत्येक उपलब्धि को भगवान श्रीकृष्ण की कृपा मानती हैं। उनके अनुसार मनुष्य स्वयं किसी महान कार्य का स्वामी नहीं, बल्कि परमात्मा की इच्छा और कृपा से संचालित एक निमित्त मात्र है।
                  </>
                ) : (
                  <>
                    She attributes every achievement in her life solely to the grace of Lord Shri Krishna—considering herself not the doer of any great work, but a humble instrument guided by the Divine will.
                  </>
                )}
              </p>
            </ParagraphReveal>

            {/* Card 2: Life Philosophy & 2019 Trust Global Vision */}
            <ParagraphReveal className="bg-white rounded-3xl border border-[#E7D8C8] p-6 sm:p-8 shadow-sm space-y-4 text-sm sm:text-base text-[#3E3129] leading-relaxed">
              <h3 className="font-editorial text-xl font-bold text-[#E86F1D]">
                {hi ? "मेरा जीवन दर्शन — हर श्वास में श्रीकृष्ण" : "My Life Philosophy — Shri Krishna in Every Breath"}
              </h3>
              <p>
                {hi ? (
                  <>
                    मेरे जीवन का अब एक ही उद्देश्य है—भगवान श्रीकृष्ण के दिव्य महामंत्र <strong className="font-bold text-[#E86F1D]">“ॐ नमो भगवते वासुदेवाय”</strong> को जन-जन के हृदय तक पहुँचाना। मैं चाहती हूँ कि यह मंत्र केवल मंदिरों तक सीमित न रहे, बल्कि प्रत्येक घर, प्रत्येक परिवार और प्रत्येक जीवन का हिस्सा बने। मनुष्य चाहे किसी भी देश, भाषा या संस्कृति से हो, उसके जीवन में प्रेम, करुणा, शांति और सद्भाव का प्रकाश पहुँचे।
                  </>
                ) : (
                  <>
                    My life now holds one singular purpose—to carry the divine Mahamantra <strong className="font-bold text-[#E86F1D]">“<span className="notranslate">ॐ</span> Namo Bhagwate Vasudevaya”</strong> into every human heart. I wish for this mantra not to remain confined to temples, but to become part of every home, every family, and every life—bringing love, compassion, peace, and harmony across every nation and culture.
                  </>
                )}
              </p>

              <h3 className="font-editorial text-xl font-bold text-[#14532D] pt-2">
                {hi ? "नमो भगवते वासुदेवाय ट्रस्ट — विश्व कल्याण का अभियान" : "Namo Bhagwate Vasudevaya Trust — A Global Mission"}
              </h3>
              <p>
                {hi ? (
                  <>
                    इसी पवित्र उद्देश्य को समाज के व्यापक कल्याण से जोड़ते हुए <strong>वर्ष 2019 में नमो भगवते वासुदेवाय ट्रस्ट</strong> की स्थापना की गई। मैं इस ट्रस्ट को भारत तक सीमित नहीं रखना चाहती—मेरी अभिलाषा है कि विश्व के प्रत्येक देश, समाज और परिवार तक प्रेम, भक्ति, संस्कार, सेवा और श्रीकृष्ण चेतना का संदेश पहुँचे।
                  </>
                ) : (
                  <>
                    Connecting this sacred purpose to broader social welfare, the <strong>Namo Bhagwate Vasudevaya Trust was founded in 2019</strong>. My aspiration is not to limit this Trust to India alone, but to carry its message of love, devotion, values, service, and Krishna consciousness to every country, community, and family around the world.
                  </>
                )}
              </p>
            </ParagraphReveal>
          </div>
        </div>
      </SectionReveal>

      {/* 3. HER PHILOSOPHY BANNER */}
      <section className="relative overflow-hidden py-16 sm:py-24 md:py-28 border-y border-[#E7D8C8] flex items-center">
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
          <div className="max-w-xl lg:max-w-2xl space-y-3.5 text-left">
            <p className={`font-sans text-xs sm:text-sm font-semibold text-[#5A4638] ${hi ? "tracking-normal" : "tracking-wider uppercase"}`}>
              {hi
                ? "मेरा विश्वास — सेवा ही सच्ची साधना है"
                : "My Belief — Service is True Sadhana"}
            </p>

            <ParagraphReveal yOffset={20}>
              <blockquote className="font-editorial text-lg sm:text-xl md:text-2xl lg:text-[26px] font-semibold leading-relaxed text-[#1F1712]">
                {hi
                  ? "“सच्ची आध्यात्मिकता वह है, जिसमें मनुष्य दूसरे मनुष्य के दुःख को अपना समझे, जरूरतमंद की सहायता करे, प्रकृति का सम्मान करे और प्रत्येक जीव में परमात्मा का दर्शन करे। भगवान श्रीकृष्ण की सच्ची भक्ति का स्वरूप निष्काम सेवा है।”"
                  : "“True spirituality is feeling another’s sorrow as our own, helping those in need, respecting nature, and seeing the Divine in every living being. The truest expression of devotion to Lord Shri Krishna is selfless service (Nishkama Seva).”"}
              </blockquote>
            </ParagraphReveal>
          </div>
        </div>
      </section>

      {/* 4. 9 KEY SERVICE & SPIRITUAL COMMITMENTS + GLOBAL RESOLVE */}
      <SectionReveal className="py-16 sm:py-20 lg:py-24 bg-[#FBF6EE] border-b border-[#E7D8C8]">
        <div className="page-container space-y-12">
          <div className="text-center space-y-2.5 max-w-3xl mx-auto">
            <p className={`text-xs font-bold text-[#E86F1D] ${hi ? "tracking-normal" : "uppercase tracking-[0.2em]"}`}>
              {hi ? "हमारा उद्देश्य एवं वैश्विक अभियान" : "OUR MISSION & GLOBAL RESOLVE"}
            </p>
            <TextReveal as="h2" className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#E86F1D]">
              {hi ? "हमारे प्रमुख सेवा एवं आध्यात्मिक संकल्प" : "Our 9 Key Spiritual & Service Commitments"}
            </TextReveal>
            <HeadingDivider className="my-1.5" />
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {spiritualCommitments.map((item, idx) => (
              <StaggerItem key={idx}>
                <div className="h-full bg-white hover:bg-[#FFFDF9] p-6 rounded-2xl border border-[#E7D8C8] hover:border-[#E86F1D] shadow-xs hover:shadow-warm-md transition-all duration-200 space-y-2.5">
                  <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#FBF2E7] border border-[#E7D8C8] text-xs font-extrabold text-[#E86F1D]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#1F1712] leading-snug">
                    {hi ? item.titleHi : item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3E3129]/85 leading-relaxed">
                    {hi ? item.descHi : item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Global Vision Card */}
          <ParagraphReveal className="bg-[#FFFDF9] rounded-3xl border border-[#E7D8C8] p-6 sm:p-10 md:p-12 space-y-4 text-sm sm:text-base md:text-lg text-[#3E3129] leading-relaxed shadow-xs">
            <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#E86F1D]">
              {hi
                ? "मेरा वैश्विक संकल्प — प्रत्येक हृदय तक पहुँचे श्रीकृष्ण का नाम"
                : "My Global Resolve — Reaching Every Heart with Shri Krishna’s Name"}
            </h3>
            <p>
              {hi
                ? "मेरी अभिलाषा केवल किसी पद, प्रतिष्ठा, प्रसिद्धि या व्यक्तिगत उपलब्धि तक सीमित नहीं है। मेरे जीवन का सबसे बड़ा स्वप्न है कि नमो भगवते वासुदेवाय ट्रस्ट विश्व के प्रत्येक देश में आध्यात्मिक चेतना, मानव सेवा और श्रीकृष्ण भक्ति का एक सशक्त माध्यम बने। आने वाली पीढ़ियाँ केवल भौतिक प्रगति ही नहीं, बल्कि आध्यात्मिक समृद्धि, नैतिक संस्कार और मानवीय मूल्यों से भी परिपूर्ण हों।"
                : "My aspiration is never about position, fame, or personal recognition. My greatest dream is for Namo Bhagwate Vasudevaya Trust to become a living instrument of spiritual awakening, humanitarian service, and Krishna devotion in every nation—so future generations grow not only in material progress, but in spiritual richness, moral values, and human compassion."}
            </p>
          </ParagraphReveal>
        </div>
      </SectionReveal>

      {/* 5. BHAGAVAD GITA & KARMA YOGA COURTYARD */}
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
          <div className="bg-white/80 sm:bg-[#FFFDF9]/80 backdrop-blur-md rounded-2xl sm:rounded-3xl border border-white/80 sm:border-[#E86F1D]/35 shadow-[0_20px_50px_rgba(0,0,0,0.22)] p-6 sm:p-10 md:p-12 text-center space-y-6">
            <ParagraphReveal yOffset={15}>
              <p className="font-sans text-sm sm:text-base md:text-[17px] text-[#1F1712] font-medium leading-relaxed">
                {hi ? (
                  <>
                    साध्वी जी जन-जन को श्रीमद्भगवद्गीता के शाश्वत सिद्धांतों—<span className="text-[#E86F1D] font-bold">कर्मयोग</span> (निष्काम कर्म), <span className="text-[#E86F1D] font-bold">निष्काम सेवा</span> (बिना किसी अपेक्षा के समर्पण), भक्ति, सत्य, करुणा और सार्वभौमिक प्रेम को जीवन में उतारने की प्रेरणा देती हैं।
                  </>
                ) : (
                  <>
                    Sadhvi Ji inspires people to live by the timeless principles of the Bhagavad Gita—<span className="text-[#E86F1D] font-bold">Karma Yoga</span> (selfless action), <span className="text-[#E86F1D] font-bold">Nishkama Seva</span> (service without expectation), devotion, truth, compassion, and universal love.
                  </>
                )}
              </p>
            </ParagraphReveal>

            {/* Sacred Mantra Divider */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 my-2 select-none">
              <span className="h-px w-10 sm:w-24 bg-[#E86F1D]/40" />
              <span className="font-hindi text-lg sm:text-2xl text-[#E86F1D] font-bold leading-none whitespace-nowrap">
                ॐ नमो भगवते वासुदेवाय
              </span>
              <span className="h-px w-10 sm:w-24 bg-[#E86F1D]/40" />
            </div>

            <ParagraphReveal yOffset={15}>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#3D2C24] font-medium leading-relaxed max-w-3xl mx-auto">
                {hi
                  ? "साध्वी जी का जीवन अब स्वयं के लिए नहीं, बल्कि प्रभु के नाम, मानवता के प्रेम और संपूर्ण विश्व के कल्याण के लिए समर्पित है।"
                  : "Sadhvi Ji’s life is no longer for herself—it is wholly dedicated to the Divine Name, love for humanity, and the welfare of the entire world."}
              </p>
            </ParagraphReveal>
          </div>
        </div>
      </section>

      {/* 6. MY LIFELONG PLEDGE & TRUST IDENTITY */}
      <SectionReveal className="py-16 sm:py-24 bg-[#FAF3EA] border-t border-[#E7D8C8]">
        <div className="page-container max-w-4xl text-center space-y-8">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h2
                className={`font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#E86F1D] ${
                  hi ? "tracking-normal leading-[1.35]" : "uppercase tracking-[0.12em]"
                }`}
              >
                {hi ? "मेरा आजीवन प्रण" : "MY LIFELONG PLEDGE"}
              </h2>
              <HeadingDivider className="my-1" />
            </div>

            <ParagraphReveal yOffset={25}>
              <blockquote className="font-editorial text-lg sm:text-xl md:text-2xl text-[#1F1712] font-semibold leading-relaxed px-2 space-y-4">
                <p>
                  {hi
                    ? "“मैं, साध्वी विजेशानंद सरस्वती जी, भगवान श्रीकृष्ण को साक्षी मानकर अपने जीवन का यह संकल्प व्यक्त करती हूँ कि मेरा जीवन, मेरी साधना, मेरी ऊर्जा, मेरे विचार और मेरी शेष प्रत्येक श्वास भगवान श्रीकृष्ण की भक्ति तथा मानवता के कल्याण के लिए समर्पित रहेगी।”"
                    : "“With Lord Shri Krishna as my witness, I, Sadhvi Vijeshanand Saraswati Ji, pledge that my life, my sadhana, my energy, my thoughts, and every remaining breath shall remain dedicated to devotion to Lord Shri Krishna and the welfare of humanity.”"}
                </p>
                <p className="text-sm sm:text-base font-sans font-medium text-[#3E3129]">
                  {hi
                    ? "मुझे किसी व्यक्तिगत उपलब्धि से अधिक प्रसन्नता तब होगी, जब किसी एक मनुष्य के जीवन में भी प्रभु के नाम से शांति आए, किसी परिवार में प्रेम और संस्कार जागें, किसी निराश व्यक्ति को आशा मिले और किसी जरूरतमंद के जीवन में सेवा के माध्यम से मुस्कान लौटे।"
                    : "My greatest joy lies not in personal achievement, but in seeing even one soul find peace through the Divine Name, one family awaken to love and values, one hopeless heart find hope, and one person in need smile again through selfless service."}
                </p>
                <p className="text-sm sm:text-base font-sans font-medium text-[#3E3129]">
                  {hi
                    ? "मैं स्वयं को भगवान श्रीकृष्ण के चरणों में समर्पित एक छोटा-सा निमित्त मानती हूँ। न कोई व्यक्तिगत अहंकार, न किसी सीमा का बंधन—केवल प्रभु का नाम, मानवता का प्रेम और विश्व कल्याण का संकल्प। मेरे जीवन की अंतिम अभिलाषा यही है कि जब तक यह शरीर और श्वास रहे, तब तक मेरे हृदय में एक ही मंत्र गूँजता रहे और संसार के असंख्य हृदयों में भी इसकी दिव्य चेतना जागृत हो—"
                    : "I consider myself a humble instrument surrendered at the lotus feet of Lord Shri Krishna—free of personal ego or boundaries, carrying only His Divine Name, love for humanity, and the resolve for global welfare. My final aspiration is that as long as this body and breath endure, this one mantra resonates in my heart and awakens divine consciousness in countless hearts worldwide—"}
                </p>
              </blockquote>
            </ParagraphReveal>

            <p className="font-hindi text-base sm:text-lg font-bold text-[#E86F1D]">
              {hi ? "॥ ॐ नमो भगवते वासुदेवाय ॥ राधे राधे। जय श्री कृष्ण।" : <><span className="notranslate">ॐ</span> Namo Bhagwate Vasudevaya • Radhe Radhe • Jai Shri Krishna</>}
            </p>
          </div>

          {/* Trust Identity Signature Box */}
          <div className="rounded-3xl bg-white border border-[#E7D8C8] p-6 sm:p-8 shadow-warm-sm space-y-3 max-w-2xl mx-auto">
            <p className="font-editorial text-lg sm:text-xl font-bold text-[#14532D]">
              {hi ? "एक मंत्र — एक चेतना — एक मानवता" : "One Mantra — One Consciousness — One Humanity"}
            </p>
            <p className="font-hindi text-sm sm:text-base font-bold text-[#E86F1D]">
              {hi ? "हर घर संस्कार, हर घर गीता, हर घर सेवा।" : "Sanskar in Every Home, Gita in Every Home, Seva in Every Home."}
            </p>
            <p className={`text-xs sm:text-sm font-semibold text-[#2B201A]/80 ${hi ? "tracking-normal" : "tracking-wide"}`}>
              {hi
                ? "भक्ति से चेतना • संस्कार से निर्माण • सेवा से विश्व कल्याण"
                : "Awakening through Devotion • Building through Values • Global Welfare through Service"}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => openDonateModal("Founder's Vision Seva")}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>{hi ? "साध्वी जी के संकल्प में सहयोग करें" : "Support Her Vision"}</span>
            </button>
            <Link
              href="/membership"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-neutral-50 text-[#2B201A] font-bold text-xs sm:text-sm uppercase tracking-wider border border-[#E7D8C8] shadow-sm active:scale-95 transition-all text-center"
            >
              <span>{hi ? "ट्रस्ट से जुड़ें" : "Join the Mission"}</span>
            </Link>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}
