export type ServiceCellIcon =
  | "ShieldCheck"
  | "Medal"
  | "Scale"
  | "HandHeart"
  | "Award"
  | "GraduationCap"
  | "Sun"
  | "Leaf"
  | "HeartPulse";

export interface ServiceCellMember {
  name: string;
  image?: string;
  subtitle: string;
}

export interface ServiceCell {
  number: string;
  slug: string;
  icon: ServiceCellIcon;
  titleEn: string;
  titleHi: string;
  taglineEn: string;
  taglineHi: string;
  introEn: string;
  introHi: string;
  objectiveEn: string;
  objectiveHi: string;
  activitiesEn: { title: string; detail: string }[];
  activitiesHi: { title: string; detail: string }[];
  pledgeEn: string;
  pledgeHi: string;
  disclaimerEn?: string;
  disclaimerHi?: string;
  members: ServiceCellMember[];
}

export const SERVICE_CELLS: ServiceCell[] = [
  {
    number: "01",
    slug: "police-welfare",
    icon: "ShieldCheck",
    titleEn: "Police Welfare & Family Support Cell",
    titleHi: "पुलिस कल्याण एवं परिवार सहायता प्रकोष्ठ",
    taglineEn: "Honouring those who safeguard our society day and night.",
    taglineHi: "समाज की सुरक्षा में दिन-रात समर्पित पुलिसकर्मियों एवं उनके परिवारों का सम्मान व सहयोग।",
    introEn:
      "Police personnel are a vital pillar of our society's security. Working day and night away from their families under demanding conditions, they maintain law, order, and peace. Namo Bhagwate Vasudevaya Trust is committed to honouring their dedication and supporting their families.",
    introHi:
      "पुलिसकर्मी हमारे समाज की सुरक्षा व्यवस्था का एक महत्वपूर्ण आधार हैं। वे दिन-रात अपने कर्तव्यों का निर्वहन करते हुए आम नागरिकों की सुरक्षा, कानून-व्यवस्था और शांति बनाए रखने के लिए निरंतर कार्य करते हैं। ट्रस्ट का संकल्प है कि उनके समर्पण और त्याग का सम्मान किया जाए तथा उनके परिवारों को यथासंभव सहयोग प्रदान किया जाए।",
    objectiveEn:
      "To foster a supportive environment for the honour, welfare, health, and social & educational well-being of police personnel and their families.",
    objectiveHi:
      "पुलिसकर्मियों के सम्मान, कल्याण, स्वास्थ्य और उनके परिवारों के सामाजिक एवं शैक्षणिक हितों के लिए सहयोगात्मक वातावरण तैयार करना।",
    activitiesEn: [
      { title: "Honouring Police Personnel", detail: "Felicitating police personnel who demonstrate exemplary duty, integrity, and dedication to society." },
      { title: "Family Support", detail: "Providing social, emotional, and financial assistance to police families facing difficult circumstances during duty." },
      { title: "Children's Education", detail: "Running support drives for scholarships, school fees, and educational materials for children of economically modest personnel." },
      { title: "Healthcare Assistance", detail: "Coordinating with hospitals and health institutions for medical check-up camps, eye check-ups, and essential treatment." },
      { title: "Martyrs' & Deceased Families", detail: "Standing with families of martyred or deceased police personnel and mobilizing financial, educational, and social support." },
      { title: "Women Police Honour", detail: "Recognizing the contribution of women police personnel and raising awareness for their dignity, safety, and health." },
      { title: "Stress Management & Yoga", detail: "Organizing special programs on mental health, stress management, yoga, meditation, and positive lifestyle." },
      { title: "Community Engagement", detail: "Hosting initiatives that build mutual trust, cooperation, and positive dialogue between police and citizens." },
    ],
    activitiesHi: [
      { title: "पुलिसकर्मियों का सम्मान", detail: "उत्कृष्ट सेवा, कर्तव्यनिष्ठा और समाज के प्रति समर्पण दिखाने वाले पुलिसकर्मियों को सम्मानित करना।" },
      { title: "परिवारों को सहयोग", detail: "ड्यूटी के दौरान कठिन परिस्थितियों का सामना कर रहे पुलिस परिवारों को सामाजिक, भावनात्मक और आर्थिक सहायता।" },
      { title: "बच्चों की शिक्षा", detail: "आर्थिक रूप से कमजोर पुलिसकर्मियों के बच्चों की शिक्षा, छात्रवृत्ति, स्कूल फीस और शैक्षणिक सामग्री में सहयोग।" },
      { title: "स्वास्थ्य सहायता", detail: "स्वास्थ्य जाँच शिविर, नेत्र जाँच और आवश्यक चिकित्सा सहायता के लिए अस्पतालों से समन्वय।" },
      { title: "शहीद एवं दिवंगत परिवार", detail: "ड्यूटी के दौरान शहीद या दिवंगत हुए पुलिसकर्मियों के परिवारों के साथ खड़े रहकर आर्थिक व शैक्षणिक सहायता जुटाना।" },
      { title: "महिला पुलिसकर्मियों का सम्मान", detail: "महिला पुलिसकर्मियों के योगदान को पहचान देना तथा उनके सम्मान, सुरक्षा और स्वास्थ्य के प्रति जागरूकता बढ़ाना।" },
      { title: "तनाव प्रबंधन एवं योग", detail: "मानसिक स्वास्थ्य, तनाव प्रबंधन, योग, ध्यान और सकारात्मक जीवनशैली के लिए विशेष कार्यक्रम।" },
      { title: "सामाजिक सहभागिता", detail: "पुलिस और आम नागरिकों के बीच विश्वास, सहयोग और सकारात्मक संवाद बढ़ाने वाले कार्यक्रम।" },
    ],
    pledgeEn:
      "Caring for the honour and families of those who dedicate their lives to society's safety is our moral duty. The Trust strives to fulfil this duty through sincere service.",
    pledgeHi:
      "जो लोग समाज की सुरक्षा के लिए अपना जीवन समर्पित करते हैं, उनके सम्मान और परिवारों की चिंता करना हमारा नैतिक दायित्व है। हमारा ट्रस्ट इस दायित्व को सेवा के रूप में निभाने का प्रयास करेगा।",
    members: [
      {
        name: "DR. SUMITA MISRA",
        image: "/images/members/dr-sumita-misra.jpg",
        subtitle: "ADDITIONAL CHIEF SECRETARY, HOME & REVENUE (IAS 1990)",
      },
      {
        name: "GEETA BHARTI",
        image: "/images/members/geeta-bharti.jpg",
        subtitle: "SECRETARY, HOME-I & HOME-II DEPT., HARYANA (IAS HARYANA 2005)",
      },
      {
        name: "AMNA TASNEEM",
        image: "/images/members/amna-tasneem.jpg",
        subtitle: "SPECIAL SECRETARY, HOME DEPARTMENT, HARYANA (IAS HARYANA 2012)",
      },
      {
        name: "VIJAY KUMAR UPADHYAY",
        image: "/images/members/vijay-kumar-upadhyay.jpg",
        subtitle: "OSD IN HOME MINISTER'S OFFICE",
      },
      {
        name: "SHASHANK MANI TRIPATHI",
        image: "/images/members/shashank-mani-tripathi.jpg",
        subtitle: "OSD TO HOME MINISTER (IAS AGMUT 2015)",
      },
      {
        name: "CHHATRA MANI",
        image: "/images/members/chhatra-mani.jpg",
        subtitle: "OSD IN HOME MINISTER'S OFFICE",
      },
      {
        name: "DHARMENDRA KUMAR",
        image: "/images/members/dharmendra-kumar.jpg",
        subtitle: "OSD IN HOME MINISTER'S OFFICE",
      },
    ],
  },
  {
    number: "02",
    slug: "armed-forces-honour",
    icon: "Medal",
    titleEn: "Armed Forces Honour & Veer Parivar Welfare Cell",
    titleHi: "सैनिक सम्मान एवं वीर परिवार कल्याण प्रकोष्ठ",
    taglineEn: "Gratitude, dignity, and support for our soldiers and their families.",
    taglineHi: "राष्ट्र रक्षक वीर जवानों, पूर्व सैनिकों, शहीदों और वीर नारियों के सम्मान एवं कल्याण हेतु समर्पित।",
    introEn:
      "Our soldiers guard the nation's borders above personal comfort and family life. Because of their courage and sacrifice, citizens live in peace. The Trust seeks to nurture gratitude, honour, and practical support for personnel of the Indian Army, Air Force, Navy, veterans, martyrs, and their families.",
    introHi:
      "हमारे देश के सैनिक सीमाओं की रक्षा करते हुए अपने परिवार और सुख-सुविधाओं से ऊपर उठकर राष्ट्र की सुरक्षा के लिए समर्पित रहते हैं। नमो भगवते वासुदेवाय ट्रस्ट का उद्देश्य भारतीय सेना, वायुसेना, नौसेना, पूर्व सैनिकों, शहीदों और उनके परिवारों के प्रति सम्मान, कृतज्ञता और सहयोग का भाव विकसित करना है।",
    objectiveEn:
      "To work dedicatedly for the honour, support, and welfare of serving personnel, veterans, martyrs, and Veer Parivars of the Indian Armed Forces.",
    objectiveHi:
      "भारतीय सेना, नौसेना, वायुसेना, पूर्व सैनिकों, शहीद जवानों और उनके परिवारों के सम्मान, सहयोग एवं कल्याण के लिए समर्पित कार्य करना।",
    activitiesEn: [
      { title: "Honouring Brave Soldiers", detail: "Felicitating serving and retired soldiers for exemplary service and sharing their inspiring journeys with youth." },
      { title: "Support for Martyrs' Families", detail: "Supporting widows, children, and parents of martyred soldiers in education, healthcare, and livelihood." },
      { title: "Honouring Veer Naris", detail: "Providing dignity, social support, and self-reliance opportunities to spouses and families of fallen heroes." },
      { title: "Children's Education", detail: "Assisting children of needy soldier families with scholarships, study materials, fees, and higher education." },
      { title: "Veterans' Welfare", detail: "Supporting retired soldiers in social rehabilitation, skill development, career guidance, and dignified living." },
      { title: "Medical & Health Aid", detail: "Facilitating medical consultations, health camps, and hospital coordination for veterans and soldier families." },
      { title: "Employment & Self-Reliance", detail: "Connecting ex-servicemen and their families with skill training and self-employment opportunities." },
      { title: "National Awareness Programs", detail: "Organizing patriotism, discipline, civic duty, and soldier-honour programs in schools and colleges." },
      { title: "Festivals with Soldier Families", detail: "Spending Diwali, Holi, Rakshabandhan, and special occasions with needy soldier families with warmth and care." },
    ],
    activitiesHi: [
      { title: "वीर जवानों का सम्मान", detail: "उत्कृष्ट योगदान देने वाले सैनिकों और पूर्व सैनिकों का सम्मान समारोह तथा उनके अनुभवों को युवाओं तक पहुँचाना।" },
      { title: "शहीद परिवारों की सहायता", detail: "शहीद जवानों की विधवाओं, बच्चों और माता-पिता को शिक्षा, स्वास्थ्य और आजीविका में सहयोग।" },
      { title: "वीर नारियों का सम्मान", detail: "वीर नारियों और सैनिक परिवारों को सम्मान, सामाजिक सहयोग और आत्मनिर्भरता के अवसर प्रदान करना।" },
      { title: "बच्चों की शिक्षा", detail: "जरूरतमंद सैनिक परिवारों के बच्चों को छात्रवृत्ति, शिक्षा सामग्री, फीस और उच्च शिक्षा में सहायता।" },
      { title: "पूर्व सैनिकों का सहयोग", detail: "सेवानिवृत्त सैनिकों के सामाजिक पुनर्वास, कौशल विकास, रोजगार मार्गदर्शन और सम्मानजनक जीवन में सहयोग।" },
      { title: "चिकित्सा एवं स्वास्थ्य सहायता", detail: "सैनिक परिवारों और पूर्व सैनिकों के लिए चिकित्सा परामर्श, स्वास्थ्य शिविर व अस्पताल समन्वय।" },
      { title: "रोजगार एवं स्वरोजगार", detail: "पूर्व सैनिकों और उनके परिवारों को कौशल प्रशिक्षण व स्वरोजगार के अवसरों से जोड़ना।" },
      { title: "राष्ट्रीय जागरूकता कार्यक्रम", detail: "विद्यालयों, कॉलेजों और संस्थानों में देशभक्ति, अनुशासन और सैनिक सम्मान पर कार्यक्रम।" },
      { title: "त्योहारों पर सैनिक परिवारों के साथ", detail: "दीपावली, होली, रक्षाबंधन जैसे अवसरों पर सैनिक परिवारों के साथ स्नेह और सहयोग साझा करना।" },
    ],
    pledgeEn:
      "Our soldiers are not only guardians of our borders, they are the pride of the entire nation. Standing with their families is a matter of service, gratitude, and Rashtra Dharma.",
    pledgeHi:
      "हमारे सैनिक केवल देश की सीमाओं के रक्षक नहीं, बल्कि पूरे राष्ट्र के गौरव हैं। उनके परिवारों का सम्मान और सहयोग हमारे लिए सेवा, कृतज्ञता और राष्ट्रधर्म का विषय है।",
    members: [
      {
        name: "SUKRITI LIKHI",
        image: "/images/members/sukriti-likhi.jpg",
        subtitle: "SECRETARY, DEPT. OF EX-SERVICEMEN WELFARE, MINISTRY OF DEFENCE (IAS HARYANA 1993)",
      },
      {
        name: "DEEPTI UMASHANKAR",
        image: "/images/members/deepti-umashankar.jpg",
        subtitle: "SECRETARY TO THE PRESIDENT OF INDIA (IAS 1993)",
      },
      {
        name: "SENTIYANGER IMCHEN",
        image: "/images/members/sentiyanger-imchen.jpg",
        subtitle: "NAGALAND CADRE (IAS 1991)",
      },
      {
        name: "JITENDRA KUMAR SINHA",
        image: "/images/members/jitendra-kumar-sinha.jpg",
        subtitle: "TRIPURA CADRE (IAS 1996)",
      },
    ],
  },
  {
    number: "03",
    slug: "legal-awareness",
    icon: "Scale",
    titleEn: "Legal Awareness & Citizen Assistance Cell",
    titleHi: "कानूनी जागरूकता एवं नागरिक सहायता प्रकोष्ठ",
    taglineEn: "Empowering citizens with knowledge of their rights and pathways to justice.",
    taglineHi: "आम नागरिकों को कानूनी अधिकारों की जानकारी एवं उचित न्यायिक मार्गदर्शन से जोड़ने का प्रयास।",
    introEn:
      "Awareness of justice and legal rights is essential for every citizen. Many underprivileged families, women, elders, children, and workers struggle simply due to lack of information and guidance. The Trust aims to educate citizens about their rights and connect them with qualified legal aid.",
    introHi:
      "न्याय और अधिकारों की जानकारी प्रत्येक नागरिक का महत्वपूर्ण अधिकार है। गरीब, महिलाएँ, बुजुर्ग, बच्चे और श्रमिक कई बार जानकारी और संसाधनों के अभाव में समस्याओं का समाधान नहीं कर पाते। ट्रस्ट का उद्देश्य नागरिकों को जागरूक बनाना और उचित कानूनी सहायता तक पहुँचाना है।",
    objectiveEn:
      "To educate citizens about their legal rights, duties, and justice procedures, and connect needy individuals with appropriate legal aid.",
    objectiveHi:
      "आम नागरिकों को उनके कानूनी अधिकारों, कर्तव्यों और न्याय प्राप्त करने की प्रक्रियाओं के प्रति जागरूक बनाना तथा जरूरतमंदों को उचित कानूनी सहायता से जोड़ना।",
    activitiesEn: [
      { title: "Free Legal Awareness Camps", detail: "Organizing legal consultation and awareness camps in collaboration with experienced, qualified advocates." },
      { title: "Women's Legal Rights", detail: "Educating on laws regarding domestic violence, dowry harassment, workplace safety, property rights, and women's protection." },
      { title: "Senior Citizens' Rights", detail: "Spreading awareness on maintenance, dignity, property, and protection rights for parents and elders." },
      { title: "Child Protection & Rights", detail: "Connecting cases of child labour, child marriage, right to education, and child abuse with recognized protection agencies." },
      { title: "Aid for Economically Weaker Citizens", detail: "Linking underprivileged citizens with qualified advocates, District Legal Services Authorities (DLSA), and free legal aid." },
      { title: "Documentation Guidance", detail: "Helping citizens understand required documents, application procedures, complaints, and government forms." },
      { title: "Workers' Rights", detail: "Informing labourers, domestic workers, and unorganized sector workers about fair wages, workplace safety, and rights." },
      { title: "Cyber Crime Awareness", detail: "Running awareness drives on online fraud, banking scams, digital harassment, and how to file cyber complaints." },
      { title: "Legal Guidance Centre", detail: "Developing citizen guidance desks in partnership with registered advocates and legal experts." },
      { title: "Access to Justice & Mediation", detail: "Assisting access to government departments, women helpdesks, police aid, and encouraging lawful peaceful mediation." },
    ],
    activitiesHi: [
      { title: "निःशुल्क कानूनी जागरूकता शिविर", detail: "अनुभवी एवं योग्य अधिवक्ताओं के सहयोग से कानूनी परामर्श एवं जागरूकता शिविरों का आयोजन।" },
      { title: "महिलाओं के अधिकारों की जानकारी", detail: "घरेलू हिंसा, दहेज उत्पीड़न, कार्यस्थल सुरक्षा और संपत्ति में अधिकार से जुड़े कानूनी प्रावधानों की जानकारी।" },
      { title: "बुजुर्गों के अधिकार", detail: "माता-पिता एवं वरिष्ठ नागरिकों के भरण-पोषण, सम्मान, संपत्ति और सुरक्षा संबंधी अधिकारों पर जागरूकता।" },
      { title: "बच्चों की सुरक्षा", detail: "बाल अधिकार, बाल श्रम, बाल विवाह और शिक्षा के अधिकार से जुड़े मामलों में उचित संस्थाओं तक पहुँच।" },
      { title: "गरीब एवं असहाय नागरिकों को सहायता", detail: "आर्थिक रूप से कमजोर लोगों को योग्य अधिवक्ताओं व जिला विधिक सेवा प्राधिकरण (DLSA) से जोड़ना।" },
      { title: "दस्तावेजी सहायता", detail: "आवश्यक दस्तावेजों, आवेदन प्रक्रियाओं, शिकायत पत्रों और सरकारी प्रपत्रों को समझने में मार्गदर्शन।" },
      { title: "श्रमिकों के अधिकार", detail: "मजदूरों, घरेलू कामगारों और असंगठित श्रमिकों को वेतन, सुरक्षा और कानूनी अधिकारों की जानकारी।" },
      { title: "साइबर अपराध जागरूकता", detail: "ऑनलाइन धोखाधड़ी, बैंकिंग फ्रॉड, डिजिटल उत्पीड़न से बचाव और शिकायत दर्ज करने की प्रक्रिया समझाना।" },
      { title: "कानूनी मार्गदर्शन केंद्र", detail: "योग्य एवं पंजीकृत अधिवक्ताओं के सहयोग से नागरिकों के लिए मार्गदर्शन व्यवस्था विकसित करना।" },
      { title: "न्याय तक पहुँच व शांतिपूर्ण समाधान", detail: "महिला सहायता केंद्रों, बाल संरक्षण संस्थाओं, DLSA से समन्वय और कानूनसम्मत मध्यस्थता को प्रोत्साहन।" },
    ],
    pledgeEn:
      "No person should be denied justice or their rightful protections merely due to lack of awareness, guidance, or financial resources.",
    pledgeHi:
      "कोई भी व्यक्ति केवल इसलिए न्याय और अपने अधिकारों से वंचित न रहे क्योंकि उसके पास जानकारी, मार्गदर्शन या आर्थिक संसाधनों की कमी है।",
    members: [
      {
        name: "JUSTICE ASHWANI KUMAR MISHRA",
        image: "/images/members/justice-ashwani-kumar-mishra.jpg",
        subtitle: "CHIEF JUSTICE, PUNJAB & HARYANA HIGH COURT",
      },
      {
        name: "JUSTICE HARSIMRAN SINGH SETHI",
        image: "/images/members/justice-harsimran-singh-sethi.jpg",
        subtitle: "PERMANENT JUDGE, PUNJAB & HARYANA HIGH COURT",
      },
      {
        name: "JUSTICE ALKA SARIN",
        image: "/images/members/justice-alka-sarin.jpg",
        subtitle: "JUDGE, PUNJAB & HARYANA HIGH COURT",
      },
      {
        name: "SIDDHARTH LUTHRA",
        image: "/images/members/siddharth-luthra.jpg",
        subtitle: "SENIOR ADVOCATE & FORMER ADDL. SOLICITOR GENERAL",
      },
      {
        name: "ANURAG RASTOGI",
        image: "/images/members/anurag-rastogi.jpg",
        subtitle: "CHIEF SECRETARY, HARYANA (IAS 1990)",
      },
      {
        name: "NIDHI KHARE",
        image: "/images/members/nidhi-khare.jpg",
        subtitle: "SECRETARY, DEPT. OF CONSUMER AFFAIRS, GOVT. OF INDIA (IAS 1992)",
      },
      {
        name: "MONICA MALIK",
        image: "/images/members/monica-malik.jpg",
        subtitle: "SECRETARY, HARYANA STATE COMMISSION FOR PROTECTION OF CHILD RIGHTS (IAS HARYANA 2009)",
      },
      {
        name: "KANIKA GOYAL",
        image: "/images/members/kanika-goyal.jpg",
        subtitle: "ADC-CUM-DISTRICT CITIZEN RESOURCES INFORMATION OFFICER, KURUKSHETRA (IAS 2023)",
      },
      {
        name: "ANJALI SHROTRIYA",
        image: "/images/members/anjali-shrotriya.jpg",
        subtitle: "SUB-DIVISIONAL OFFICER (CIVIL) (IAS HARYANA 2022)",
      },
      {
        name: "ANKITA PUWAR",
        image: "/images/members/ankita-puwar.jpg",
        subtitle: "SUB-DIVISIONAL OFFICER (CIVIL), CHANDIGARH (IAS HARYANA 2023)",
      },
    ],
  },
  {
    number: "04",
    slug: "humanitarian-service",
    icon: "HandHeart",
    titleEn: "Humanitarian Service & Public Welfare Cell",
    titleHi: "मानव सेवा एवं जनकल्याण प्रकोष्ठ",
    taglineEn: "Serving humanity with dignity, compassion, and practical support.",
    taglineHi: "वंचित, गरीब और जरूरतमंद वर्गों को सम्मान एवं आत्मनिर्भरता के साथ जीवन जीने में सहयोग।",
    introEn:
      "Service to humanity is true service to God. The Trust believes that helping someone in need is not an act of pity, but a shared human and social responsibility—ensuring every beneficiary lives with self-respect and hope.",
    introHi:
      "मानव सेवा ही सच्ची ईश्वर सेवा है। ट्रस्ट का मूल भाव है कि जरूरतमंद व्यक्ति की सहायता दया या उपकार समझकर नहीं, बल्कि मानवता और सामाजिक दायित्व के रूप में की जाए ताकि हर व्यक्ति सम्मान के साथ जीवन जी सके।",
    objectiveEn:
      "To provide essential support so that underprivileged, poor, helpless, and needy sections of society can live with dignity and self-reliance.",
    objectiveHi:
      "समाज के वंचित, गरीब, असहाय और जरूरतमंद वर्गों को सम्मानपूर्वक जीवन जीने के लिए आवश्यक सहयोग प्रदान करना।",
    activitiesEn: [
      { title: "Food & Anna Seva", detail: "Organizing meal distribution, Anna Seva, and community kitchens for the poor, homeless, and needy." },
      { title: "Clothing & Essentials", detail: "Providing seasonal clothes, blankets, footwear, ration kits, and daily essentials to needy families." },
      { title: "Education Support", detail: "Helping economically weak children with school fees, books, notebooks, uniforms, and learning needs." },
      { title: "Girl Child & Women Empowerment", detail: "Encouraging girl education and connecting women with tailoring, computer, and vocational training." },
      { title: "Healthcare & Medical Aid", detail: "Free health check-ups, blood donation camps, eye check-ups, and medical assistance within available resources." },
      { title: "Support for Divyangjan", detail: "Mobilizing assistive devices such as wheelchairs, crutches, and hearing aids for persons with disabilities." },
      { title: "Care for the Elderly & Orphans", detail: "Providing food, care, and emotional support to lonely elders and partnering with recognized child-care bodies." },
      { title: "Livelihood & Disaster Relief", detail: "Skill training for youth and emergency relief (food, clothes, essentials) during floods, fires, or crises." },
      { title: "Support for Daughters' Marriages", detail: "Providing essential items and feasible financial support for marriages of daughters from struggling families." },
    ],
    activitiesHi: [
      { title: "भोजन एवं अन्न सेवा", detail: "गरीब, असहाय, बेघर और जरूरतमंद लोगों के लिए भोजन वितरण, अन्न सेवा और सामुदायिक रसोई कार्यक्रम।" },
      { title: "वस्त्र, राशन एवं आवश्यक सामग्री", detail: "जरूरतमंद परिवारों को मौसम के अनुसार कपड़े, कंबल, जूते, राशन और दैनिक उपयोग की सामग्री।" },
      { title: "शिक्षा सहायता", detail: "आर्थिक रूप से कमजोर बच्चों की स्कूल फीस, किताबें, कॉपियाँ और यूनिफॉर्म में सहयोग।" },
      { title: "बालिका शिक्षा एवं महिला सशक्तिकरण", detail: "बालिका शिक्षा को प्रोत्साहन तथा महिलाओं को सिलाई, कंप्यूटर और रोजगारपरक प्रशिक्षण से जोड़ना।" },
      { title: "स्वास्थ्य एवं चिकित्सा सहायता", detail: "निःशुल्क स्वास्थ्य शिविर, रक्तदान, नेत्र जाँच और उपलब्ध संसाधनों के अनुसार चिकित्सा सहायता।" },
      { title: "दिव्यांगजनों की सहायता", detail: "व्हीलचेयर, बैसाखी, श्रवण यंत्र जैसे सहायक उपकरण उपलब्ध कराने के लिए सहयोग जुटाना।" },
      { title: "वृद्धजन एवं अनाथ बच्चों की सेवा", detail: "अकेले व असहाय बुजुर्गों को भोजन व भावनात्मक सहयोग तथा मान्यता प्राप्त बाल संरक्षण संस्थाओं के साथ कार्य।" },
      { title: "रोजगार एवं आपदा राहत", detail: "युवाओं को कौशल प्रशिक्षण तथा बाढ़, आग या संकट के समय भोजन, वस्त्र व राहत सामग्री उपलब्ध कराना।" },
      { title: "बेटियों के विवाह में सहयोग", detail: "वास्तविक आर्थिक कठिनाई से जूझ रहे परिवारों की बेटियों के विवाह में आवश्यक सामग्री व यथासंभव सहयोग।" },
    ],
    pledgeEn:
      "True service is not just giving food or clothes—it is igniting hope, securing a child's future, building self-reliance, and ensuring no one feels alone in hard times.",
    pledgeHi:
      "सेवा का वास्तविक अर्थ केवल भोजन या वस्त्र देना नहीं, बल्कि किसी के जीवन में आशा जगाना, उसे आत्मनिर्भर बनाना और कठिन समय में उसके साथ खड़े रहना है।",
    members: [
      {
        name: "G. ANUPAMA",
        image: "/images/members/g-anupama.jpg",
        subtitle: "SENIOR ADMINISTRATIVE SECRETARY LEVEL (IAS 1991)",
      },
      {
        name: "DR. MADHU RANI TEOTIA",
        image: "/images/members/dr-madhu-rani-teotia.jpg",
        subtitle: "IAS — SECRETARY TO CHIEF MINISTER",
      },
      {
        name: "SANDEEP KUMAR SINGH",
        image: "/images/members/sandeep-kumar-singh.jpg",
        subtitle: "IAS — SPECIAL SECRETARY TO CHIEF MINISTER",
      },
      {
        name: "AJAY KUMAR",
        image: "/images/members/ajay-kumar.jpg",
        subtitle: "DEPUTY PRINCIPAL SECRETARY-II TO CM & CHIEF ADMINISTRATOR, HSVP (IAS 2013)",
      },
      {
        name: "D. THARA",
        image: "/images/members/d-thara.jpg",
        subtitle: "SECRETARY, MINISTRY OF HOUSING & URBAN AFFAIRS, GOVT. OF INDIA (IAS 1995)",
      },
      {
        name: "DUSHYANT KUMAR BEHERA",
        image: "/images/members/dushyant-kumar-behera.jpg",
        subtitle: "CEO, GMDA GURUGRAM & FMDA FARIDABAD (IAS 2007)",
      },
      {
        name: "PANKAJ",
        image: "/images/members/pankaj-ias.jpg",
        subtitle: "COMMISSIONER, MUNICIPAL CORPORATION GURUGRAM (IAS 2020)",
      },
      {
        name: "DILKHUSH MEENA",
        image: "/images/members/dilkhush-meena.jpg",
        subtitle: "COMMISSIONER, DDA (IAS 2019)",
      },
      {
        name: "CHIMALA SHIVA GOPAL REDDY",
        image: "/images/members/chimala-shiva-gopal-reddy.jpg",
        subtitle: "DEPUTY COMMISSIONER, MCD (IAS 2020)",
      },
      {
        name: "APARAJITA",
        image: "/images/members/aparajita.jpg",
        subtitle: "DEPUTY COMMISSIONER (DC), KAITHAL, HARYANA (IAS HARYANA 2018)",
      },
      {
        name: "VAISHALI SINGH",
        image: "/images/members/vaishali-singh.jpg",
        subtitle: "ADMINISTRATOR, HSVP, GURUGRAM (IAS HARYANA 2019)",
      },
    ],
  },
  {
    number: "05",
    slug: "women-empowerment",
    icon: "Award",
    titleEn: "Women Empowerment & Dignity Cell",
    titleHi: "महिला सशक्तिकरण एवं सम्मान प्रकोष्ठ",
    taglineEn: "Enabling every woman to move forward with safety, confidence, and self-reliance.",
    taglineHi: "हर महिला को शिक्षा, सम्मान, सुरक्षा और आत्मनिर्भरता के साथ आगे बढ़ने का अवसर।",
    introEn:
      "A strong and compassionate society stands on the dignity and empowerment of its women. This cell focuses on education, skill training, health awareness, and active social participation for women and girls.",
    introHi:
      "सशक्त और संवेदनशील समाज का आधार महिलाओं का सम्मान और आत्मनिर्भरता है। यह प्रकोष्ठ महिलाओं और बालिकाओं के लिए शिक्षा, कौशल विकास, स्वास्थ्य जागरूकता और नेतृत्व के अवसरों पर कार्य करता है।",
    objectiveEn:
      "To provide women with opportunities for education, dignity, safety, self-reliance, and leadership, encouraging their active participation in society.",
    objectiveHi:
      "महिलाओं को शिक्षा, सम्मान, सुरक्षा, आत्मनिर्भरता और नेतृत्व के अवसर प्रदान करना तथा समाज में उनकी सक्रिय भागीदारी को प्रोत्साहित करना।",
    activitiesEn: [
      { title: "Rights & Safety Awareness", detail: "Educating women on their legal rights, personal safety, and support mechanisms." },
      { title: "Girl Education", detail: "Promoting school retention and higher education opportunities for girls." },
      { title: "Skill & Vocational Training", detail: "Training in tailoring, computers, handicrafts, and employment-oriented skills." },
      { title: "Crisis Support Linkage", detail: "Connecting women facing domestic violence or harassment with recognized support and legal aid bodies." },
      { title: "Self-Employment Programs", detail: "Supporting economically weak and widowed women toward sustainable self-employment." },
      { title: "Health, Nutrition & Leadership", detail: "Organizing women's health and nutrition camps and nurturing community leadership." },
    ],
    activitiesHi: [
      { title: "अधिकार एवं सुरक्षा जागरूकता", detail: "महिलाओं के अधिकारों एवं सुरक्षा के प्रति जागरूकता अभियान।" },
      { title: "बालिका शिक्षा प्रोत्साहन", detail: "बालिका शिक्षा और उच्च शिक्षा को प्रोत्साहन।" },
      { title: "कौशल विकास एवं रोजगार प्रशिक्षण", detail: "महिलाओं के लिए कौशल विकास एवं रोजगारपरक प्रशिक्षण।" },
      { title: "संकट सहायता समन्वय", detail: "घरेलू हिंसा व उत्पीड़न से प्रभावित महिलाओं को उचित सहायता संस्थाओं से जोड़ना।" },
      { title: "स्वरोजगार एवं विधवा सहायता", detail: "आर्थिक रूप से कमजोर और विधवा महिलाओं के लिए स्वरोजगार व सहायता कार्यक्रम।" },
      { title: "स्वास्थ्य, पोषण एवं नेतृत्व", detail: "महिला स्वास्थ्य व पोषण शिविर तथा नेतृत्व क्षमता का विकास।" },
    ],
    pledgeEn:
      "Every woman deserves the opportunity to progress with dignity, confidence, safety, and self-reliance.",
    pledgeHi:
      "हर महिला को सम्मान, आत्मविश्वास, सुरक्षा और आत्मनिर्भरता के साथ आगे बढ़ने का अवसर मिले।",
    members: [
      {
        name: "ANURADHA THAKUR",
        image: "/images/members/anuradha-thakur.jpg",
        subtitle: "SECRETARY, DEPT. OF ECONOMIC AFFAIRS, MINISTRY OF FINANCE (IAS 1994)",
      },
      {
        name: "GARIMA MITTAL",
        image: "/images/members/garima-mittal.jpg",
        subtitle: "DIRECTOR, DEPT. OF COMMERCE, GOVT. OF INDIA (IAS HARYANA 2010)",
      },
      {
        name: "PRIYANKA SONI",
        image: "/images/members/priyanka-soni.jpg",
        subtitle: "SPECIAL SECRETARY, GOVT. OF HARYANA (IAS HARYANA 2012)",
      },
      {
        name: "ANU GARG",
        image: "/images/members/anu-garg.jpg",
        subtitle: "ODISHA CADRE (IAS 1991)",
      },
    ],
  },
  {
    number: "06",
    slug: "youth-development",
    icon: "GraduationCap",
    titleEn: "Youth Development & Skill Training Cell",
    titleHi: "युवा विकास एवं कौशल प्रशिक्षण प्रकोष्ठ",
    taglineEn: "Building skilled, disciplined, and value-driven youth for nation building.",
    taglineHi: "युवाओं को शिक्षा, संस्कार, कौशल, रोजगार और राष्ट्र निर्माण के कार्यों से जोड़ना।",
    introEn:
      "India's youth carry the energy to transform society. By combining modern digital and vocational skills with timeless values and discipline, this cell guides young people toward meaningful careers and civic service.",
    introHi:
      "युवा शक्ति किसी भी राष्ट्र का भविष्य है। आधुनिक डिजिटल व व्यावसायिक कौशल के साथ संस्कार और अनुशासन का समन्वय करके यह प्रकोष्ठ युवाओं को आत्मनिर्भर और जिम्मेदार नागरिक बनाने की दिशा में कार्य करता है।",
    objectiveEn:
      "To connect youth with education, values, practical skills, employment guidance, and nation-building service.",
    objectiveHi:
      "युवाओं को शिक्षा, संस्कार, कौशल, रोजगार और राष्ट्र निर्माण के कार्यों से जोड़ना।",
    activitiesEn: [
      { title: "Career Guidance & Counselling", detail: "Helping students and young job-seekers choose clear academic and career paths." },
      { title: "Skill & Digital Training", detail: "Vocational skill development, digital literacy, and computer training programs." },
      { title: "Entrepreneurship", detail: "Encouraging self-employment, small enterprise planning, and youth innovation." },
      { title: "Leadership & Discipline", detail: "Cultivating responsibility, character, and leadership among young citizens." },
      { title: "De-Addiction & Positive Living", detail: "Awareness drives against substance abuse and promoting healthy habits." },
      { title: "Seva & Scholarships", detail: "Involving youth in blood donation and seva drives, and supporting meritorious needy students." },
    ],
    activitiesHi: [
      { title: "करियर मार्गदर्शन एवं परामर्श", detail: "युवाओं के लिए करियर मार्गदर्शन एवं परामर्श सत्र।" },
      { title: "कौशल एवं डिजिटल शिक्षा", detail: "कौशल विकास, रोजगारपरक प्रशिक्षण तथा डिजिटल व कंप्यूटर शिक्षा।" },
      { title: "स्वरोजगार एवं उद्यमिता", detail: "स्वरोजगार और उद्यमिता को प्रोत्साहन।" },
      { title: "नेतृत्व एवं अनुशासन", detail: "युवाओं में नेतृत्व, अनुशासन और सामाजिक जिम्मेदारी विकसित करना।" },
      { title: "नशामुक्ति एवं सकारात्मक जीवनशैली", detail: "नशामुक्ति और स्वस्थ जीवनशैली के प्रति जागरूकता।" },
      { title: "सेवा अभियान एवं छात्रवृत्ति", detail: "रक्तदान व सामाजिक सेवा में भागीदारी तथा प्रतिभाशाली व जरूरतमंद विद्यार्थियों को सहयोग।" },
    ],
    pledgeEn:
      "To nurture youth who are not merely job seekers, but responsible, value-rooted, self-reliant contributors to nation building.",
    pledgeHi:
      "युवाओं को केवल रोजगार प्राप्त करने वाला नहीं, बल्कि जिम्मेदार, संस्कारी, आत्मनिर्भर और राष्ट्र निर्माण में सहभागी नागरिक बनाना।",
    members: [
      {
        name: "VINEET GARG",
        image: "/images/members/vineet-garg.jpg",
        subtitle: "ADDITIONAL CHIEF SECRETARY, HIGHER EDUCATION (IAS 1991)",
      },
      {
        name: "SWATI SHEMAR",
        image: "/images/members/swati-shemar.jpg",
        subtitle: "ADDITIONAL DIRECTOR, EDUCATION (IAS 2023)",
      },
      {
        name: "ANJU CHAUDHRY",
        image: "/images/members/anju-chaudhry.jpg",
        subtitle: "DIRECTOR, EMPLOYMENT, HARYANA (IAS HARYANA 2011)",
      },
      {
        name: "MUSKAN SRIVASTAVA",
        image: "/images/members/muskan-srivastava.jpg",
        subtitle: "IAS OFFICER TRAINEE, LBSNAA (IAS HARYANA 2025)",
      },
    ],
  },
  {
    number: "07",
    slug: "yoga-spiritual-awakening",
    icon: "Sun",
    titleEn: "Yoga, Meditation & Spiritual Awakening Cell",
    titleHi: "योग, ध्यान एवं आध्यात्मिक जागरण प्रकोष्ठ",
    taglineEn: "Inner peace, Sanatan values, and holistic well-being for a balanced society.",
    taglineHi: "सनातन संस्कृति, योग, ध्यान और श्रीमद्भगवद्गीता के माध्यम से आध्यात्मिक एवं मानसिक विकास।",
    introEn:
      "Rooted in Sanatan traditions and the eternal wisdom of the Shrimad Bhagavad Gita, this cell promotes physical vitality, mental serenity, and moral character across generations.",
    introHi:
      "सनातन संस्कृति और श्रीमद्भगवद्गीता के शाश्वत ज्ञान पर आधारित यह प्रकोष्ठ योग, ध्यान और सत्संग के माध्यम से व्यक्ति के शारीरिक, मानसिक व आध्यात्मिक उत्थान के लिए समर्पित है।",
    objectiveEn:
      "To encourage physical, mental, and spiritual growth through Sanatan culture, Indian spiritual traditions, yoga, and meditation.",
    objectiveHi:
      "सनातन संस्कृति, भारतीय आध्यात्मिक परंपराओं, योग और ध्यान के माध्यम से व्यक्ति के शारीरिक, मानसिक एवं आध्यात्मिक विकास को प्रोत्साहित करना।",
    activitiesEn: [
      { title: "Yoga & Meditation Camps", detail: "Conducting regular community yoga, pranayama, and guided meditation camps." },
      { title: "Satsang & Discourses", detail: "Organizing spiritual discourses and community satsang gatherings." },
      { title: "Bhagavad Gita Outreach", detail: "Spreading the practical, universal teachings of the Shrimad Bhagavad Gita." },
      { title: "Sanskar Building", detail: "Nurturing moral values, respect, and cultural roots among children and youth." },
      { title: "Mental Peace & Mantra Chanting", detail: "Collective mantra chanting, spiritual sadhana, and stress-free living workshops." },
    ],
    activitiesHi: [
      { title: "योग एवं ध्यान शिविर", detail: "नियमित योग एवं ध्यान शिविरों का आयोजन।" },
      { title: "आध्यात्मिक सत्संग एवं प्रवचन", detail: "आध्यात्मिक सत्संग एवं धार्मिक प्रवचन कार्यक्रम।" },
      { title: "श्रीमद्भगवद्गीता प्रचार-प्रसार", detail: "श्रीमद्भगवद्गीता एवं भारतीय संस्कृति का प्रचार-प्रसार।" },
      { title: "युवाओं एवं बच्चों में संस्कार", detail: "युवाओं एवं बच्चों में संस्कार निर्माण।" },
      { title: "मानसिक शांति व मंत्र जाप", detail: "मानसिक शांति, सकारात्मक जीवनशैली एवं सामूहिक मंत्र जाप साधना।" },
    ],
    pledgeEn:
      "To build a healthy, value-oriented society through spiritual awakening, righteous conduct, compassion, and positive thought.",
    pledgeHi:
      "आध्यात्मिक चेतना, सदाचार, करुणा और सकारात्मक विचारों के माध्यम से एक स्वस्थ एवं संस्कारित समाज का निर्माण करना।",
    members: [
      {
        name: "V. SRINIVAS",
        image: "/images/members/v-srinivas.jpg",
        subtitle: "RAJASTHAN CADRE (IAS 1989)",
      },
      {
        name: "APOORVA KUMAR SINGH",
        image: "/images/members/apoorva-kumar-singh.jpg",
        subtitle: "SENIOR ADMINISTRATIVE SECRETARY LEVEL (IAS 1991)",
      },
      {
        name: "ANURAG AGARWAL",
        image: "/images/members/anurag-agarwal.jpg",
        subtitle: "SENIOR ADMINISTRATIVE SECRETARY LEVEL (IAS 1994)",
      },
    ],
  },
  {
    number: "08",
    slug: "environmental-conservation",
    icon: "Leaf",
    titleEn: "Environmental Conservation & Nature Care Cell",
    titleHi: "पर्यावरण संरक्षण एवं प्रकृति सेवा प्रकोष्ठ",
    taglineEn: "Protecting trees, water, air, and living beings for future generations.",
    taglineHi: "प्रकृति, पर्यावरण, जल, वायु और जीव-जंतुओं की रक्षा के प्रति सामाजिक जिम्मेदारी।",
    introEn:
      "Nature sustains all life. In keeping with India's sacred reverence for earth, rivers, and living beings, this cell mobilizes citizens for tree plantation, water conservation, and cleaner communities.",
    introHi:
      "प्रकृति ही जीवन का आधार है। धरती, जल, वृक्ष और जीव-जंतुओं के प्रति भारतीय संस्कृति की संवेदनशीलता के अनुरूप यह प्रकोष्ठ पर्यावरण संरक्षण के जनअभियान चलाता है।",
    objectiveEn:
      "To build responsibility and awareness in society for protecting nature, environment, water, air, and living beings.",
    objectiveHi:
      "प्रकृति, पर्यावरण, जल, वायु और जीव-जंतुओं की रक्षा के प्रति समाज में जिम्मेदारी एवं जागरूकता विकसित करना।",
    activitiesEn: [
      { title: "Tree Plantation & Care", detail: "Organizing plantation drives with ongoing nurturing and sapling care." },
      { title: "Water Conservation", detail: "Promoting rainwater harvesting and responsible water usage." },
      { title: "Cleanliness & Plastic-Free Drives", detail: "Community cleanliness campaigns and reducing single-use plastics." },
      { title: "River & Pond Care", detail: "Supporting cleanliness and preservation of local rivers, ponds, and natural water bodies." },
      { title: "Animal & Bird Welfare", detail: "Efforts for the care, feeding, and protection of animals and birds." },
      { title: "School Eco-Programs", detail: "Partnering with schools and institutions for environmental education." },
    ],
    activitiesHi: [
      { title: "वृक्षारोपण एवं देखभाल", detail: "वृक्षारोपण एवं पौधों की देखभाल के अभियान।" },
      { title: "जल संरक्षण", detail: "जल संरक्षण एवं वर्षा जल संचयन के प्रति जागरूकता।" },
      { title: "स्वच्छता एवं प्लास्टिक मुक्त अभियान", detail: "स्वच्छता एवं प्लास्टिक मुक्त वातावरण के अभियान।" },
      { title: "नदियों व तालाबों की स्वच्छता", detail: "नदियों, तालाबों और प्राकृतिक जल स्रोतों की स्वच्छता में सहयोग।" },
      { title: "जीव-जंतु संरक्षण", detail: "पशु-पक्षियों के संरक्षण एवं सेवा के प्रयास।" },
      { title: "पर्यावरण शिक्षा", detail: "विद्यालयों एवं सामाजिक संस्थाओं के साथ पर्यावरण अभियान।" },
    ],
    pledgeEn:
      "Protecting nature is not merely an environmental topic—it is our sacred responsibility toward future generations.",
    pledgeHi:
      "प्रकृति की रक्षा करना केवल पर्यावरण का विषय नहीं, बल्कि आने वाली पीढ़ियों के प्रति हमारी जिम्मेदारी है।",
    members: [
      {
        name: "SANGEETA TETARWAL",
        image: "/images/members/sangeeta-tetarwal.jpg",
        subtitle: "DIRECTOR, NEW & RENEWABLE ENERGY DEPT., HARYANA (IAS HARYANA 2013)",
      },
      {
        name: "MANINDER KAUR DWIVEDI",
        image: "/images/members/maninder-kaur-dwivedi.jpg",
        subtitle: "ADDITIONAL SECRETARY, DEPT. OF AGRICULTURE & FARMERS WELFARE, GOVT. OF INDIA (IAS 1995)",
      },
      {
        name: "MANOJ KUMAR AGRAWAL",
        image: "/images/members/manoj-kumar-agrawal.jpg",
        subtitle: "WEST BENGAL CADRE (IAS 1990)",
      },
      {
        name: "SHRI BHUPENDER YADAV",
        image: "/images/members/bhupender-yadav.jpg",
        subtitle: "UNION CABINET MINISTER, ENVIRONMENT, FOREST & CLIMATE CHANGE, GOVT. OF INDIA",
      },
      {
        name: "SHRI KIRTI VARDHAN SINGH",
        image: "/images/members/kirti-vardhan-singh.jpg",
        subtitle: "UNION MINISTER OF STATE, ENVIRONMENT, FOREST & CLIMATE CHANGE, GOVT. OF INDIA",
      },
      {
        name: "NARENDRA BHUSHAN",
        image: "/images/members/narendra-bhushan.jpg",
        subtitle: "SECRETARY, MINISTRY OF ENVIRONMENT, GOVT. OF INDIA (IAS UP 1992)",
      },
      {
        name: "SANTOSH TIWARI",
        image: "/images/members/santosh-tiwari.jpg",
        subtitle: "DIRECTOR GENERAL OF FORESTS & SPECIAL SECRETARY, MINISTRY OF ENVIRONMENT",
      },
      {
        name: "SHRI RAO NARBIR SINGH",
        image: "/images/members/rao-narbir-singh.jpg",
        subtitle: "CABINET MINISTER, ENVIRONMENT, FOREST & WILDLIFE, HARYANA",
      },
      {
        name: "SUDHIR RAJPAL",
        image: "/images/members/sudhir-rajpal-env.jpg",
        subtitle: "ADDITIONAL CHIEF SECRETARY, ENVIRONMENT, FOREST & WILDLIFE, HARYANA (IAS)",
      },
      {
        name: "VIVEK SAXENA",
        image: "/images/members/vivek-saxena.jpg",
        subtitle: "PRINCIPAL CHIEF CONSERVATOR OF FORESTS (PCCF) & CHIEF WILDLIFE WARDEN, HARYANA (IFS)",
      },
      {
        name: "ANURAG RASTOGI",
        image: "/images/members/anurag-rastogi.jpg",
        subtitle: "CHIEF SECRETARY, GOVERNMENT OF HARYANA (IAS)",
      },
      {
        name: "SHEKHAR VIDYARTHI",
        image: "/images/members/shekhar-vidyarthi.jpg",
        subtitle: "CHAIRMAN, HARYANA STATE POLLUTION CONTROL BOARD & DG FIRE SERVICES (IAS 2004)",
      },
    ],
  },
  {
    number: "09",
    slug: "health-medical-assistance",
    icon: "HeartPulse",
    titleEn: "Health & Medical Assistance Cell",
    titleHi: "स्वास्थ्य एवं चिकित्सा सहायता प्रकोष्ठ",
    taglineEn: "Ensuring financial hardship never stands in the way of basic healthcare.",
    taglineHi: "आर्थिक कठिनाई किसी व्यक्ति की स्वास्थ्य सेवा के रास्ते में बाधा न बने।",
    introEn:
      "Good health is the foundation of a dignified life. Through preventive health camps, nutrition awareness, and hospital coordination, this cell bridges healthcare gaps for underserved communities.",
    introHi:
      "स्वस्थ शरीर ही सुखी व सम्मानजनक जीवन का आधार है। निःशुल्क स्वास्थ्य शिविरों, पोषण जागरूकता और अस्पतालों के साथ समन्वय द्वारा यह प्रकोष्ठ जरूरतमंदों तक चिकित्सा सहायता पहुँचाने में सहयोग करता है।",
    objectiveEn:
      "To raise health awareness across society and assist economically weaker individuals in accessing healthcare and medical facilities.",
    objectiveHi:
      "समाज के सभी वर्गों में स्वास्थ्य जागरूकता बढ़ाना तथा आर्थिक रूप से कमजोर लोगों को स्वास्थ्य एवं चिकित्सा सुविधाओं तक पहुँचाने में सहयोग करना।",
    activitiesEn: [
      { title: "Heart Health", detail: "Cardiac care, heart disease awareness, and surgical support coordination." },
      { title: "Cancer Care", detail: "Cancer awareness, early screening, and patient support assistance." },
      { title: "Women's Health", detail: "Gynecology, maternal care, and holistic women's wellness programs." },
      { title: "Child Health", detail: "Pediatrics, neonatal care, and child nutrition awareness." },
      { title: "Mental Health", detail: "Mental wellness, stress relief, and compassionate counseling." },
      { title: "Neurology", detail: "Brain and nervous system care, awareness, and specialist guidance." },
      { title: "Senior Citizen Health", detail: "Geriatric care and dedicated medical support for the elderly." },
      { title: "Rural Health", detail: "Organizing free medical camps and health check-ups in villages." },
      { title: "Ayurveda & Yoga", detail: "Holistic health, preventive lifestyle, Ayurveda, and yoga wellness." },
      { title: "Medical Aid", detail: "Direct medical assistance and hospital coordination for needy patients." },
    ],
    activitiesHi: [
      { title: "हृदय स्वास्थ्य", detail: "हृदय रोग एवं सर्जरी जागरूकता व सहायता समन्वय।" },
      { title: "कैंसर सहायता", detail: "कैंसर जागरूकता एवं मरीज सहायता।" },
      { title: "महिला स्वास्थ्य", detail: "स्त्री रोग एवं महिला स्वास्थ्य कार्यक्रम।" },
      { title: "बाल स्वास्थ्य", detail: "बाल रोग एवं नवजात शिशु देखभाल।" },
      { title: "मानसिक स्वास्थ्य", detail: "मानसिक स्वास्थ्य एवं परामर्श सेवाएँ।" },
      { title: "न्यूरोलॉजी", detail: "मस्तिष्क एवं तंत्रिका रोग जागरूकता व मार्गदर्शन।" },
      { title: "वरिष्ठ नागरिक स्वास्थ्य", detail: "वृद्धावस्था चिकित्सा एवं विशेष देखभाल।" },
      { title: "ग्रामीण स्वास्थ्य", detail: "गाँवों में निःशुल्क चिकित्सा शिविर एवं स्वास्थ्य जाँच।" },
      { title: "आयुर्वेद एवं योग", detail: "समग्र स्वास्थ्य एवं जीवनशैली सुधार।" },
      { title: "चिकित्सा सहायता", detail: "जरूरतमंद मरीजों को उपचार एवं अस्पताल सहायता।" },
    ],
    pledgeEn:
      "Medicine is not merely a profession—it is a noble medium of service to humanity. Our resolve is that no needy person is ever deprived of treatment, guidance, or dignity due to lack of resources.",
    pledgeHi:
      "चिकित्सा केवल व्यवसाय नहीं, मानवता की सेवा का महान माध्यम है। हमारा प्रयास होगा कि धन के अभाव में किसी जरूरतमंद को उपचार, मार्गदर्शन और सम्मान से वंचित न रहना पड़े। ॐ नमो भगवते वासुदेवाय।",
    members: [
      {
        name: "SUDHEER RAJPAL",
        image: "/images/members/sudheer-rajpal.jpg",
        subtitle: "ADDITIONAL CHIEF SECRETARY, HEALTH & FAMILY WELFARE (IAS 1990)",
      },
      {
        name: "DR. NARESH TREHAN",
        image: "/images/members/dr-naresh-trehan.jpg",
        subtitle: "FOUNDER & CHAIRMAN, MEDANTA | CARDIAC & CARDIOTHORACIC SURGERY (PADMA SHRI, PADMA BHUSHAN)",
      },
      {
        name: "DR. DEVI PRASAD SHETTY",
        image: "/images/members/dr-devi-prasad-shetty.jpg",
        subtitle: "FOUNDER, NARAYANA HEALTH | CARDIAC SURGERY (PADMA SHRI, PADMA BHUSHAN)",
      },
      {
        name: "DR. ASHOK SETH",
        image: "/images/members/dr-ashok-seth.jpg",
        subtitle: "CHAIRMAN, FORTIS ESCORTS HEART INSTITUTE | INTERVENTIONAL CARDIOLOGY (PADMA SHRI, PADMA BHUSHAN)",
      },
      {
        name: "DR. T. S. KLER",
        image: "/images/members/dr-ts-kler.jpg",
        subtitle: "CARDIOLOGY & ELECTROPHYSIOLOGY SPECIALIST (PADMA BHUSHAN)",
      },
      {
        name: "DR. SHIV KUMAR SARIN",
        image: "/images/members/dr-shiv-kumar-sarin.jpg",
        subtitle: "DIRECTOR, ILBS, NEW DELHI | LIVER & GASTROENTEROLOGY",
      },
      {
        name: "DR. PANANGIPALLI VENUGOPAL",
        image: "/images/members/dr-panangipalli-venugopal.jpg",
        subtitle: "FORMER HEAD & DIRECTOR, AIIMS | CARDIOTHORACIC SURGERY",
      },
      {
        name: "DR. P. VIJAY ANAND REDDY",
        image: "/images/members/dr-p-vijay-anand-reddy.jpg",
        subtitle: "DIRECTOR, APOLLO CANCER CENTRE, HYDERABAD | ONCOLOGY (PADMA SHRI 2026)",
      },
      {
        name: "DR. K. R. PALANISWAMY",
        image: "/images/members/dr-kr-palaniswamy.jpg",
        subtitle: "SENIOR CONSULTANT, APOLLO HOSPITAL, CHENNAI | GASTROENTEROLOGY (PADMA BHUSHAN 2026)",
      },
      {
        name: "PROF. SHYAM SUNDAR",
        image: "/images/members/prof-shyam-sundar.jpg",
        subtitle: "EMERITUS PROFESSOR, IMS BHU | INFECTIOUS DISEASES (PADMA SHRI 2026)",
      },
      {
        name: "DR. DATTATREYUDU NORI",
        image: "/images/members/dr-dattatreyudu-nori.jpg",
        subtitle: "RADIATION ONCOLOGY SPECIALIST (PADMA BHUSHAN 2026)",
      },
    ],
  },
  {
    number: "10",
    slug: "sanatan-culture",
    icon: "Sun",
    titleEn: "Sanatan Culture, Gita & Sanskar Wing",
    titleHi: "सनातन संस्कृति, गीता एवं संस्कार प्रकोष्ठ",
    taglineEn: "Preserving Sanatan values, Vedic wisdom, and Gita teachings in every home.",
    taglineHi: "हर घर में सनातन संस्कार, वैदिक ज्ञान और श्रीमद्भगवद्गीता के संदेश का प्रसार।",
    introEn:
      "Rooted in our mission of Har Ghar Sanskar, Har Ghar Geeta, this wing promotes Indian cultural heritage, family values, mantra sadhana, and character-building based on the timeless wisdom of the Shrimad Bhagavad Gita.",
    introHi:
      "‘हर घर संस्कार, हर घर गीता’ के संकल्प पर आधारित यह प्रकोष्ठ भारतीय आध्यात्मिक परंपराओं, पारिवारिक संस्कारों, मंत्र साधना और श्रीमद्भगवद्गीता के जीवनोपयोगी ज्ञान के संरक्षण एवं प्रचार-प्रसार हेतु कार्य करता है।",
    objectiveEn:
      "To nurture cultural pride, moral values, and spiritual awareness across families, schools, and communities.",
    objectiveHi:
      "परिवारों, विद्यालयों और समाज में सांस्कृतिक गौरव, नैतिक मूल्यों एवं आध्यात्मिक चेतना का संवर्धन करना।",
    activitiesEn: [
      { title: "Gita Study Circles", detail: "Organizing weekly Bhagavad Gita reading, reflection, and youth discussion sessions." },
      { title: "Sanskar Workshops", detail: "Conducting value-education and character-building sessions for children and families." },
      { title: "Mantra & Bhakti Satsang", detail: "Promoting collective chanting of Om Namo Bhagwate Vasudevaya and devotional gatherings." },
      { title: "Campus Kirtan, Bhajan & Gita Paath", detail: "Organizing bhajan-kirtan, sankirtan, and Shrimad Bhagavad Gita recitation programs in colleges and universities." },
      { title: "Cultural Preservation", detail: "Celebrating traditional festivals and Indian heritage with dignity and social harmony." },
    ],
    activitiesHi: [
      { title: "गीता स्वाध्याय मंडल", detail: "श्रीमद्भगवद्गीता के साप्ताहिक पाठ, चिंतन और युवा संवाद सत्रों का आयोजन।" },
      { title: "संस्कार कार्यशालाएँ", detail: "बच्चों और परिवारों के लिए नैतिक शिक्षा और चरित्र निर्माण कार्यशालाएँ।" },
      { title: "मंत्र एवं भक्ति सत्संग", detail: "ॐ नमो भगवते वासुदेवाय महामंत्र के सामूहिक जप और भक्ति कार्यक्रमों का प्रोत्साहन।" },
      { title: "कॉलेज एवं विश्वविद्यालय में कीर्तन, भजन व गीता पाठ", detail: "महाविद्यालयों और विश्वविद्यालयों में भजन-कीर्तन, संकीर्तन एवं श्रीमद्भगवद्गीता पाठ का आयोजन।" },
      { title: "सांस्कृतिक संरक्षण", detail: "भारतीय पर्वों, परंपराओं और सामाजिक सद्भाव का सम्मानपूर्वक संवर्धन।" },
    ],
    pledgeEn:
      "When values and the wisdom of the Gita enter every home, society naturally moves toward peace, harmony, and strength.",
    pledgeHi:
      "जब प्रत्येक घर में संस्कार और गीता का प्रकाश पहुँचता है, तब समाज स्वतः ही शांति, सद्भाव और शक्ति की ओर अग्रसर होता है।",
    members: [
      {
        name: "SWAMI AVDHESHANAND GIRI JI MAHARAJ",
        image: "/images/members/swami-avdheshanand-giri.jpg",
        subtitle: "ACHARYA MAHAMANDALESHWAR, JUNA AKHADA (HARIHAR ASHRAM, HARIDWAR)",
      },
      {
        name: "SWAMI KAILASHANAND GIRI JI MAHARAJ",
        image: "/images/members/swami-kailashanand-giri.jpg",
        subtitle: "ACHARYA MAHAMANDALESHWAR, SHRI PANCHAYATI AKHADA NIRANJANI",
      },
    ],
  },
  {
    number: "11",
    slug: "education-excellence",
    icon: "GraduationCap",
    titleEn: "Education & Academic Excellence Wing",
    titleHi: "शिक्षा एवं शैक्षणिक उत्कृष्टता प्रकोष्ठ",
    taglineEn: "Connecting universities, educators, and students for value-based learning.",
    taglineHi: "विश्वविद्यालयों, शिक्षकों और विद्यार्थियों को मूल्यपरक एवं आधुनिक शिक्षा से जोड़ना।",
    introEn:
      "Education is the strongest foundation of nation-building. This wing brings together Vice-Chancellors, professors, principals, and teachers to strengthen academic quality, scholarships, mentorship, and ethical leadership among students.",
    introHi:
      "शिक्षा राष्ट्र निर्माण की सबसे मजबूत नींव है। यह प्रकोष्ठ कुलपतियों, प्राध्यापकों, प्रधानाचार्यों और शिक्षकों के मार्गदर्शन में गुणवत्तापूर्ण शिक्षा, छात्रवृत्ति, करियर मार्गदर्शन और नैतिक नेतृत्व को बढ़ावा देता है।",
    objectiveEn:
      "To bridge resource gaps in education and blend modern knowledge with timeless Indian values.",
    objectiveHi:
      "शिक्षा में संसाधनों की कमी को दूर करना और आधुनिक ज्ञान को भारतीय जीवन मूल्यों से जोड़ना।",
    activitiesEn: [
      { title: "Academic Mentorship", detail: "Connecting students with senior professors, educators, and career mentors." },
      { title: "Scholarships & Study Kits", detail: "Supporting deserving and economically modest students with books, fees, and learning tools." },
      { title: "Seminars & Conferences", detail: "Hosting value-based education dialogues in schools, colleges, and universities." },
      { title: "University Kirtan, Bhajan & Gita Paath", detail: "Inviting colleges and universities to host spiritual bhajan-kirtan, sankirtan, and Bhagavad Gita Paath." },
      { title: "Teacher Recognition", detail: "Honouring dedicated teachers and principals shaping future generations." },
    ],
    activitiesHi: [
      { title: "शैक्षणिक मार्गदर्शन", detail: "विद्यार्थियों को वरिष्ठ प्राध्यापकों, शिक्षकों और करियर मार्गदर्शकों से जोड़ना।" },
      { title: "छात्रवृत्ति एवं अध्ययन सामग्री", detail: "मेधावी और जरूरतमंद छात्रों को पुस्तकों, फीस और अध्ययन सामग्री में सहायता।" },
      { title: "सेमिनार एवं संवाद", detail: "विद्यालयों, महाविद्यालयों और विश्वविद्यालयों में मूल्यपरक शिक्षा पर संगोष्ठियाँ।" },
      { title: "कॉलेज/विश्वविद्यालय में कीर्तन एवं गीता पाठ", detail: "शैक्षणिक परिसरों में भजन, कीर्तन और श्रीमद्भगवद्गीता पाठ हेतु ट्रस्ट से सीधा संपर्क।" },
      { title: "शिक्षक सम्मान", detail: "पीढ़ियों का निर्माण करने वाले समर्पित शिक्षकों एवं प्रधानाचार्यों का सम्मान।" },
    ],
    pledgeEn:
      "True education enlightens the intellect while awakening compassion, character, and responsibility.",
    pledgeHi:
      "सच्ची शिक्षा बुद्धि को प्रखर बनाने के साथ-साथ करुणा, चरित्र और कर्तव्यनिष्ठा को भी जागृत करती है।",
    members: [],
  },
  {
    number: "12",
    slug: "farmer-rural-welfare",
    icon: "Leaf",
    titleEn: "Farmer Welfare & Rural Development Wing",
    titleHi: "किसान कल्याण एवं ग्राम विकास प्रकोष्ठ",
    taglineEn: "Honouring our Annadata farmers and building self-reliant rural communities.",
    taglineHi: "अन्नदाता किसानों का सम्मान और आत्मनिर्भर, समृद्ध ग्राम समाज का निर्माण।",
    introEn:
      "Farmers are the backbone of life and national sustenance. This wing works for farmer dignity, natural and sustainable farming awareness, rural education, and connecting rural families with welfare initiatives.",
    introHi:
      "किसान केवल अन्न उत्पादक नहीं, बल्कि जीवन और राष्ट्र के आधार हैं। यह प्रकोष्ठ किसानों के सम्मान, प्राकृतिक व टिकाऊ कृषि जागरूकता, ग्रामीण शिक्षा और ग्राम विकास के लिए कार्य करता है।",
    objectiveEn:
      "To empower farmers and rural households with knowledge, dignity, sustainable practices, and community support.",
    objectiveHi:
      "किसानों और ग्रामीण परिवारों को ज्ञान, सम्मान, टिकाऊ कृषि और सामुदायिक सहयोग से सशक्त बनाना।",
    activitiesEn: [
      { title: "Natural Farming Awareness", detail: "Promoting organic, soil-friendly, and sustainable agricultural practices." },
      { title: "Farmer Recognition", detail: "Honouring progressive farmers and rural innovators." },
      { title: "Rural Youth & Women Support", detail: "Enabling rural self-help groups and livelihood training." },
      { title: "Welfare Scheme Guidance", detail: "Helping rural families access government agricultural and social welfare programs." },
    ],
    activitiesHi: [
      { title: "प्राकृतिक कृषि जागरूकता", detail: "जैविक, भूमि-अनुकूल और टिकाऊ खेती की पद्धतियों का प्रचार-प्रसार।" },
      { title: "किसान सम्मान", detail: "प्रगतिशील किसानों और ग्रामीण नवाचारकर्ताओं का सम्मान।" },
      { title: "ग्रामीण युवा एवं महिला सहयोग", detail: "ग्रामीण स्वयं सहायता समूहों और आजीविका प्रशिक्षण को बढ़ावा।" },
      { title: "योजना मार्गदर्शन", detail: "ग्रामीण परिवारों को कृषि व जनकल्याणकारी योजनाओं की जानकारी से जोड़ना।" },
    ],
    pledgeEn:
      "When the farmer prospers with dignity, the entire nation grows stronger and more resilient.",
    pledgeHi:
      "जब किसान सम्मान के साथ समृद्ध होता है, तब पूरा राष्ट्र सशक्त और आत्मनिर्भर बनता है।",
    members: [],
  },
  {
    number: "13",
    slug: "csr-industry-partnership",
    icon: "Award",
    titleEn: "CSR, Industry & Institutional Partnership Wing",
    titleHi: "सीएसआर, उद्योग एवं संस्थागत सहभागिता प्रकोष्ठ",
    taglineEn: "Channeling corporate responsibility and institutional strength into measurable social impact.",
    taglineHi: "कॉर्पोरेट सामाजिक उत्तरदायित्व (CSR) और संस्थागत शक्ति को सार्थक जनसेवा से जोड़ना।",
    introEn:
      "Meaningful social transformation accelerates when business leaders, industrialists, and institutions partner with transparent grassroots service. This wing structures CSR collaborations in education, healthcare, women empowerment, and rural upliftment.",
    introHi:
      "जब उद्योगपति, व्यापारिक नेतृत्व और संस्थान पारदर्शी जनसेवा से जुड़ते हैं, तो सामाजिक परिवर्तन की गति कई गुना बढ़ जाती है। यह प्रकोष्ठ शिक्षा, स्वास्थ्य, महिला सशक्तिकरण और ग्राम उत्थान में CSR सहभागिता का समन्वय करता है।",
    objectiveEn:
      "To build transparent, accountable, and high-impact CSR and institutional partnerships for public welfare.",
    objectiveHi:
      "जनकल्याण के लिए पारदर्शी, उत्तरदायी और प्रभावी CSR एवं संस्थागत साझेदारियाँ विकसित करना।",
    activitiesEn: [
      { title: "CSR Project Design", detail: "Structuring measurable community programs in education, health, and environment." },
      { title: "Institutional Alliances", detail: "Partnering with universities, hospitals, and corporate foundations." },
      { title: "Impact & Transparency Reports", detail: "Providing clear project documentation, utilization updates, and impact summaries." },
      { title: "Adopt-a-Cause Drives", detail: "Enabling organizations to sponsor medical camps, school kits, or tree plantations." },
    ],
    activitiesHi: [
      { title: "CSR परियोजना निर्माण", detail: "शिक्षा, स्वास्थ्य और पर्यावरण के क्षेत्र में परिणामोन्मुख सामाजिक परियोजनाएँ।" },
      { title: "संस्थागत गठबंधन", detail: "विश्वविद्यालयों, अस्पतालों और कॉर्पोरेट फाउंडेशनों के साथ सहभागिता।" },
      { title: "प्रभाव एवं पारदर्शिता रिपोर्ट", detail: "स्पष्ट दस्तावेजीकरण, उपयोग विवरण और प्रभाव आकलन प्रदान करना।" },
      { title: "सेवा अभियान प्रायोजन", detail: "चिकित्सा शिविर, शिक्षा किट और वृक्षारोपण अभियानों में संस्थागत सहयोग।" },
    ],
    pledgeEn:
      "Prosperity achieves its highest purpose when shared responsibly for the upliftment of society.",
    pledgeHi:
      "संपन्नता की सार्थकता तभी है जब वह समाज के उत्थान और मानव कल्याण में सहभागी बने।",
    members: [],
  },
  {
    number: "14",
    slug: "media-communication",
    icon: "HandHeart",
    titleEn: "Media, Literature & Public Communication Wing",
    titleHi: "मीडिया, साहित्य एवं जनसंचार प्रकोष्ठ",
    taglineEn: "Spreading positive, value-driven stories, spiritual literature, and public awareness.",
    taglineHi: "सकारात्मक पत्रकारिता, आध्यात्मिक साहित्य और जन-जागरूकता संदेशों का प्रसार।",
    introEn:
      "Constructive communication shapes public consciousness. This wing oversees Trust publications, spiritual literature, digital outreach, press coordination, and positive storytelling that highlights real service and human values.",
    introHi:
      "सकारात्मक संवाद समाज की चेतना को दिशा देता है। यह प्रकोष्ठ ट्रस्ट के प्रकाशनों, आध्यात्मिक साहित्य, डिजिटल जनसंचार, प्रेस समन्वय और सेवा कार्यों की प्रेरणादायी कहानियों के प्रसार का कार्य करता है।",
    objectiveEn:
      "To communicate the Trust's spiritual and humanitarian initiatives with dignity, clarity, and global reach.",
    objectiveHi:
      "ट्रस्ट के आध्यात्मिक एवं मानवीय अभियानों को गरिमा, स्पष्टता और वैश्विक पहुँच के साथ जन-जन तक पहुँचाना।",
    activitiesEn: [
      { title: "Trust Publications & Books", detail: "Publishing and distributing Gita-inspired books, booklets, and value literature." },
      { title: "Digital & Social Outreach", detail: "Sharing official messages, festival greetings, and service highlights." },
      { title: "Media & Press Coordination", detail: "Engaging responsible journalists and media platforms for public-interest awareness." },
      { title: "Audio-Visual Storytelling", detail: "Documenting real-world community impact through short films and talks." },
    ],
    activitiesHi: [
      { title: "प्रकाशन एवं साहित्य", detail: "गीता और सनातन मूल्यों पर आधारित पुस्तकों एवं साहित्य का प्रकाशन और वितरण।" },
      { title: "डिजिटल जनसंचार", detail: "आधिकारिक संदेश, पर्व शुभकामनाएँ और सेवा कार्यों की झलकियाँ साझा करना।" },
      { title: "मीडिया समन्वय", detail: "जनहित जागरूकता के लिए जिम्मेदार पत्रकारों और मीडिया मंचों से संवाद।" },
      { title: "दृश्य-श्रव्य प्रलेखन", detail: "लघु वीडियो और संवादों के माध्यम से सेवा प्रभाव का प्रलेखन।" },
    ],
    pledgeEn:
      "Words carry power; we commit our communication to truth, inspiration, and social harmony.",
    pledgeHi:
      "शब्दों में समाज को बदलने की शक्ति है; हमारा संवाद सदैव सत्य, प्रेरणा और सद्भाव को समर्पित रहेगा।",
    members: [],
  },
  {
    number: "15",
    slug: "global-outreach",
    icon: "ShieldCheck",
    titleEn: "Global Outreach & International Chapters Wing",
    titleHi: "वैश्विक प्रसार एवं अंतर्राष्ट्रीय समन्वय प्रकोष्ठ",
    taglineEn: "Uniting the global Indian diaspora and well-wishers in universal human service.",
    taglineHi: "विश्व भर में प्रवासी भारतीयों और मानवता के शुभचिंतकों को सेवा व भक्ति से जोड़ना।",
    introEn:
      "Vasudhaiva Kutumbakam—the world is one family. Inspired by Pujniya Sadhvi Ji's vision of taking the Trust's message beyond borders, this wing connects international well-wishers, cultural ambassadors, and global volunteers.",
    introHi:
      "‘वसुधैव कुटुम्बकम्’ की भावना से प्रेरित यह प्रकोष्ठ पूजनीय साध्वी जी के वैश्विक संकल्प के अनुरूप विश्व के विभिन्न देशों में प्रवासी भारतीयों, सांस्कृतिक दूतों और सेवा-भावी सहयोगियों को जोड़ता है।",
    objectiveEn:
      "To build international chapters, cultural dialogues, and cross-border humanitarian collaboration.",
    objectiveHi:
      "अंतर्राष्ट्रीय इकाइयों, सांस्कृतिक संवाद और वैश्विक मानवीय सहयोग का विस्तार करना।",
    activitiesEn: [
      { title: "International Chapters", detail: "Connecting overseas devotees, professionals, and coordinators with Trust initiatives." },
      { title: "Global Gita & Yoga Dialogues", detail: "Hosting online and international spiritual, yoga, and wellness sessions." },
      { title: "Diaspora Volunteering", detail: "Enabling global Indians to contribute expertise and resources to Indian grassroots cells." },
      { title: "Universal Harmony", detail: "Representing Sanatan values of peace, compassion, and service on global platforms." },
    ],
    activitiesHi: [
      { title: "अंतर्राष्ट्रीय समन्वय", detail: "विदेशों में निवासरत श्रद्धालुओं, पेशेवरों और समन्वयकों को ट्रस्ट से जोड़ना।" },
      { title: "वैश्विक गीता एवं योग संवाद", detail: "ऑनलाइन व अंतर्राष्ट्रीय स्तर पर आध्यात्मिक एवं योग सत्रों का आयोजन।" },
      { title: "प्रवासी सेवा सहभागिता", detail: "विदेश स्थित भारतीयों को भारत के सेवा प्रकोष्ठों में योगदान के अवसर देना।" },
      { title: "विश्व बंधुत्व", detail: "वैश्विक मंचों पर शांति, करुणा और सेवा के सनातन मूल्यों का प्रतिनिधित्व।" },
    ],
    pledgeEn:
      "From every heart to every nation—one mantra, one consciousness, one humanity.",
    pledgeHi:
      "प्रत्येक हृदय से प्रत्येक राष्ट्र तक—एक मंत्र, एक चेतना, एक मानवता।",
    members: [],
  },
  {
    number: "16",
    slug: "public-representatives",
    icon: "Award",
    titleEn: "Public Representatives & Governance Wing",
    titleHi: "जनप्रतिनिधि एवं सुशासन प्रकोष्ठ",
    taglineEn: "Aligning public leadership, policy vision, and civic service with the welfare of every citizen.",
    taglineHi: "जनकल्याण, सुशासन और राष्ट्र निर्माण के लिए जनप्रतिनिधियों एवं नीति-निर्माताओं का समन्वय।",
    introEn:
      "Public representatives and constitutional leaders shape national progress and grassroots welfare. Inspired by our vision of keeping the last citizen at the center of governance, this wing connects public policy dialogue with community upliftment.",
    introHi:
      "जनप्रतिनिधि एवं संवैधानिक नेतृत्व राष्ट्र की प्रगति और अंतिम व्यक्ति तक जनकल्याण पहुँचाने की मुख्य धुरी हैं। सुशासन, पारदर्शिता और राष्ट्रहित की भावना के साथ यह प्रकोष्ठ समाज और नीति-निर्माण के बीच सेतु का कार्य करता है।",
    objectiveEn:
      "To encourage citizen-centric governance, civic responsibility, and collaborative public welfare initiatives.",
    objectiveHi:
      "जन-केंद्रित सुशासन, नागरिक उत्तरदायित्व और सहयोगात्मक जनकल्याण अभियानों को प्रोत्साहित करना।",
    activitiesEn: [
      { title: "Public Welfare Dialogue", detail: "Connecting grassroots social needs with constructive civic and policy initiatives." },
      { title: "Antyodaya Outreach", detail: "Ensuring welfare awareness reaches farmers, youth, women, and underserved families." },
      { title: "Civic & Nation-Building Forums", detail: "Hosting value-driven dialogues on ethics, governance, and social harmony." },
      { title: "Community Development Drives", detail: "Supporting local sanitation, education, health, and public infrastructure awareness." },
    ],
    activitiesHi: [
      { title: "जनकल्याण संवाद", detail: "जमीनी सामाजिक आवश्यकताओं को रचनात्मक नीति और नागरिक पहल से जोड़ना।" },
      { title: "अंत्योदय संपर्क", detail: "किसान, युवा, महिला और जरूरतमंद परिवारों तक जनकल्याण योजनाओं की जागरूकता पहुँचाना।" },
      { title: "सुशासन एवं राष्ट्र-निर्माण मंच", detail: "नैतिकता, सुशासन और सामाजिक सद्भाव पर मूल्यपरक संगोष्ठियाँ।" },
      { title: "सामुदायिक विकास अभियान", detail: "स्वच्छता, शिक्षा, स्वास्थ्य और जन-सुविधा जागरूकता कार्यक्रम।" },
    ],
    pledgeEn:
      "May governance always remain a sacred medium of public service, compassion, and nation-building.",
    pledgeHi:
      "सत्ता और नेतृत्व सदैव जनसेवा, करुणा और राष्ट्र निर्माण का पवित्र माध्यम बने रहें।",
    members: [
      {
        name: "SHRI NARENDRA MODI",
        image: "/images/members/pm-narendra-modi.jpg",
        subtitle: "HON'BLE PRIME MINISTER OF INDIA",
      },
      {
        name: "SHRI AMIT SHAH",
        image: "/images/members/amit-shah.jpg",
        subtitle: "HON'BLE UNION MINISTER OF HOME AFFAIRS & COOPERATION",
      },
      {
        name: "SHRI RAJNATH SINGH",
        image: "/images/members/rajnath-singh.jpg",
        subtitle: "HON'BLE UNION MINISTER OF DEFENCE",
      },
      {
        name: "SHRI YOGI ADITYANATH",
        image: "/images/members/yogi-adityanath.jpg",
        subtitle: "HON'BLE CHIEF MINISTER OF UTTAR PRADESH",
      },
      {
        name: "SHRI NAYAB SINGH SAINI",
        image: "/images/members/nayab-singh-saini.jpg",
        subtitle: "HON'BLE CHIEF MINISTER OF HARYANA",
      },
    ],
  },
  {
    number: "17",
    slug: "national-social-service",
    icon: "HandHeart",
    titleEn: "National Social Service & Humanitarian Leadership Wing",
    titleHi: "राष्ट्रीय समाजसेवी एवं मानव सेवा प्रकोष्ठ",
    taglineEn: "Celebrating India's changemakers and uniting social workers across every state for human dignity.",
    taglineHi: "भारत के प्रतिष्ठित समाजसेवियों की प्रेरणा से शिक्षा, स्वास्थ्य, पर्यावरण और मानव सेवा का राष्ट्रीय नेटवर्क।",
    introEn:
      "This wing honors the spirit of India's renowned humanitarians, social reformers, and grassroots changemakers across child welfare, education, women empowerment, healthcare, rural upliftment, environment, and human dignity—while inviting dedicated citizens across states to join our national seva network.",
    introHi:
      "यह प्रकोष्ठ शिक्षा, महिला सशक्तिकरण, बाल संरक्षण, स्वास्थ्य, ग्रामीण विकास, जल-पर्यावरण संरक्षण, स्वच्छता और मानवाधिकार के क्षेत्र में उल्लेखनीय योगदान देने वाले भारत के प्रतिष्ठित समाजसेवियों से प्रेरणा लेता है और देश के विभिन्न राज्यों के समर्पित समाजसेवियों को एक राष्ट्रीय मंच से जोड़ता है।",
    objectiveEn:
      "To build a nationwide social service network inspired by exemplary humanitarian leadership across India.",
    objectiveHi:
      "भारत के विभिन्न राज्यों के वास्तविक समाजसेवियों, शिक्षाविदों, चिकित्सकों, किसानों और पर्यावरण कार्यकर्ताओं को राष्ट्रीय मानव सेवा नेटवर्क से जोड़ना।",
    activitiesEn: [
      { title: "Child & Education Seva", detail: "Child rights, protection, and education support for underprivileged children." },
      { title: "Women Welfare", detail: "Women safety, dignity, education, and self-reliance initiatives." },
      { title: "Healthcare Service", detail: "Rural medical outreach, health camps, and hospital coordination." },
      { title: "Rural Development", detail: "Uplifting farmers, villages, and grassroots self-help initiatives." },
      { title: "Environmental Conservation", detail: "Water conservation, river rejuvenation, tree plantation, and nature care." },
      { title: "Human Rights & Dignity", detail: "Social equality, sanitation workers' dignity, and humanitarian advocacy." },
      { title: "Disaster & Relief Seva", detail: "Clothing, ration, and emergency relief for distressed families." },
      { title: "Social Entrepreneurship", detail: "Clean energy, livelihoods, and self-employment models for rural communities." },
    ],
    activitiesHi: [
      { title: "बाल एवं शिक्षा सेवा", detail: "बाल अधिकार, बाल संरक्षण और वंचित बच्चों की शिक्षा।" },
      { title: "महिला कल्याण", detail: "महिला सुरक्षा, सम्मान और आत्मनिर्भरता।" },
      { title: "स्वास्थ्य सेवा", detail: "ग्रामीण चिकित्सा शिविर एवं स्वास्थ्य सहायता।" },
      { title: "ग्रामीण विकास", detail: "किसानों और गाँवों का समग्र उत्थान।" },
      { title: "पर्यावरण संरक्षण", detail: "जल संरक्षण, नदी पुनर्जीवन, वन एवं प्रकृति सेवा।" },
      { title: "मानवाधिकार एवं गरिमा", detail: "सामाजिक समानता और मानवीय गरिमा का संरक्षण।" },
      { title: "आपदा एवं राहत सेवा", detail: "संकट के समय जरूरतमंदों को त्वरित सहायता।" },
      { title: "सामाजिक उद्यमिता", detail: "स्वच्छ ऊर्जा, रोजगार एवं स्वरोजगार।" },
    ],
    pledgeEn:
      "Inspired by selfless humanitarians across India, we pledge to make compassionate service a living movement in every district.",
    pledgeHi:
      "भारत के महान समाजसेवियों के सेवा भाव से प्रेरित होकर हम प्रत्येक क्षेत्र में मानवता और करुणा के इस अभियान को आगे बढ़ाने का संकल्प लेते हैं।",
    disclaimerEn:
      "Inspirational Public Profiles: The distinguished social workers featured below are showcased purely as inspirational changemakers. They are not presented as members, patrons, advisors, or official office-bearers of Namo Bhagwate Vasudevaya Trust.",
    disclaimerHi:
      "प्रेरणादायी परिचय (सूचनात्मक): नीचे प्रदर्शित प्रतिष्ठित समाजसेवी व्यक्तित्व केवल जन-प्रेरणा के लिए प्रस्तुत किए गए हैं; इन्हें बिना औपचारिक सहमति के ट्रस्ट का आधिकारिक सदस्य, संरक्षक या पदाधिकारी नहीं माना जाए।",
    members: [
      {
        name: "KAILASH SATYARTHI",
        image: "/images/members/kailash-satyarthi.jpg",
        subtitle: "NOBEL PEACE LAUREATE • FOUNDER, BACHPAN BACHAO ANDOLAN (CHILD RIGHTS)",
      },
      {
        name: "SUDHA MURTY",
        image: "/images/members/sudha-murty.jpg",
        subtitle: "PADMA BHUSHAN • PHILANTHROPIST & AUTHOR (EDUCATION & WOMEN WELFARE)",
      },
      {
        name: "ANSHU GUPTA",
        image: "/images/members/anshu-gupta.jpg",
        subtitle: "RAMON MAGSAYSAY AWARDEE • FOUNDER, GOONJ (RURAL & DISASTER RELIEF)",
      },
      {
        name: "DR. BEZWADA WILSON",
        image: "/images/members/bezwada-wilson.jpg",
        subtitle: "RAMON MAGSAYSAY AWARDEE • FOUNDER, SAFAI KARMACHARI ANDOLAN",
      },
      {
        name: "DR. S. G. SUSHEELAMMA",
        image: "/images/members/sw-susheelamma.jpg",
        subtitle: "PADMA SHRI 2026 • FOUNDER PRESIDENT, SUMANGALI SEVA ASHRAM",
      },
      {
        name: "DR. RAJENDRA SINGH",
        image: "/images/members/rajendra-singh.jpg",
        subtitle: "WATERMAN OF INDIA • RAMON MAGSAYSAY & STOCKHOLM WATER PRIZE",
      },
      {
        name: "DR. PRAKASH AMTE",
        image: "/images/members/prakash-amte.jpg",
        subtitle: "PADMA SHRI & RAMON MAGSAYSAY • LOK BIRADARI PRAKALP (TRIBAL SEVA)",
      },
      {
        name: "DR. HARISH HANDE",
        image: "/images/members/harish-hande.jpg",
        subtitle: "RAMON MAGSAYSAY AWARDEE • FOUNDER, SELCO (CLEAN ENERGY & LIVELIHOODS)",
      },
      {
        name: "VANDANA SHIVA",
        image: "/images/members/sw-vandana-shiva.jpg",
        subtitle: "RIGHT LIVELIHOOD AWARDEE • FOUNDER, NAVDANYA (BIODIVERSITY & ORGANIC FARMING)",
      },
      {
        name: "MEDHA PATKAR",
        image: "/images/members/sw-medha-patkar.jpg",
        subtitle: "GOLDMAN ENVIRONMENTAL PRIZE • NARMADA BACHAO ANDOLAN",
      },
      {
        name: "ELA BHATT",
        image: "/images/members/sw-ela-bhatt.jpg",
        subtitle: "RIGHT LIVELIHOOD AWARDEE • FOUNDER, SEWA (WOMEN'S LIVELIHOODS)",
      },
      {
        name: "RADHA BHATT",
        image: "/images/members/sw-radha-bhatt.jpg",
        subtitle: "PADMA SHRI 2025 • LAKSHMI ASHRAM, KAUSANI (WOMEN & RURAL UPLIFTMENT)",
      },
      {
        name: "BHAGAT PURAN SINGH",
        image: "/images/members/sw-bhagat-puran-singh.jpg",
        subtitle: "FOUNDER, PINGALWARA AMRITSAR (SELFLESS HUMANITARIAN SERVICE)",
      },
      {
        name: "DR. INDERJIT KAUR",
        image: "/images/members/sw-inderjit-kaur.jpg",
        subtitle: "PADMA BHUSHAN 2008 • PATRON-PRESIDENT, ALL INDIA PINGALWARA SOCIETY",
      },
      {
        name: "SNEHA MISHRA",
        image: "/images/members/sw-sneha-mishra.jpg",
        subtitle: "AAINA, ODISHA (WOMEN, CHILDREN & DISABILITY RIGHTS)",
      },
      {
        name: "SHAHEEN MISTRI",
        image: "/images/members/sw-shaheen-mistri.jpg",
        subtitle: "FOUNDER, TEACH FOR INDIA & AKANKSHA FOUNDATION (EDUCATION)",
      },
      {
        name: "AFROZ SHAH",
        image: "/images/members/sw-afroz-shah.jpg",
        subtitle: "UN CHAMPIONS OF THE EARTH • VERSOVA BEACH CLEANUP MOVEMENT",
      },
      {
        name: "ARUNACHALAM MURUGANANTHAM",
        image: "/images/members/sw-arunachalam-muruganantham.jpg",
        subtitle: "PADMA SHRI • JAYAASHREE INDUSTRIES (WOMEN HEALTH & HYGIENE)",
      },
      {
        name: "GURVINDER SINGH",
        image: "/images/members/sw-gurvinder-singh.jpg",
        subtitle: "PADMA SHRI 2024 • BAL GOPAL DHAM, SIRSA (HUMANITARIAN CARE)",
      },
      {
        name: "DR. BHIM SINGH BHAVESH",
        image: "/images/members/sw-bhim-singh-bhavesh.jpg",
        subtitle: "PADMA SHRI 2025 • NAI AASHA, BIHAR (COMMUNITY UPLIFTMENT)",
      },
      {
        name: "CHAMI MURMU",
        image: "/images/members/sw-chami-murmu.jpg",
        subtitle: "PADMA SHRI 2024 • JHARKHAND (FOREST CONSERVATION & WOMEN EMPOWERMENT)",
      },
      {
        name: "CHAITRAM DEVCHAND PAWAR",
        image: "/images/members/sw-chaitram-pawar.jpg",
        subtitle: "PADMA SHRI 2025 • MAHARASHTRA (TRIBAL & FOREST CONSERVATION)",
      },
      {
        name: "LIBIA LOBO SARDESAI",
        image: "/images/members/sw-libia-lobo-sardesai.jpg",
        subtitle: "PADMA SHRI 2025 • GOA (WOMEN'S COOPERATIVE & SOCIAL RIGHTS)",
      },
      {
        name: "DUKHU MAJHI",
        image: "/images/members/sw-dukhu-majhi.jpg",
        subtitle: "PADMA SHRI 2024 • WEST BENGAL (TREE PLANTATION & ENVIRONMENT)",
      },
      {
        name: "BUDHRI TATI",
        image: "/images/members/sw-budhri-tati.jpg",
        subtitle: "PADMA SHRI 2026 • CHHATTISGARH (TRIBAL GIRLS EDUCATION)",
      },
      {
        name: "DR. SUNITA GODBOLE",
        image: "/images/members/sw-sunita-godbole.jpg",
        subtitle: "PADMA SHRI 2026 • CHHATTISGARH & MAHARASHTRA (TRIBAL HEALTHCARE)",
      },
      {
        name: "DR. RAJNIKANT",
        image: "/images/members/sw-rajnikant.jpg",
        subtitle: "PADMA SHRI 2019 • HUMAN WELFARE ASSOCIATION, VARANASI",
      },
      {
        name: "DR. H. SUDARSHAN",
        image: "/images/members/sw-h-sudarshan.jpg",
        subtitle: "PADMA SHRI & RIGHT LIVELIHOOD • VGKK & KARUNA TRUST, KARNATAKA",
      },
      {
        name: "PRITI PATKAR",
        image: "/images/members/sw-priti-patkar.jpg",
        subtitle: "FOUNDER & DIRECTOR, PRERANA MUMBAI (CHILD PROTECTION)",
      },
      {
        name: "BHARTI THAKUR",
        image: "/images/members/sw-bharti-thakur.jpg",
        subtitle: "NARMADA TRIBAL EDUCATION & SOCIAL SERVICE, KHARGONE (MP)",
      },
      {
        name: "SHYAMA TANWAR",
        image: "/images/members/sw-shyama-tanwar.jpg",
        subtitle: "SECRETARY, SAMBHALI TRUST, JODHPUR (WOMEN SKILL & EMPOWERMENT)",
      },
      {
        name: "GEETABEN RAKESHBHAI PARAGI",
        image: "/images/members/sw-geetaben-paragi.jpg",
        subtitle: "EKTA MAHILA SANGATHAN, GUJARAT (RURAL WOMEN RIGHTS)",
      },
      {
        name: "SHARDABEN",
        image: "/images/members/sw-shardaben.jpg",
        subtitle: "WADIYA VILLAGE COMMUNITY CHILD PROTECTION INITIATIVE",
      },
      {
        name: "SISTER SUDHA VARGHESE",
        image: "/images/members/sw-sudha-varghese.jpg",
        subtitle: "PADMA SHRI • FOUNDER, NARI GUNJAN (GIRLS EDUCATION & JUSTICE)",
      },
      {
        name: "SNEHAL JOSHI",
        image: "/images/members/sw-snehal-joshi.jpg",
        subtitle: "JANMASTHAN HOSPITAL, WEST CHAMPARAN (RURAL HEALTHCARE)",
      },
    ],
  },
];

