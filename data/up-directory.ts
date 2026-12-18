export interface UpOfficialProfile {
  name: string;
  nameHi: string;
  designation: string;
  designationHi: string;
  category: "constitutional" | "ias" | "ips";
  service?: string;
  office: string;
  officeHi: string;
  responsibilities: string;
  responsibilitiesHi: string;
  image?: string;
  officialUrl: string;
}

export interface CabinetMinister {
  name: string;
  nameHi: string;
  portfolio: string;
  portfolioHi: string;
}

export interface UpDistrict {
  name: string;
  nameHi: string;
  division: string;
  divisionHi: string;
  dmNote?: string;
  dmNoteHi?: string;
  portalUrl: string;
}

export const UP_LEADERSHIP_PROFILES: UpOfficialProfile[] = [
  {
    name: "Smt. Anandiben Patel",
    nameHi: "श्रीमती आनंदीबेन पटेल",
    designation: "Governor of Uttar Pradesh",
    designationHi: "राज्यपाल, उत्तर प्रदेश",
    category: "constitutional",
    office: "Raj Bhavan, Lucknow",
    officeHi: "राजभवन, लखनऊ",
    responsibilities: "Constitutional Head of the State of Uttar Pradesh.",
    responsibilitiesHi: "राज्य की संवैधानिक प्रमुख।",
    image: "/images/members/anandiben-patel.jpg",
    officialUrl: "https://upgovernor.gov.in/",
  },
  {
    name: "Shri Yogi Adityanath",
    nameHi: "योगी आदित्यनाथ",
    designation: "Chief Minister of Uttar Pradesh",
    designationHi: "मुख्यमंत्री, उत्तर प्रदेश",
    category: "constitutional",
    office: "Chief Minister's Office, Lok Bhavan, Lucknow",
    officeHi: "मुख्यमंत्री कार्यालय, लोक भवन, लखनऊ",
    responsibilities:
      "Home, Personnel, Appointments, Revenue, General Administration & departments under the Hon'ble Chief Minister.",
    responsibilitiesHi:
      "गृह, कार्मिक, नियुक्ति, राजस्व, सामान्य प्रशासन सहित मुख्यमंत्री के अधीन विभाग।",
    image: "/images/members/yogi-adityanath.jpg",
    officialUrl: "https://upcmo.up.nic.in/",
  },
  {
    name: "Shri Keshav Prasad Maurya",
    nameHi: "केशव प्रसाद मौर्य",
    designation: "Deputy Chief Minister of Uttar Pradesh",
    designationHi: "उपमुख्यमंत्री, उत्तर प्रदेश",
    category: "constitutional",
    office: "Lok Bhavan, Lucknow",
    officeHi: "लोक भवन, लखनऊ",
    responsibilities:
      "Rural Development, Samagra Gram Vikas, Rural Engineering, Food Processing & allotted departments.",
    responsibilitiesHi:
      "ग्राम्य विकास, समग्र ग्राम विकास, ग्रामीण अभियंत्रण, खाद्य प्रसंस्करण एवं अन्य आवंटित विभाग।",
    image: "/images/members/keshav-prasad-maurya.jpg",
    officialUrl: "https://upcmo.up.nic.in/",
  },
  {
    name: "Shri Brajesh Pathak",
    nameHi: "ब्रजेश पाठक",
    designation: "Deputy Chief Minister of Uttar Pradesh",
    designationHi: "उपमुख्यमंत्री, उत्तर प्रदेश",
    category: "constitutional",
    office: "Lok Bhavan, Lucknow",
    officeHi: "लोक भवन, लखनऊ",
    responsibilities:
      "Medical Education, Medical & Health, Family Welfare, Maternal & Child Welfare.",
    responsibilitiesHi:
      "चिकित्सा शिक्षा, चिकित्सा एवं स्वास्थ्य, परिवार कल्याण, मातृ एवं शिशु कल्याण।",
    image: "/images/members/brajesh-pathak.jpg",
    officialUrl: "https://upcmo.up.nic.in/",
  },
  {
    name: "Shri S. P. Goyal (Shashi Prakash Goyal)",
    nameHi: "एस. पी. गोयल (शशि प्रकाश गोयल)",
    designation: "Chief Secretary, Government of Uttar Pradesh",
    designationHi: "मुख्य सचिव, उत्तर प्रदेश शासन",
    category: "ias",
    service: "Indian Administrative Service (IAS)",
    office: "Lok Bhavan, Lucknow",
    officeHi: "लोक भवन, लखनऊ",
    responsibilities:
      "Inter-departmental administrative coordination and executive administration of the State Government.",
    responsibilitiesHi:
      "राज्य के प्रशासनिक विभागों के बीच समन्वय और शासन के कार्यों का संचालन।",
    officialUrl: "https://up.gov.in/",
  },
  {
    name: "Shri Sanjay Prasad",
    nameHi: "संजय प्रसाद",
    designation: "Additional Chief Secretary, Information & Public Relations",
    designationHi: "अपर मुख्य सचिव, सूचना एवं जनसम्पर्क विभाग",
    category: "ias",
    service: "Indian Administrative Service (IAS)",
    office: "Information & Public Relations Dept., Lucknow",
    officeHi: "सूचना एवं जनसम्पर्क विभाग, लखनऊ",
    responsibilities:
      "Dissemination of government policies, public welfare schemes, and official public communication.",
    responsibilitiesHi:
      "सरकार की नीतियों, योजनाओं और सार्वजनिक सूचनाओं का प्रचार-प्रसार।",
    officialUrl: "https://information.up.gov.in/",
  },
  {
    name: "Shri Rajeev Krishna",
    nameHi: "राजीव कृष्णा",
    designation: "Director General of Police (DGP), Uttar Pradesh",
    designationHi: "पुलिस महानिदेशक (DGP), उत्तर प्रदेश",
    category: "ips",
    service: "Indian Police Service (IPS), 1991 Batch",
    office: "UP Police Headquarters, Lucknow",
    officeHi: "पुलिस मुख्यालय, लखनऊ",
    responsibilities:
      "Leadership of law & order, police administration, crime control, and state security.",
    responsibilitiesHi:
      "राज्य में कानून-व्यवस्था, पुलिस प्रशासन, अपराध नियंत्रण और सुरक्षा व्यवस्था का नेतृत्व।",
    officialUrl: "https://uppolice.gov.in/",
  },
];

