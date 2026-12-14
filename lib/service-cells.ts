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
      { title: "Free Health Check-Up Camps", detail: "Organizing general health screening camps in underserved urban and rural areas." },
      { title: "Eye Care & Awareness", detail: "Conducting eye check-up camps and preventive health awareness drives." },
      { title: "Blood Donation Camps", detail: "Coordinating voluntary blood donation drives with licensed blood banks." },
      { title: "Patient Support", detail: "Facilitating medical assistance for needy patients within available resources." },
      { title: "Maternal, Child & Elder Health", detail: "Focused health and nutrition awareness for women, children, and senior citizens." },
      { title: "Government Health Scheme Guidance", detail: "Helping needy families learn about and access available public health schemes." },
    ],
    activitiesHi: [
      { title: "निःशुल्क स्वास्थ्य जाँच शिविर", detail: "जरूरतमंद क्षेत्रों में निःशुल्क स्वास्थ्य जाँच शिविर।" },
      { title: "नेत्र जाँच एवं जागरूकता", detail: "नेत्र जाँच एवं स्वास्थ्य जागरूकता अभियान।" },
      { title: "रक्तदान शिविर", detail: "रक्तदान शिविरों का आयोजन।" },
      { title: "चिकित्सा सहायता एवं अस्पताल समन्वय", detail: "जरूरतमंद मरीजों को चिकित्सा सहायता व चिकित्सकों से सहयोगात्मक कार्यक्रम।" },
      { title: "महिला, बाल एवं वृद्ध स्वास्थ्य", detail: "महिलाओं, बच्चों एवं बुजुर्गों के स्वास्थ्य और पोषण पर विशेष जागरूकता।" },
      { title: "सरकारी स्वास्थ्य योजनाओं की जानकारी", detail: "जरूरतमंद लोगों को उपलब्ध सरकारी स्वास्थ्य योजनाओं की जानकारी देना।" },
    ],
    pledgeEn:
      "Financial hardship must never become a barrier to essential healthcare. Every person in need deserves support to reach proper medical care.",
    pledgeHi:
      "आर्थिक कठिनाई किसी व्यक्ति की स्वास्थ्य संबंधी जरूरतों के रास्ते में बाधा न बने। हर जरूरतमंद को उचित चिकित्सा सहायता तक पहुँचने में सहयोग मिले।",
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