export const TRANSPARENCY_CHARTER = {
  titleEn: "Our Transparency & Accountability Charter",
  titleHi: "हमारा पारदर्शिता एवं उत्तरदायित्व संकल्प",
  subtitleEn:
    "Guiding every National Service Cell with honesty, dignity, and lawful responsibility.",
  subtitleHi:
    "सेवा का भाव, ईमानदारी और व्यावहारिक सहयोग — हर प्रकोष्ठ का आधार।",
  pointsEn: [
    "All assistance is extended based on genuine need and the Trust's available resources.",
    "Donations and support funds are utilized strictly for declared social and charitable objectives.",
    "The privacy, safety, and personal dignity of every beneficiary are respected at all times.",
    "Legal guidance is facilitated through qualified, registered advocates.",
    "The Trust operates strictly within its capacity, registered objectives, and applicable laws.",
  ],
  pointsHi: [
    "सहायता वास्तविक जरूरत और ट्रस्ट के उपलब्ध संसाधनों के आधार पर दी जाएगी।",
    "दान और सहायता राशि का उपयोग केवल घोषित सामाजिक व धर्मार्थ उद्देश्यों के लिए किया जाएगा।",
    "जरूरतमंद व्यक्तियों की निजता, सुरक्षा और गरिमा का सदैव सम्मान किया जाएगा।",
    "कानूनी मामलों में योग्य एवं पंजीकृत अधिवक्ताओं के माध्यम से ही मार्गदर्शन दिया जाएगा।",
    "ट्रस्ट अपनी उपलब्ध क्षमता, पंजीकृत उद्देश्यों और वैधानिक अधिकारों के अंतर्गत ही सेवाएँ प्रदान करेगा।",
  ],
};

export function findServiceCell(slug: string): ServiceCell | undefined {
  return SERVICE_CELLS.find((cell) => cell.slug === slug);
}