export const UP_CABINET_MINISTERS: CabinetMinister[] = [
  {
    name: "Suresh Kumar Khanna",
    nameHi: "सुरेश कुमार खन्ना",
    portfolio: "Finance & Parliamentary Affairs",
    portfolioHi: "वित्त एवं संसदीय कार्य",
  },
  {
    name: "Surya Pratap Shahi",
    nameHi: "सूर्य प्रताप शाही",
    portfolio: "Agriculture, Agricultural Education & Research",
    portfolioHi: "कृषि, कृषि शिक्षा एवं कृषि अनुसंधान",
  },
  {
    name: "Swatantra Dev Singh",
    nameHi: "स्वतंत्र देव सिंह",
    portfolio: "Jal Shakti & Flood Control",
    portfolioHi: "जल शक्ति एवं बाढ़ नियंत्रण",
  },
  {
    name: "Baby Rani Maurya",
    nameHi: "बेबी रानी मौर्य",
    portfolio: "Women Welfare, Child Development & Nutrition",
    portfolioHi: "महिला कल्याण, बाल विकास एवं पोषण",
  },
  {
    name: "Laxmi Narayan Chaudhary",
    nameHi: "लक्ष्मी नारायण चौधरी",
    portfolio: "Sugarcane Development & Sugar Industry",
    portfolioHi: "गन्ना विकास एवं चीनी उद्योग",
  },
  {
    name: "Jaiveer Singh",
    nameHi: "जयवीर सिंह",
    portfolio: "Tourism & Culture",
    portfolioHi: "पर्यटन एवं संस्कृति",
  },
  {
    name: "Dharampal Singh",
    nameHi: "धर्मपाल सिंह",
    portfolio: "Animal Husbandry & Dairy Development",
    portfolioHi: "पशुधन एवं डेयरी विकास",
  },
  {
    name: "Nand Gopal Gupta 'Nandi'",
    nameHi: "नंद गोपाल गुप्ता ‘नंदी’",
    portfolio: "Industrial Development, Export Promotion & Investment",
    portfolioHi: "औद्योगिक विकास, निर्यात प्रोत्साहन एवं निवेश",
  },
  {
    name: "Anil Rajbhar",
    nameHi: "अनिल राजभर",
    portfolio: "Labour & Employment",
    portfolioHi: "श्रम एवं रोजगार",
  },
  {
    name: "Rakesh Sachan",
    nameHi: "राकेश सचान",
    portfolio: "Khadi, Village Industries, Handloom & Textiles",
    portfolioHi: "खादी, ग्रामोद्योग, हथकरघा एवं वस्त्र उद्योग",
  },
  {
    name: "Arvind Kumar Sharma",
    nameHi: "अरविंद कुमार शर्मा",
    portfolio: "Urban Development & Energy",
    portfolioHi: "नगर विकास एवं ऊर्जा",
  },
  {
    name: "Yogendra Upadhyaya",
    nameHi: "योगेंद्र उपाध्याय",
    portfolio: "Higher Education, Science & Technology",
    portfolioHi: "उच्च शिक्षा, विज्ञान एवं प्रौद्योगिकी",
  },
  {
    name: "Ashish Patel",
    nameHi: "आशीष पटेल",
    portfolio: "Technical Education & Consumer Protection",
    portfolioHi: "प्राविधिक शिक्षा एवं उपभोक्ता संरक्षण",
  },
  {
    name: "Sanjay Nishad",
    nameHi: "संजय निषाद",
    portfolio: "Fisheries Department",
    portfolioHi: "मत्स्य विभाग",
  },
];

