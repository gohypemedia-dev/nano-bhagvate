"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Users } from "lucide-react";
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

  const societyPillars = [
    {
      title: "For Our Farmers (Annadata)",
      titleHi: "अन्नदाता किसान के प्रति भावना",
      desc: "Farmers are not merely food producers—they are the foundation of life. Dedicated to honouring farmers, natural & organic farming awareness, modern agricultural guidance, and dignified, educated farming families.",
      descHi: "वे किसान को केवल अन्न उत्पादक नहीं, बल्कि जीवन का आधार मानती हैं। किसानों को सम्मान, प्राकृतिक एवं जैविक खेती, आधुनिक कृषि जागरूकता और सम्मानजनक जीवन से जोड़ने का संकल्प है।",
    },
    {
      title: "Honour for Soldiers & Armed Forces",
      titleHi: "देश के सैनिकों और सुरक्षा बलों के प्रति सम्मान",
      desc: "Deep gratitude for soldiers, paramilitary forces, veterans, and their families—mobilizing organized social support, dignity, and welfare for those who guard our borders.",
      descHi: "देश की सीमाओं की रक्षा करने वाले सैनिकों, अर्धसैनिक बलों, पूर्व सैनिकों और उनके परिवारों के सम्मान, सहयोग और कल्याण के लिए समाज को संगठित रूप से आगे लाना।",
    },
    {
      title: "Respect for Police & Administration",
      titleHi: "पुलिस और प्रशासन के प्रति सम्मान",
      desc: "Honouring police personnel and administrative officers who uphold peace and order, while nurturing civic duty, respect for law, and positive citizen cooperation.",
      descHi: "समाज में शांति, सुरक्षा और व्यवस्था बनाए रखने वाले पुलिसकर्मियों व अधिकारियों का सम्मान तथा नागरिकों में कर्तव्यबोध व सकारात्मक सहयोग की भावना विकसित करना।",
    },
    {
      title: "Judiciary & Legal Awareness",
      titleHi: "न्यायपालिका और विधिक समुदाय के प्रति सम्मान",
      desc: "Respecting judges and advocates while bringing legal awareness and proper guidance to ordinary citizens, women, senior citizens, and underserved families.",
      descHi: "न्यायाधीशों व अधिवक्ताओं के प्रति सम्मान के साथ आम नागरिकों, महिलाओं, वरिष्ठ नागरिकों और वंचित वर्गों तक विधिक जागरूकता एवं उचित सहायता पहुँचाना।",
    },
    {
      title: "Gratitude for Doctors & Health Workers",
      titleHi: "डॉक्टरों और स्वास्थ्यकर्मियों के प्रति कृतज्ञता",
      desc: "Honouring doctors and healthcare workers who protect human life day and night, while contributing through health camps, yoga, meditation, and wellness awareness.",
      descHi: "दिन-रात मानव जीवन की रक्षा करने वाले चिकित्सकों व स्वास्थ्यकर्मियों का आदर तथा स्वास्थ्य शिविरों, योग, ध्यान और स्वस्थ जीवनशैली से समाज कल्याण।",
    },
    {
      title: "Compassion for Workers & Labourers",
      titleHi: "श्रमिकों और कामगारों के प्रति संवेदना",
      desc: "Every nation’s progress rests on the sweat of its workers—striving for dignified living, education, skill development, healthcare, and awareness of their rights.",
      descHi: "राष्ट्र की प्रगति के पीछे श्रमिकों का परिश्रम होता है—मजदूरों व कामगारों को सम्मानजनक जीवन, शिक्षा, कौशल विकास, स्वास्थ्य और अधिकारों की जागरूकता दिलाना।",
    },
    {
      title: "Women’s Dignity & Empowerment",
      titleHi: "महिलाओं के सम्मान और सशक्तिकरण के लिए",
      desc: "Building a society where every woman has dignity, safety, education, self-reliance, and leadership—recognizing her talent and participating actively in decisions.",
      descHi: "ऐसा समाज जहाँ प्रत्येक महिला को सम्मान, सुरक्षा, शिक्षा, आत्मनिर्भरता और नेतृत्व के अवसर मिलें तथा वे आर्थिक व सामाजिक रूप से सक्षम बनें।",
    },
    {
      title: "Children, Youth & Gurukul Values",
      titleHi: "बच्चों, युवाओं व गुरुकुल संस्कारों के लिए",
      desc: "Integrating modern science and education with Indian values and the Bhagavad Gita—nurturing sensitivity, discipline, character, and nation-building leadership in youth.",
      descHi: "बच्चों में संवेदना, अनुशासन और नैतिकता तथा युवाओं को राष्ट्र निर्माण, गुरुकुल संस्कार, श्रीमद्भगवद्गीता और आधुनिक शिक्षा के समन्वय से जोड़ना।",
    },
  ];

  const invitations = [
    {
      who: "If you are a Teacher",
      whoHi: "यदि आप शिक्षक हैं",
      action: "share knowledge and values.",
      actionHi: "तो ज्ञान बाँटिए।",
    },
    {
      who: "If you are a Doctor",
      whoHi: "यदि आप डॉक्टर हैं",
      action: "join healthcare service.",
      actionHi: "तो स्वास्थ्य सेवा से जुड़िए।",
    },
    {
      who: "If you are an Advocate",
      whoHi: "यदि आप अधिवक्ता हैं",
      action: "support legal awareness.",
      actionHi: "तो विधिक जागरूकता में सहयोग कीजिए।",
    },
    {
      who: "If you are a Farmer",
      whoHi: "यदि आप किसान हैं",
      action: "lead agricultural & rural upliftment.",
      actionHi: "तो कृषि और ग्रामीण विकास में भूमिका निभाइए।",
    },
    {
      who: "If you are a Youth",
      whoHi: "यदि आप युवा हैं",
      action: "step forward in leadership & nation-building.",
      actionHi: "तो नेतृत्व और राष्ट्र सेवा में आगे आइए।",
    },
    {
      who: "If you are a Woman",
      whoHi: "यदि आप महिला हैं",
      action: "partner in empowerment & social renewal.",
      actionHi: "तो महिला सशक्तिकरण और समाज निर्माण में भागीदार बनिए।",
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
              {hi ? "संस्थापक एवं राष्ट्रीय अध्यक्षा" : "Founder & National President"}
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
              <button
                onClick={() => openDonateModal("Founder's Vision Seva")}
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
          <div className="md:max-w-[54%] lg:max-w-xl xl:max-w-2xl space-y-4 sm:space-y-5">
            <TextReveal
              as="h1"
              className={`font-editorial text-3xl md:text-[32px] lg:text-[40px] xl:text-[48px] font-bold text-[#1F1712] tracking-tight ${hi ? "leading-[1.38]" : "leading-[1.15]"
                }`}
            >
              {hi ? (
                <>
                  <span className="lg:whitespace-nowrap">संस्थापक एवं राष्ट्रीय अध्यक्षा</span> <br />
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
                ? "एक जीवन — एक मंत्र — एक संकल्प — सम्पूर्ण मानवता की सेवा"
                : "One Life — One Mantra — One Resolve — Service to All Humanity"}
            </p>

            <ParagraphReveal className="text-sm sm:text-base md:text-[17px] text-[#3E3129] leading-relaxed font-sans font-medium">
              {hi
                ? "“मेरा जीवन मेरा नहीं, मेरे प्रभु श्रीकृष्ण का है। मेरी प्रत्येक साँस में उनका नाम हो, मेरे प्रत्येक कर्म में उनकी सेवा हो और मेरे जीवन का प्रत्येक क्षण मानवता के कल्याण के लिए समर्पित हो।”"
                : "“My life is not mine—it belongs to my Lord Shri Krishna. May His Name dwell in every breath, His service in every deed, and every moment of my life be dedicated to the welfare of humanity.”"}
            </ParagraphReveal>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 sm:pt-3">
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

      {/* 2. SPIRITUAL JOURNEY & ESTABLISHMENT OF NBVT */}
      <SectionReveal className="py-16 sm:py-20 lg:py-24 bg-[#FBF6EE]" id="founder-story">
        <div className="page-container max-w-5xl lg:max-w-6xl space-y-10">
          <div className="text-center space-y-2">
            <TextReveal as="h2" className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#E86F1D]">
              {hi
                ? "मेरी आध्यात्मिक यात्रा — मेरे जीवन का आधार"
                : "My Spiritual Journey — The Foundation of My Life"}
            </TextReveal>
            <HeadingDivider className="my-1.5" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Card 1: Childhood & Mahamantra */}
            <ParagraphReveal className="bg-white rounded-3xl border border-[#E7D8C8] p-6 sm:p-8 shadow-sm space-y-4 text-sm sm:text-base text-[#3E3129] leading-relaxed">
              <p>
                {hi
                  ? "कुछ जीवन केवल अपने लिए नहीं होते। कुछ जीवन एक ऐसी भावना, विश्वास और संकल्प के साथ आगे बढ़ते हैं, जिनका उद्देश्य स्वयं से आगे बढ़कर असंख्य लोगों के जीवन में प्रकाश फैलाना होता है। पूजनीय साध्वी विजेशानंद सरस्वती जी का जीवन भी इसी प्रेम, भक्ति और समर्पण की यात्रा है।"
                  : "Some lives are not meant for oneself alone—they move forward with a faith and resolve to illuminate countless other lives. Pujaniya Sadhvi Vijeshanand Saraswati Ji’s life is one such journey of love, devotion, and surrender."}
              </p>

              <p>
                {hi ? (
                  <>
                    बचपन से ही उनके मन में ईश्वर के प्रति गहरी श्रद्धा रही। विद्यालय में पाँचवीं कक्षा से ही उनके जीवन में मंत्र साधना और प्रभु स्मरण का भाव विकसित हुआ, जो धीरे-धीरे जीवन की चेतना बन गया। उनके जीवन का केंद्र एक ही महामंत्र बन गया—<strong className="font-bold text-[#E86F1D]">“ॐ नमो भगवते वासुदेवाय”</strong>।
                  </>
                ) : (
                  <>
                    From childhood, she held deep reverence for the Divine. Beginning in fifth grade, mantra meditation and remembrance of God took root—growing into the very consciousness of her life, centered on one sacred Mahamantra: <strong className="font-bold text-[#E86F1D]">“<span className="notranslate">ॐ</span> Namo Bhagwate Vasudevaya”</strong>.
                  </>
                )}
              </p>

              <p>
                {hi
                  ? "उनकी भावना है कि जैसे साँसों का चलना जीवन का स्वाभाविक क्रम है, वैसे ही हर मनुष्य के हृदय में भगवान का स्मरण भी स्वाभाविक हिस्सा बन जाए—कोई मंदिर में हो या कार्यस्थल पर, खेत में हो या कार्यालय में, घर में हो या कठिन परिस्थिति में।"
                  : "She believes that just as breathing is natural to life, remembering God should become natural to every heart—whether in a temple or workplace, field or office, home or adversity."}
              </p>
            </ParagraphReveal>

            {/* Card 2: Establishment of NBVT in 2019 */}
            <ParagraphReveal className="bg-white rounded-3xl border border-[#E7D8C8] p-6 sm:p-8 shadow-sm space-y-4 text-sm sm:text-base text-[#3E3129] leading-relaxed">
              <h3 className="font-editorial text-xl font-bold text-[#E86F1D]">
                {hi
                  ? "नमो भगवते वासुदेवाय ट्रस्ट की स्थापना — एक संकल्प का जन्म"
                  : "Founding of Namo Bhagwate Vasudevaya Trust — Birth of a Resolve"}
              </h3>
              <p>
                {hi ? (
                  <>
                    इसी आध्यात्मिक दृष्टि और व्यापक सामाजिक सेवा भावना को संगठित स्वरूप देने के लिए <strong>वर्ष 2019 में नमो भगवते वासुदेवाय ट्रस्ट (NBVT)</strong> की स्थापना की गई। यह केवल एक संस्था बनाने का प्रयास नहीं, बल्कि आध्यात्मिक चेतना और सामाजिक उत्तरदायित्व को एक साथ धरातल पर उतारने की शुरुआत थी।
                  </>
                ) : (
                  <>
                    To give organized form to this spiritual vision and social commitment, <strong>Namo Bhagwate Vasudevaya Trust (NBVT) was founded in 2019</strong>—not merely as an institution, but to unite spiritual awakening with social responsibility on the ground.
                  </>
                )}
              </p>

              <p>
                {hi
                  ? "उनकी कल्पना एक ऐसे परिवार की है जहाँ भक्ति और सेवा अलग-अलग न हों; जहाँ श्रीमद्भगवद्गीता का ज्ञान व्यवहार में दिखे; जहाँ शिक्षा के साथ संस्कार हों; जहाँ महिलाओं और युवाओं को आगे बढ़ने के अवसर मिलें; जहाँ जरूरतमंद को सहयोग मिले और समाज के प्रत्येक कर्मयोगी को सम्मान प्राप्त हो।"
                  : "She envisions a family where devotion and service are inseparable; where Bhagavad Gita wisdom lives in daily conduct; where education carries values; where women and youth find opportunity; and where every selfless worker in society receives dignity."}
              </p>

              <p>
                {hi
                  ? "उनके लिए यह ट्रस्ट केवल एक नाम नहीं, बल्कि जीवन भर निभाया जाने वाला आध्यात्मिक उत्तरदायित्व है—जहाँ हर जुड़ने वाला व्यक्ति सेवा, सद्भाव और परिवर्तन की भावना लेकर आगे बढ़े।"
                  : "For her, this Trust is a lifelong spiritual responsibility—where every person who joins carries forward the spirit of service, harmony, and meaningful change."}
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
                ? "मेरा जीवन दर्शन — भक्ति केवल भावना नहीं, जीवन जीने का मार्ग है"
                : "My Life Philosophy — Devotion is Not Merely Emotion, It is a Way of Life"}
            </p>

            <ParagraphReveal yOffset={20}>
              <div className="font-editorial text-base sm:text-lg md:text-xl font-semibold leading-relaxed text-[#1F1712] space-y-2.5">
                <p>
                  {hi
                    ? "यदि मंदिर में दीपक जलता है, तो किसी के जीवन में भी आशा का दीपक जलना चाहिए।"
                    : "If a lamp burns in a temple, a lamp of hope must also be lit in someone’s life."}
                </p>
                <p>
                  {hi
                    ? "यदि हाथ प्रभु की पूजा के लिए जुड़ते हैं, तो वही हाथ जरूरतमंद की सहायता के लिए भी आगे बढ़ने चाहिए।"
                    : "If hands fold in prayer to the Divine, those same hands must reach out to help those in need."}
                </p>
                <p>
                  {hi
                    ? "यदि मुख से मंत्र का उच्चारण होता है, तो वाणी से किसी का हृदय दुखना नहीं चाहिए।"
                    : "If our lips chant sacred mantras, our words must never wound another’s heart."}
                </p>
                <p>
                  {hi
                    ? "यदि हम भगवान में विश्वास रखते हैं, तो हमें उनकी बनाई प्रत्येक जीवात्मा का सम्मान करना भी सीखना चाहिए।"
                    : "If we believe in God, we must also honour every living being created by Him."}
                </p>
              </div>
            </ParagraphReveal>

            <p className="text-xs sm:text-sm text-[#3E3129] font-medium leading-relaxed">
              {hi
                ? "वे ऐसा समाज देखना चाहती हैं जहाँ मनुष्य की पहचान जाति, भाषा, क्षेत्र या पद से नहीं, बल्कि उसके चरित्र, कर्म और मानवीय संवेदनाओं से हो।"
                : "She envisions a society where a person is known not by caste, language, region, or status, but by character, action, and human compassion."}
            </p>
          </div>
        </div>
      </section>

      {/* 4. MY HEART FOR EVERY SECTION OF SOCIETY + GLOBAL FAMILY */}
      <SectionReveal className="py-16 sm:py-20 lg:py-24 bg-[#FBF6EE] border-b border-[#E7D8C8]">
        <div className="page-container space-y-12">
          <div className="text-center space-y-2.5 max-w-3xl mx-auto">
            <TextReveal as="h2" className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#E86F1D]">
              {hi ? "समाज के प्रत्येक वर्ग के प्रति मेरी भावना" : "My Heart for Every Section of Society"}
            </TextReveal>
            <HeadingDivider className="my-1.5" />
            <p className="text-xs sm:text-sm text-[#3E3129]/85 leading-relaxed">
              {hi
                ? "प्रत्येक व्यक्ति अपने कर्म, परिश्रम, ज्ञान और जिम्मेदारी से समाज की नींव को मजबूत करता है—इसलिए उनकी सेवा-दृष्टि किसी एक क्षेत्र तक सीमित नहीं है।"
                : "Every individual strengthens society through their work, dedication, and responsibility—therefore her vision of service reaches every walk of life."}
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {societyPillars.map((item, idx) => (
              <StaggerItem key={idx}>
                <div className="h-full bg-white hover:bg-[#FFFDF9] p-5 rounded-2xl border border-[#E7D8C8] hover:border-[#E86F1D] shadow-xs hover:shadow-warm-md transition-all duration-200 space-y-2">
                  <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#FBF2E7] border border-[#E7D8C8] text-xs font-extrabold text-[#E86F1D]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[#1F1712] leading-snug">
                    {hi ? item.titleHi : item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3E3129]/85 leading-relaxed">
                    {hi ? item.descHi : item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Expansion of Seva & Global Family */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ParagraphReveal className="bg-[#FFFDF9] rounded-3xl border border-[#E7D8C8] p-6 sm:p-8 space-y-3 text-sm sm:text-base text-[#3E3129] leading-relaxed shadow-xs">
              <h3 className="font-editorial text-xl font-bold text-[#E86F1D]">
                {hi ? "सेवा का विस्तार — मानवता के प्रत्येक क्षेत्र तक" : "Expanding Service to Every Field of Humanity"}
              </h3>
              <p>
                {hi
                  ? "उनकी दृष्टि में हर व्यक्ति के पास कोई न कोई प्रतिभा है और हर प्रतिभा समाज के काम आ सकती है। कोई अपना ज्ञान दे सकता है, कोई अपना समय, कोई अपना अनुभव और कोई अपनी आर्थिक सामर्थ्य के अनुसार सहयोग कर सकता है। सेवा का मूल्य केवल धन से नहीं, बल्कि निष्ठा, भावना और समर्पण से तय होता है।"
                  : "In her view, everyone possesses a talent that can serve society—whether by sharing knowledge, time, experience, or financial support. The true value of service is measured not by wealth alone, but by sincerity, compassion, and dedication."}
              </p>
            </ParagraphReveal>

            <ParagraphReveal className="bg-[#FFFDF9] rounded-3xl border border-[#E7D8C8] p-6 sm:p-8 space-y-3 text-sm sm:text-base text-[#3E3129] leading-relaxed shadow-xs">
              <h3 className="font-editorial text-xl font-bold text-[#14532D]">
                {hi ? "मेरा सपना — एक वैश्विक आध्यात्मिक एवं सामाजिक परिवार" : "My Dream — A Global Spiritual & Social Family"}
              </h3>
              <p>
                {hi
                  ? "वे ऐसा संगठन बनाना चाहती हैं जो भारत की सीमाओं से आगे बढ़कर विश्व के विभिन्न देशों तक पहुँचे—जो पारदर्शिता, अनुशासन, सामूहिक नेतृत्व, सेवा भावना और जवाबदेही के आधार पर आगे बढ़े, जहाँ प्रत्येक सदस्य को अपनी योग्यता के अनुसार कार्य करने का अवसर मिले।"
                  : "She envisions an international family extending beyond India’s borders—growing on transparency, discipline, collective leadership, service, and accountability, where every member can contribute according to their abilities."}
              </p>
            </ParagraphReveal>
          </div>
        </div>
      </SectionReveal>

      {/* 5. WHAT LIFE SHE ENVISIONS & UNTIL THE LAST BREATH */}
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
              {hi ? "मेरा जीवन संकल्प — अंतिम साँस तक" : "My Life Resolve — Until My Last Breath"}
            </h2>

            <ParagraphReveal yOffset={15}>
              <p className="font-sans text-sm sm:text-base text-[#1F1712] font-medium leading-relaxed">
                {hi
                  ? "वे ऐसा जीवन चाहती हैं जिसमें पद से अधिक सेवा का महत्व हो, प्रसिद्धि से अधिक पवित्रता हो, धन से अधिक मानवीय संवेदना हो और अधिकार से अधिक उत्तरदायित्व हो—जहाँ कोई बच्चा शिक्षा से वंचित न रहे, कोई महिला असहाय न महसूस करे, कोई बुजुर्ग उपेक्षित न हो और कोई जरूरतमंद निराश न हो।"
                  : "She envisions a world where service matters more than position, purity more than fame, compassion more than wealth, and responsibility more than authority—where no child lacks education, no woman feels helpless, no elder is neglected, and no person in need is left without hope."}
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
                  ? "जब उद्देश्य पवित्र हो, नीयत सेवा की हो और प्रेरणा प्रभु श्रीकृष्ण हों, तब निरंतर प्रयास से असंभव दिखने वाले लक्ष्य की ओर भी आगे बढ़ा जा सकता है।"
                  : "When the purpose is pure, the intention is service, and the inspiration is Lord Shri Krishna, sustained effort can turn even seemingly impossible goals into reality."}
              </p>
            </ParagraphReveal>
          </div>
        </div>
      </section>

      {/* 6. COLLECTIVE INVITATION, LIFE MANTRA, PRAYER & DIRECT MEMBERSHIP CTA */}
      <SectionReveal className="py-16 sm:py-24 bg-[#FAF3EA] border-t border-[#E7D8C8]">
        <div className="page-container max-w-5xl space-y-12">
          {/* Collective Invitation */}
          <div className="space-y-6 text-center">
            <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#E86F1D]">
              {hi
                ? "यह केवल मेरा संकल्प नहीं — आइए, इसे हम सबका संकल्प बनाएँ"
                : "Not Mine Alone — Let Us Make This Our Shared Resolve"}
            </h2>
            <HeadingDivider className="my-1" />
            <p className="text-sm sm:text-base text-[#3E3129] max-w-3xl mx-auto leading-relaxed">
              {hi
                ? "आपका एक घंटा, आपका एक विचार, आपका एक प्रयास और आपका एक सच्चा संकल्प किसी के जीवन में परिवर्तन ला सकता है। आइए, केवल दर्शक बनकर नहीं, इस परिवर्तनकारी यात्रा के सहभागी बनकर जुड़ें।"
                : "Your one hour, one idea, one effort, and one sincere resolve can transform a life. Join us not merely as an observer, but as an active participant in this journey."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-left">
              {invitations.map((inv) => (
                <div
                  key={inv.who}
                  className="rounded-2xl bg-white border border-[#E7D8C8] p-4 shadow-warm-xs"
                >
                  <p className="text-xs font-extrabold text-[#E86F1D]">
                    {hi ? inv.whoHi : inv.who}
                  </p>
                  <p className="text-sm font-semibold text-[#2B201A] mt-0.5">
                    {hi ? inv.actionHi : inv.action}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Collective Life Mantra + Prayer */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                  ? "भक्ति से चेतना • संस्कार से निर्माण • सेवा से समाज उत्थान • मानवता से विश्व कल्याण"
                  : "Awakening through Devotion • Building through Values • Upliftment through Service • Global Welfare through Humanity"}
              </p>
            </div>

            {/* Prayer at the Feet of Lord Shri Krishna */}
            <div className="rounded-3xl bg-white border border-[#E7D8C8] p-6 sm:p-8 shadow-warm-sm space-y-3 text-left">
              <h3 className="font-editorial text-xl font-bold text-[#E86F1D]">
                {hi ? "प्रभु श्रीकृष्ण के चरणों में प्रार्थना" : "A Prayer at the Feet of Lord Shri Krishna"}
              </h3>
              <div className="text-xs sm:text-sm text-[#3E3129] space-y-2 leading-relaxed">
                <p>
                  {hi
                    ? "हे प्रभु श्रीकृष्ण! मुझे इतना सामर्थ्य देना कि मेरा अहंकार कभी मेरी सेवा के मार्ग में न आए। मेरे भीतर इतना प्रेम बनाए रखना कि मैं प्रत्येक जीव में आपकी झलक देख सकूँ।"
                    : "O Lord Shri Krishna! Grant me the grace that ego never stands in the way of service, and keep my heart filled with love so I may see Your presence in every living being."}
                </p>
                <p>
                  {hi
                    ? "मेरे हाथ सदैव सेवा के लिए उठें, मेरी वाणी से प्रेम और सद्भाव निकले, मेरा मन आपके स्मरण में रहे और मेरी प्रत्येक साँस मानवता के कल्याण के लिए समर्पित हो। मेरे माध्यम से कोई अच्छा कार्य हो सके, तो उसका श्रेय केवल आपके चरणों में अर्पित हो।"
                    : "May my hands always rise in service, my words carry love and harmony, my mind stay anchored in Your remembrance, and every breath serve humanity. Whatever good happens through me belongs solely at Your lotus feet."}
                </p>
              </div>
              <p className="font-hindi text-sm font-bold text-[#E86F1D] pt-1">
                <span className="notranslate">ॐ</span>{" "}
                {hi ? "नमो भगवते वासुदेवाय।" : "Namo Bhagwate Vasudevaya."}
              </p>
            </div>
          </div>

          {/* Closing Signature Quote & Direct Membership CTA */}
          <div className="text-center space-y-5 pt-2">
            <blockquote className="font-editorial text-lg sm:text-xl md:text-2xl font-semibold text-[#1F1712] max-w-3xl mx-auto leading-relaxed">
              {hi
                ? "“मेरा सपना है कि जब तक इस जीवन में साँस है, तब तक हर साँस में श्रीकृष्ण का नाम हो और हर कर्म में मानवता की सेवा।”"
                : "“My dream is that as long as there is breath in this life, every breath carries the Name of Shri Krishna and every action serves humanity.”"}
            </blockquote>
            <p className="text-xs sm:text-sm font-bold text-[#2B201A]/75">
              {hi
                ? "पूजनीय साध्वी विजेशानंद सरस्वती जी • संस्थापक एवं राष्ट्रीय अध्यक्ष • Namo Bhagwate Vasudevaya Trust (NBVT)"
                : "Pujaniya Sadhvi Vijeshanand Saraswati Ji • Founder & National President • Namo Bhagwate Vasudevaya Trust (NBVT)"}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/membership#join-service-cell"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" />
                <span>
                  {hi ? "मैं इस संकल्प का हिस्सा बनना चाहता/चाहती हूँ" : "I Want to Be Part of This Resolve"}
                </span>
              </Link>
              <button
                onClick={() => openDonateModal("Founder's Vision Seva")}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#E86F1D] hover:bg-[#D25E12] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>{hi ? "सेवा मिशन में सहयोग करें" : "Support Her Mission"}</span>
              </button>
            </div>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}