export const UP_POLICE_HIERARCHY = [
  { code: "DGP", titleEn: "Director General of Police", titleHi: "पुलिस महानिदेशक" },
  { code: "ADG", titleEn: "Additional Director General of Police", titleHi: "अपर पुलिस महानिदेशक" },
  { code: "IG", titleEn: "Inspector General of Police", titleHi: "पुलिस महानिरीक्षक" },
  { code: "DIG", titleEn: "Deputy Inspector General of Police", titleHi: "पुलिस उपमहानिरीक्षक" },
  { code: "SSP / SP", titleEn: "Senior Superintendent / Superintendent of Police", titleHi: "वरिष्ठ पुलिस अधीक्षक / पुलिस अधीक्षक" },
  { code: "Addl. SP", titleEn: "Additional Superintendent of Police", titleHi: "अपर पुलिस अधीक्षक" },
  { code: "CO / ACP", titleEn: "Circle Officer / Assistant Commissioner of Police", titleHi: "क्षेत्राधिकारी / सहायक पुलिस आयुक्त" },
  { code: "SHO", titleEn: "Station House Officer", titleHi: "थाना प्रभारी" },
];

export const UP_DIVISIONS = [
  { id: 1, name: "Agra", nameHi: "आगरा" },
  { id: 2, name: "Aligarh", nameHi: "अलीगढ़" },
  { id: 3, name: "Ayodhya", nameHi: "अयोध्या" },
  { id: 4, name: "Azamgarh", nameHi: "आजमगढ़" },
  { id: 5, name: "Bareilly", nameHi: "बरेली" },
  { id: 6, name: "Basti", nameHi: "बस्ती" },
  { id: 7, name: "Chitrakoot Dham", nameHi: "चित्रकूट धाम" },
  { id: 8, name: "Devipatan", nameHi: "देवीपाटन" },
  { id: 9, name: "Gorakhpur", nameHi: "गोरखपुर" },
  { id: 10, name: "Jhansi", nameHi: "झांसी" },
  { id: 11, name: "Kanpur", nameHi: "कानपुर" },
  { id: 12, name: "Lucknow", nameHi: "लखनऊ" },
  { id: 13, name: "Meerut", nameHi: "मेरठ" },
  { id: 14, name: "Mirzapur", nameHi: "मिर्जापुर" },
  { id: 15, name: "Moradabad", nameHi: "मुरादाबाद" },
  { id: 16, name: "Prayagraj", nameHi: "प्रयागराज" },
  { id: 17, name: "Saharanpur", nameHi: "सहारनपुर" },
  { id: 18, name: "Varanasi", nameHi: "वाराणसी" },
];

export interface UpDistrictOfficer {
  name: string;
  nameHi: string;
  district: string;
  districtHi: string;
  designation: string;
  designationHi: string;
  cadreOrBatch: string;
  type: "dm" | "police";
  image: string;
}

export const UP_DISTRICT_OFFICERS: UpDistrictOfficer[] = [
  {
    name: "Shri Manish Kumar Verma",
    nameHi: "मनीष कुमार वर्मा",
    district: "Prayagraj",
    districtHi: "प्रयागराज",
    designation: "District Magistrate (DM)",
    designationHi: "जिलाधिकारी (DM)",
    cadreOrBatch: "IAS 2011 Batch",
    type: "dm",
    image: "/images/members/up-manish-kumar-verma.jpg",
  },
  {
    name: "Shri Ravindra Kumar",
    nameHi: "रविंद्र कुमार",
    district: "Azamgarh",
    districtHi: "आजमगढ़",
    designation: "District Magistrate (DM)",
    designationHi: "जिलाधिकारी (DM)",
    cadreOrBatch: "IAS 2011 Batch",
    type: "dm",
    image: "/images/members/up-ravindra-kumar.jpg",
  },
  {
    name: "Shri Abhishek Goyal",
    nameHi: "अभिषेक गोयल",
    district: "Hamirpur",
    districtHi: "हमीरपुर",
    designation: "District Magistrate (DM)",
    designationHi: "जिलाधिकारी (DM)",
    cadreOrBatch: "IAS 2016 Batch",
    type: "dm",
    image: "/images/members/up-abhishek-goyal.jpg",
  },
  {
    name: "Shri Kumar Harsh",
    nameHi: "कुमार हर्ष",
    district: "Bulandshahr",
    districtHi: "बुलंदशहर",
    designation: "District Magistrate (DM)",
    designationHi: "जिलाधिकारी (DM)",
    cadreOrBatch: "IAS 2016 Batch",
    type: "dm",
    image: "/images/members/up-kumar-harsh.jpg",
  },
  {
    name: "Shri Chiranjeev Nath Sinha",
    nameHi: "चिरंजीव नाथ सिन्हा",
    district: "Bulandshahr",
    districtHi: "बुलंदशहर",
    designation: "Senior Superintendent of Police (SSP)",
    designationHi: "वरिष्ठ पुलिस अधीक्षक (SSP)",
    cadreOrBatch: "IPS / UP Police",
    type: "police",
    image: "/images/members/up-chiranjeev-nath-sinha.jpg",
  },
  {
    name: "Shri Chakresh Mishra",
    nameHi: "चक्रेश मिश्रा",
    district: "Budaun",
    districtHi: "बदायूं",
    designation: "Senior Superintendent of Police (SSP)",
    designationHi: "वरिष्ठ पुलिस अधीक्षक (SSP)",
    cadreOrBatch: "IPS / UP Police",
    type: "police",
    image: "/images/members/up-chakresh-mishra.jpg",
  },
  {
    name: "Shri Nipun Agrawal",
    nameHi: "निपुण अग्रवाल",
    district: "Farrukhabad",
    districtHi: "फर्रुखाबाद",
    designation: "Superintendent of Police (SP)",
    designationHi: "पुलिस अधीक्षक (SP)",
    cadreOrBatch: "IPS / UP Police",
    type: "police",
    image: "/images/members/up-nipun-agrawal.jpg",
  },
  {
    name: "Smt. Aarti Singh",
    nameHi: "आरती सिंह",
    district: "Hathras",
    districtHi: "हाथरस",
    designation: "Superintendent of Police (SP)",
    designationHi: "पुलिस अधीक्षक (SP)",
    cadreOrBatch: "IPS / UP Police",
    type: "police",
    image: "/images/members/up-aarti-singh.jpg",
  },
  {
    name: "Smt. Diksha Sharma",
    nameHi: "दीक्षा शर्मा",
    district: "Lakhimpur Kheri",
    districtHi: "लखीमपुर खीरी",
    designation: "Superintendent of Police (SP)",
    designationHi: "पुलिस अधीक्षक (SP)",
    cadreOrBatch: "IPS / UP Police",
    type: "police",
    image: "/images/members/up-diksha-sharma.jpg",
  },
  {
    name: "Shri Trigun Bishen",
    nameHi: "त्रिगुण विशेन",
    district: "Chitrakoot",
    districtHi: "चित्रकूट",
    designation: "Superintendent of Police (SP)",
    designationHi: "पुलिस अधीक्षक (SP)",
    cadreOrBatch: "IPS / UP Police",
    type: "police",
    image: "/images/members/up-trigun-bishen.jpg",
  },
  {
    name: "Shri Amit Kumar II",
    nameHi: "अमित कुमार द्वितीय",
    district: "Siddharthnagar",
    districtHi: "सिद्धार्थनगर",
    designation: "Superintendent of Police (SP)",
    designationHi: "पुलिस अधीक्षक (SP)",
    cadreOrBatch: "IPS / UP Police",
    type: "police",
    image: "/images/members/up-amit-kumar-ii.jpg",
  },
  {
    name: "Shri Prashant Verma",
    nameHi: "प्रशांत वर्मा",
    district: "Sonbhadra",
    districtHi: "सोनभद्र",
    designation: "Superintendent of Police (SP)",
    designationHi: "पुलिस अधीक्षक (SP)",
    cadreOrBatch: "IPS / UP Police",
    type: "police",
    image: "/images/members/up-prashant-verma.jpg",
  },
];

export const UP_DISTRICTS: UpDistrict[] = [
  { name: "Agra", nameHi: "आगरा", division: "Agra", divisionHi: "आगरा", portalUrl: "https://agra.nic.in/" },
  { name: "Aligarh", nameHi: "अलीगढ़", division: "Aligarh", divisionHi: "अलीगढ़", portalUrl: "https://aligarh.nic.in/" },
  { name: "Ambedkar Nagar", nameHi: "अंबेडकर नगर", division: "Ayodhya", divisionHi: "अयोध्या", portalUrl: "https://ambedkarnagar.nic.in/" },
  { name: "Amethi", nameHi: "अमेठी", division: "Ayodhya", divisionHi: "अयोध्या", portalUrl: "https://amethi.nic.in/" },
  { name: "Amroha", nameHi: "अमरोहा", division: "Moradabad", divisionHi: "मुरादाबाद", portalUrl: "https://amroha.nic.in/" },
  { name: "Auraiya", nameHi: "औरैया", division: "Kanpur", divisionHi: "कानपुर", portalUrl: "https://auraiya.nic.in/" },
  { name: "Ayodhya", nameHi: "अयोध्या", division: "Ayodhya", divisionHi: "अयोध्या", portalUrl: "https://ayodhya.nic.in/" },
  { name: "Azamgarh", nameHi: "आजमगढ़", division: "Azamgarh", divisionHi: "आजमगढ़", dmNote: "DM: Shri Ravindra Kumar (IAS 2011)", dmNoteHi: "जिलाधिकारी: रविंद्र कुमार (IAS 2011)", portalUrl: "https://azamgarh.nic.in/" },
  { name: "Budaun", nameHi: "बदायूं", division: "Bareilly", divisionHi: "बरेली", portalUrl: "https://budaun.nic.in/" },
  { name: "Baghpat", nameHi: "बागपत", division: "Meerut", divisionHi: "मेरठ", portalUrl: "https://baghpat.nic.in/" },
  { name: "Bahraich", nameHi: "बहराइच", division: "Devipatan", divisionHi: "देवीपाटन", portalUrl: "https://bahraich.nic.in/" },
  { name: "Ballia", nameHi: "बलिया", division: "Azamgarh", divisionHi: "आजमगढ़", portalUrl: "https://ballia.nic.in/" },
  { name: "Balrampur", nameHi: "बलरामपुर", division: "Devipatan", divisionHi: "देवीपाटन", portalUrl: "https://balrampur.nic.in/" },
  { name: "Banda", nameHi: "बांदा", division: "Chitrakoot Dham", divisionHi: "चित्रकूट धाम", portalUrl: "https://banda.nic.in/" },
  { name: "Barabanki", nameHi: "बाराबंकी", division: "Ayodhya", divisionHi: "अयोध्या", portalUrl: "https://barabanki.nic.in/" },
  { name: "Bareilly", nameHi: "बरेली", division: "Bareilly", divisionHi: "बरेली", portalUrl: "https://bareilly.nic.in/" },
  { name: "Basti", nameHi: "बस्ती", division: "Basti", divisionHi: "बस्ती", portalUrl: "https://basti.nic.in/" },
  { name: "Bhadohi", nameHi: "भदोही", division: "Mirzapur", divisionHi: "मिर्जापुर", portalUrl: "https://bhadohi.nic.in/" },
  { name: "Bijnor", nameHi: "बिजनौर", division: "Moradabad", divisionHi: "मुरादाबाद", portalUrl: "https://bijnor.nic.in/" },
  { name: "Bulandshahr", nameHi: "बुलंदशहर", division: "Meerut", divisionHi: "मेरठ", dmNote: "DM: Shri Kumar Harsh (IAS 2016) • SSP: Shri Chiranjeev Nath Sinha", dmNoteHi: "DM: कुमार हर्ष (IAS 2016) • SSP: चिरंजीव नाथ सिन्हा", portalUrl: "https://bulandshahr.nic.in/" },
  { name: "Chandauli", nameHi: "चंदौली", division: "Varanasi", divisionHi: "वाराणसी", portalUrl: "https://chandauli.nic.in/" },
  { name: "Chitrakoot", nameHi: "चित्रकूट", division: "Chitrakoot Dham", divisionHi: "चित्रकूट धाम", portalUrl: "https://chitrakoot.nic.in/" },
  { name: "Deoria", nameHi: "देवरिया", division: "Gorakhpur", divisionHi: "गोरखपुर", portalUrl: "https://deoria.nic.in/" },
  { name: "Etah", nameHi: "एटा", division: "Aligarh", divisionHi: "अलीगढ़", portalUrl: "https://etah.nic.in/" },
  { name: "Etawah", nameHi: "इटावा", division: "Kanpur", divisionHi: "कानपुर", portalUrl: "https://etawah.nic.in/" },
  { name: "Farrukhabad", nameHi: "फर्रुखाबाद", division: "Kanpur", divisionHi: "कानपुर", portalUrl: "https://farrukhabad.nic.in/" },
  { name: "Fatehpur", nameHi: "फतेहपुर", division: "Prayagraj", divisionHi: "प्रयागराज", portalUrl: "https://fatehpur.nic.in/" },
  { name: "Firozabad", nameHi: "फिरोजाबाद", division: "Agra", divisionHi: "आगरा", portalUrl: "https://firozabad.nic.in/" },
  { name: "Gautam Buddha Nagar", nameHi: "गौतम बुद्ध नगर", division: "Meerut", divisionHi: "मेरठ", portalUrl: "https://gbnagar.nic.in/" },
  { name: "Ghaziabad", nameHi: "गाजियाबाद", division: "Meerut", divisionHi: "मेरठ", portalUrl: "https://ghaziabad.nic.in/" },
  { name: "Ghazipur", nameHi: "गाजीपुर", division: "Varanasi", divisionHi: "वाराणसी", portalUrl: "https://ghazipur.nic.in/" },
  { name: "Gonda", nameHi: "गोंडा", division: "Devipatan", divisionHi: "देवीपाटन", portalUrl: "https://gonda.nic.in/" },
  { name: "Gorakhpur", nameHi: "गोरखपुर", division: "Gorakhpur", divisionHi: "गोरखपुर", portalUrl: "https://gorakhpur.nic.in/" },
  { name: "Hamirpur", nameHi: "हमीरपुर", division: "Chitrakoot Dham", divisionHi: "चित्रकूट धाम", dmNote: "DM: Shri Abhishek Goyal (IAS 2016)", dmNoteHi: "जिलाधिकारी: अभिषेक गोयल (IAS 2016)", portalUrl: "https://hamirpur.nic.in/" },
  { name: "Hapur", nameHi: "हापुड़", division: "Meerut", divisionHi: "मेरठ", portalUrl: "https://hapur.nic.in/" },
  { name: "Hardoi", nameHi: "हरदोई", division: "Lucknow", divisionHi: "लखनऊ", portalUrl: "https://hardoi.nic.in/" },
  { name: "Hathras", nameHi: "हाथरस", division: "Aligarh", divisionHi: "अलीगढ़", portalUrl: "https://hathras.nic.in/" },
  { name: "Jalaun", nameHi: "जालौन", division: "Jhansi", divisionHi: "झांसी", portalUrl: "https://jalaun.nic.in/" },
  { name: "Jaunpur", nameHi: "जौनपुर", division: "Varanasi", divisionHi: "वाराणसी", portalUrl: "https://jaunpur.nic.in/" },
  { name: "Jhansi", nameHi: "झांसी", division: "Jhansi", divisionHi: "झांसी", portalUrl: "https://jhansi.nic.in/" },
  { name: "Kannauj", nameHi: "कन्नौज", division: "Kanpur", divisionHi: "कानपुर", portalUrl: "https://kannauj.nic.in/" },
  { name: "Kanpur Dehat", nameHi: "कानपुर देहात", division: "Kanpur", divisionHi: "कानपुर", portalUrl: "https://kanpurdehat.nic.in/" },
  { name: "Kanpur Nagar", nameHi: "कानपुर नगर", division: "Kanpur", divisionHi: "कानपुर", portalUrl: "https://kanpurnagar.nic.in/" },
  { name: "Kasganj", nameHi: "कासगंज", division: "Aligarh", divisionHi: "अलीगढ़", portalUrl: "https://kasganj.nic.in/" },
  { name: "Kaushambi", nameHi: "कौशांबी", division: "Prayagraj", divisionHi: "प्रयागराज", portalUrl: "https://kaushambi.nic.in/" },
  { name: "Kushinagar", nameHi: "कुशीनगर", division: "Gorakhpur", divisionHi: "गोरखपुर", portalUrl: "https://kushinagar.nic.in/" },
  { name: "Lakhimpur Kheri", nameHi: "लखीमपुर खीरी", division: "Lucknow", divisionHi: "लखनऊ", portalUrl: "https://kheri.nic.in/" },
  { name: "Lalitpur", nameHi: "ललितपुर", division: "Jhansi", divisionHi: "झांसी", portalUrl: "https://lalitpur.nic.in/" },
  { name: "Lucknow", nameHi: "लखनऊ", division: "Lucknow", divisionHi: "लखनऊ", dmNote: "District Magistrate: Shri Vishak G, IAS", dmNoteHi: "जिलाधिकारी: श्री विशाख जी, IAS", portalUrl: "https://lucknow.nic.in/" },
  { name: "Maharajganj", nameHi: "महाराजगंज", division: "Gorakhpur", divisionHi: "गोरखपुर", portalUrl: "https://maharajganj.nic.in/" },
  { name: "Mahoba", nameHi: "महोबा", division: "Chitrakoot Dham", divisionHi: "चित्रकूट धाम", portalUrl: "https://mahoba.nic.in/" },
  { name: "Mainpuri", nameHi: "मैनपुरी", division: "Agra", divisionHi: "आगरा", portalUrl: "https://mainpuri.nic.in/" },
  { name: "Mathura", nameHi: "मथुरा", division: "Agra", divisionHi: "आगरा", portalUrl: "https://mathura.nic.in/" },
  { name: "Mau", nameHi: "मऊ", division: "Azamgarh", divisionHi: "आजमगढ़", portalUrl: "https://mau.nic.in/" },
  { name: "Meerut", nameHi: "मेरठ", division: "Meerut", divisionHi: "मेरठ", portalUrl: "https://meerut.nic.in/" },
  { name: "Mirzapur", nameHi: "मिर्जापुर", division: "Mirzapur", divisionHi: "मिर्जापुर", portalUrl: "https://mirzapur.nic.in/" },
  { name: "Moradabad", nameHi: "मुरादाबाद", division: "Moradabad", divisionHi: "मुरादाबाद", portalUrl: "https://moradabad.nic.in/" },
  { name: "Muzaffarnagar", nameHi: "मुजफ्फरनगर", division: "Saharanpur", divisionHi: "सहारनपुर", portalUrl: "https://muzaffarnagar.nic.in/" },
  { name: "Pilibhit", nameHi: "पीलीभीत", division: "Bareilly", divisionHi: "बरेली", portalUrl: "https://pilibhit.nic.in/" },
  { name: "Pratapgarh", nameHi: "प्रतापगढ़", division: "Prayagraj", divisionHi: "प्रयागराज", portalUrl: "https://pratapgarh.nic.in/" },
  { name: "Prayagraj", nameHi: "प्रयागराज", division: "Prayagraj", divisionHi: "प्रयागराज", dmNote: "DM: Shri Manish Kumar Verma (IAS 2011)", dmNoteHi: "जिलाधिकारी: मनीष कुमार वर्मा (IAS 2011)", portalUrl: "https://prayagraj.nic.in/" },
  { name: "Raebareli", nameHi: "रायबरेली", division: "Lucknow", divisionHi: "लखनऊ", portalUrl: "https://raebareli.nic.in/" },
  { name: "Rampur", nameHi: "रामपुर", division: "Moradabad", divisionHi: "मुरादाबाद", portalUrl: "https://rampur.nic.in/" },
  { name: "Saharanpur", nameHi: "सहारनपुर", division: "Saharanpur", divisionHi: "सहारनपुर", portalUrl: "https://saharanpur.nic.in/" },
  { name: "Sambhal", nameHi: "संभल", division: "Moradabad", divisionHi: "मुरादाबाद", portalUrl: "https://sambhal.nic.in/" },
  { name: "Sant Kabir Nagar", nameHi: "संत कबीर नगर", division: "Basti", divisionHi: "बस्ती", portalUrl: "https://sknagar.nic.in/" },
  { name: "Shahjahanpur", nameHi: "शाहजहांपुर", division: "Bareilly", divisionHi: "बरेली", portalUrl: "https://shahjahanpur.nic.in/" },
  { name: "Shamli", nameHi: "शामली", division: "Saharanpur", divisionHi: "सहारनपुर", portalUrl: "https://shamli.nic.in/" },
  { name: "Shravasti", nameHi: "श्रावस्ती", division: "Devipatan", divisionHi: "देवीपाटन", portalUrl: "https://shravasti.nic.in/" },
  { name: "Siddharthnagar", nameHi: "सिद्धार्थनगर", division: "Basti", divisionHi: "बस्ती", portalUrl: "https://siddharthnagar.nic.in/" },
  { name: "Sitapur", nameHi: "सीतापुर", division: "Lucknow", divisionHi: "लखनऊ", portalUrl: "https://sitapur.nic.in/" },
  { name: "Sonbhadra", nameHi: "सोनभद्र", division: "Mirzapur", divisionHi: "मिर्जापुर", portalUrl: "https://sonbhadra.nic.in/" },
  { name: "Sultanpur", nameHi: "सुल्तानपुर", division: "Ayodhya", divisionHi: "अयोध्या", portalUrl: "https://sultanpur.nic.in/" },
  { name: "Unnao", nameHi: "उन्नाव", division: "Lucknow", divisionHi: "लखनऊ", portalUrl: "https://unnao.nic.in/" },
  { name: "Varanasi", nameHi: "वाराणसी", division: "Varanasi", divisionHi: "वाराणसी", portalUrl: "https://varanasi.nic.in/" },
];
