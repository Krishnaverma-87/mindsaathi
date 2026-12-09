// Synthetic Data, NER Cultural Motifs & Multi-Game Datasets for MindSaathi

export const NER_CULTURAL_ITEMS = [
  {
    id: "rhino",
    name: "Kaziranga Rhino",
    asName: "এশিঙীয়া গঁড়",
    hiName: "एक सींग वाला गैंडा",
    region: "Kaziranga, Assam",
    description: "Pride of Assam and symbol of resilience",
    emoji: "🦏",
    bgColor: "from-amber-100 to-amber-200",
    borderColor: "border-amber-400"
  },
  {
    id: "tea",
    name: "Assam Tea Leaves",
    asName: "অসম চাহপাত",
    hiName: "असम चाय की पत्तियां",
    region: "Upper Assam",
    description: "World-renowned aromatic orthodox tea",
    emoji: "🍃",
    bgColor: "from-emerald-100 to-emerald-200",
    borderColor: "border-emerald-400"
  },
  {
    id: "hornbill",
    name: "Great Hornbill",
    asName: "ধনেশ পক্ষী",
    hiName: "हॉर्नबिल पक्षी",
    region: "Nagaland & Arunachal",
    description: "Sacred cultural bird of North Eastern hills",
    emoji: "🦜",
    bgColor: "from-orange-100 to-orange-200",
    borderColor: "border-orange-400"
  },
  {
    id: "dhol",
    name: "Bihu Dhol",
    asName: "বিহু ঢোল",
    hiName: "बिहू ढोल",
    region: "Brahmaputra Valley",
    description: "Rhythm of spring festival and joy",
    emoji: "🥁",
    bgColor: "from-red-100 to-red-200",
    borderColor: "border-red-400"
  },
  {
    id: "bamboo",
    name: "Bamboo Craft",
    asName: "বাঁহ-বেতৰ সাজ",
    hiName: "बांस का शिल्प",
    region: "Tripura & Mizoram",
    description: "Traditional green gold craftsmanship",
    emoji: "🎋",
    bgColor: "from-lime-100 to-lime-200",
    borderColor: "border-lime-400"
  },
  {
    id: "loom",
    name: "Muga Silk Loom",
    asName: "মুগা কাপোৰৰ শাল",
    hiName: "मूगा रेशम हथकरघा",
    region: "Sualkuchi, Assam",
    description: "Golden silk woven into ancestral heritage",
    emoji: "🧵",
    bgColor: "from-yellow-100 to-yellow-200",
    borderColor: "border-yellow-400"
  },
  {
    id: "mask",
    name: "Majuli Satra Mask",
    asName: "মাজুলীৰ মুখা",
    hiName: "माजुली मुखौटा",
    region: "Majuli Island",
    description: "Living Vaishnavite devotional art",
    emoji: "🎭",
    bgColor: "from-purple-100 to-purple-200",
    borderColor: "border-purple-400"
  },
  {
    id: "orchid",
    name: "Blue Vanda Orchid",
    asName: "কপৌ ফুল",
    hiName: "नीली वांडा आर्किड",
    region: "Meghalaya & Manipur",
    description: "Rare pristine orchid of rainforest hills",
    emoji: "🌸",
    bgColor: "from-rose-100 to-rose-200",
    borderColor: "border-rose-400"
  }
];

// Game 2: Cultural Sound & Object Detective Clues
export const SOUND_OBJECT_CLUES = [
  {
    id: "q1",
    question: "Which magnificent one-horned animal roams the grasslands and wetlands of Assam?",
    asQuestion: "অসমৰ ঘাঁহনি আৰু বিলত বিচৰণ কৰা এশিঙীয়া জন্তুটো কি?",
    hiQuestion: "असम के घास के मैदानों में विचरण करने वाला प्रसिद्ध एक सींग वाला जीव कौन सा है?",
    mniQuestion: "অসামগী লমদমদা য়াবা মশীং অমা য়াওবা শা অদু করিনো?",
    khaQuestion: "Kano ka mrad kaba don tang iwei i reng kaba shong ha ki madan jong ka Assam?",
    soundDescription: "Deep resonant trumpet echo in the river mist",
    soundAudioText: "Listen to the heavy footsteps and resonant river call.",
    correctAnswer: "Kaziranga Rhino",
    correctEmoji: "🦏",
    region: "Kaziranga, Assam",
    options: [
      { name: "Kaziranga Rhino", emoji: "🦏", isCorrect: true },
      { name: "Royal Bengal Tiger", emoji: "🐅", isCorrect: false },
      { name: "Hoolock Gibbon", emoji: "🐒", isCorrect: false },
    ]
  },
  {
    id: "q2",
    question: "Which sacred bird with a golden casque inspires the great festival of Nagaland?",
    asQuestion: "নাগালেণ্ডৰ বিখ্যাত উৎসৱক প্ৰতিনিধিত্ব কৰা সোণালী পাখিৰ ধনেশ পক্ষী কোনটো?",
    hiQuestion: "नागालैंड के प्रसिद्ध सांस्कृतिक महोत्सव को प्रेरित करने वाला विशाल पक्षी कौन सा है?",
    mniQuestion: "নাগালেন্দগী নিংথিনা চৎনবী কুমহৈবু তাক্লিবা উচেক অসি করিনো?",
    khaQuestion: "Uei u sim ba don ka khmut kaba stem uba pynlongnam ia ka Shad tynrai ha Nagaland?",
    soundDescription: "Heavy whooshing wingbeats echoing through misted pine ridges",
    soundAudioText: "Hear the deep wingbeats flapping across the hill canopy.",
    correctAnswer: "Great Hornbill",
    correctEmoji: "🦜",
    region: "Kohima & Wokha, Nagaland",
    options: [
      { name: "Great Hornbill", emoji: "🦜", isCorrect: true },
      { name: "Spotted Dove", emoji: "🕊️", isCorrect: false },
      { name: "Himalayan Monal", emoji: "🦚", isCorrect: false },
    ]
  },
  {
    id: "q3",
    question: "Which classical drum of Manipur is played with acrobatic elegance in Nat Sankirtan?",
    asQuestion: "মণিপুৰৰ সংকীৰ্তন আৰু নৃত্যত ব্যৱহাৰ হোৱা পৰম্পৰাগত ঢোল কি?",
    hiQuestion: "मणिपुर के नट संकीर्तन में नर्तकों द्वारा बजाया जाने वाला शास्त्रीय मृदंग कौन सा है?",
    mniQuestion: "মৈতৈ সংকীর্তন্দা য়াওবা অথোইবা পুং অদুগী মিং করিনো?",
    khaQuestion: "Kano ka ksing tynrai na Manipur kaba ki shad ryngkat ka jingkynmaw?",
    soundDescription: "Rhythmic clay barrel beats accelerating with joyful devotion",
    soundAudioText: "Listen to the rhythmic cadence of the sacred Manipuri Pung.",
    correctAnswer: "Manipuri Pung Drum",
    correctEmoji: "🪘",
    region: "Imphal Valley, Manipur",
    options: [
      { name: "Manipuri Pung Drum", emoji: "🪘", isCorrect: true },
      { name: "Brass Gong", emoji: "🔔", isCorrect: false },
      { name: "Bamboo Flute", emoji: "🪈", isCorrect: false },
    ]
  },
  {
    id: "q4",
    question: "Which sacred wooden flute echoes across the hills during the Shad Suk Mynsiem in Meghalaya?",
    asQuestion: "মেঘালয়ৰ খাচী পাহাৰত উৎসৱৰ সময়ত বাজি উঠা পৰম্পৰাগত বাঁহী কি?",
    hiQuestion: "मेघालय की खासी पहाड़ियों में शाद सुक मिनसीम उत्सव में बजने वाली शहनाई जैसी बांसुरी कौन सी है?",
    mniQuestion: "মেঘালয়গী চিংদা শৈশাকপদা শিজিন্নবা ফ্লেউট অদু করিনো?",
    khaQuestion: "Kano ka tiar sur-tynrai ba pyrsad ha ka Shad Suk Mynsiem ha Ri Khasi?",
    soundDescription: "Melodic high-pitched reed music calling spirits of joy",
    soundAudioText: "Listen to the high joyous shrill of the sacred Tangmuri flute.",
    correctAnswer: "Khasi Tangmuri",
    correctEmoji: "🎺",
    region: "Khasi Hills, Meghalaya",
    options: [
      { name: "Khasi Tangmuri", emoji: "🎺", isCorrect: true },
      { name: "Guitar", emoji: "🎸", isCorrect: false },
      { name: "Harmonium", emoji: "🎹", isCorrect: false },
    ]
  },
  {
    id: "q5",
    question: "Which golden silk is woven exclusively by ancestral master weavers in Assam?",
    asQuestion: "অসমৰ শুৱালকুছিৰ শিপিনীয়ে বোৱা সোণালী ৰঙৰ ঐতিহাসিক ৰেচম কি?",
    hiQuestion: "असम में विशेष रूप से उत्पादित होने वाला सुनहरे रंग का दुर्लभ प्राकृतिक रेशम कौन सा है?",
    mniQuestion: "অসামগী লুপাগী মচু নত্তবা শনাগী মচু ওইবা মুগা সিল্ক অসি করিনো?",
    khaQuestion: "Kano ka kynja rusom ba rong ksiar kaba ki thain tang ha Assam?",
    soundDescription: "Click-clack rhythm of a handloom shuttle dancing across wooden beams",
    soundAudioText: "Listen to the rhythmic click-clack of the traditional golden silk loom.",
    correctAnswer: "Muga Golden Silk",
    correctEmoji: "🧵",
    region: "Sualkuchi, Assam",
    options: [
      { name: "Muga Golden Silk", emoji: "🧵", isCorrect: true },
      { name: "Cotton Khadi", emoji: "🧶", isCorrect: false },
      { name: "Nylon Thread", emoji: "🪢", isCorrect: false },
    ]
  }
];

// Game 3: Sacred Rhythm Instruments for Sequential Memory
export const RHYTHM_INSTRUMENTS = [
  {
    id: "dhol",
    name: "Bihu Dhol",
    region: "Assam",
    emoji: "🥁",
    toneFreq: 220, // Low bass resonance
    color: "from-red-500 to-rose-600",
    glowColor: "rgba(239, 68, 68, 0.6)"
  },
  {
    id: "pung",
    name: "Manipuri Pung",
    region: "Manipur",
    emoji: "🪘",
    toneFreq: 330, // Mid rich percussion
    color: "from-amber-500 to-yellow-600",
    glowColor: "rgba(245, 158, 11, 0.6)"
  },
  {
    id: "tangmuri",
    name: "Khasi Tangmuri",
    region: "Meghalaya",
    emoji: "🎺",
    toneFreq: 440, // High melodic reed
    color: "from-teal-500 to-emerald-600",
    glowColor: "rgba(13, 148, 136, 0.6)"
  },
  {
    id: "toka",
    name: "Bamboo Toka",
    region: "NER Hills",
    emoji: "🎋",
    toneFreq: 587, // Crisp rhythmic clap
    color: "from-blue-500 to-indigo-600",
    glowColor: "rgba(59, 130, 246, 0.6)"
  }
];

// Game 4: Heritage Trail & Safe Wayfinding (Spatial Orientation & Allocentric Memory)
export const TRAIL_LANDMARKS = [
  {
    id: "kamakhya",
    name: "Kamakhya Sacred Hill",
    state: "Assam",
    asName: "কামাখ্যা ধাম",
    hiName: "कामाख्या धाम",
    mniName: "কামাখ্যা শেংলবা চীং",
    khaName: "Lum Kamakhya",
    emoji: "🛕",
    clue: "Ancient hill shrine overlooking the mighty Brahmaputra river",
    asClue: "ব্ৰহ্মপুত্ৰৰ বুকুত নীলাচল পাহাৰৰ ঐতিহাসিক তীৰ্থস্থান",
    hiClue: "नीलांचल पर्वत पर स्थित ब्रह्मपुत्र नदी का प्राचीन पावन तीर्थ",
    direction: "West to East Gateway"
  },
  {
    id: "kaziranga",
    name: "Kaziranga Grasslands",
    state: "Assam",
    asName: "কাজিৰঙা ৰাষ্ট্ৰীয় উদ্যান",
    hiName: "काजीरंगा राष्ट्रीय उद्यान",
    mniName: "কাজিরঙ্গা উদ্যান",
    khaName: "Kaziranga Park",
    emoji: "🦏",
    clue: "Home of the majestic one-horned rhino and elephant grass trails",
    asClue: "এশিঙীয়া গঁড়ৰ গৌৰৱময় বাসস্থান আৰু সেউজীয়া তৃণভূমি",
    hiClue: "एक सींग वाले गैंडों की विश्व प्रसिद्ध प्राकृतिक शरणस्थली",
    direction: "Central River Plains"
  },
  {
    id: "majuli",
    name: "Majuli River Island",
    state: "Assam",
    asName: "মাজুলী নদীদ্বীপ",
    hiName: "माजुली नदी द्वीप",
    mniName: "মাজুলী তুরেল ঈথৎ",
    khaName: "Dewlynneng Majuli",
    emoji: "🏝️",
    clue: "World's largest freshwater river island and cradle of Neo-Vaishnavite Satras",
    asClue: "বিশ্বৰ বৃহত্তম নদীদ্বীপ আৰু শ্ৰীমন্ত শংকৰদেৱৰ সত্ৰীয়া সংস্কৃতিৰ প্ৰাণকেন্দ্ৰ",
    hiClue: "विश्व का सबसे बड़ा ताजे पानी का नदी द्वीप एवं सत्रीय संस्कृति का केंद्र",
    direction: "Upper Brahmaputra"
  },
  {
    id: "rootbridge",
    name: "Living Root Bridge",
    state: "Meghalaya",
    asName: "মেঘালয়ৰ জীৱন্ত শিপাৰ দলং",
    hiName: "मेघालय का जीवित जड़ पुल",
    mniName: "মেঘালয়গী হিংশিংবা থোং",
    khaName: "Jingkieng Jri",
    emoji: "🌿",
    clue: "Centuries-old bio-engineering marvel woven by Khasi elders across forest streams",
    asClue: "খাচী উপজাতিৰ দ্বাৰা প্ৰাকৃতিকভাৱে গঢ়ি তোলা যুগমীয়া শিপাৰ সেতু",
    hiClue: "खासी पुरखों द्वारा रबर के पेड़ों की जीवित जड़ों से बुना गया प्राकृतिक पुल",
    direction: "Southern Cloud Hills"
  },
  {
    id: "loktak",
    name: "Loktak Floating Lake",
    state: "Manipur",
    asName: "লোকটক হ্ৰদ",
    hiName: "लोकटक झील",
    mniName: "লোকতাক পাত",
    khaName: "Pung Loktak",
    emoji: "🛶",
    clue: "Sacred lake dotted with circular floating islands (Phumdis) and dancing Sangai deer",
    asClue: "বৃত্তাকাৰ ফুmdi ওপঙি থকা আৰু সংগাই হৰিণাৰ বাসস্থান মণিপুৰৰ লোকটক",
    hiClue: "फुमडी नामक तैरते द्वीपों और संगाई हिरणों वाली पूर्वोत्तर की सबसे बड़ी मीठे पानी की झील",
    direction: "Eastern Valley Oasis"
  },
  {
    id: "tawang",
    name: "Tawang High Monastery",
    state: "Arunachal Pradesh",
    asName: "তাৱাং বৌদ্ধ বিহাৰ",
    hiName: "तवांग बौद्ध मठ",
    mniName: "তাৱাং গোম্পা",
    khaName: "Gompa Tawang",
    emoji: "🏔️",
    clue: "Serene mountain monastery perched at 10,000 feet among snow-capped Himalayan peaks",
    asClue: "হিমালয়ৰ ১০,০০০ ফুট উচ্চতাত অৱস্থিত শান্ত আৰু পবিত্ৰ বৌদ্ধ বিহাৰ",
    hiClue: "हिमालय की बर्फीली चोटियों पर 10,000 फीट की ऊंचाई पर स्थित ऐतिहासिक बौद्ध विहार",
    direction: "Northern Himalayan Heights"
  }
];

export const TRAIL_EXPEDITIONS = [
  {
    id: "trail-1",
    level: "Easy",
    title: "Brahmaputra Sacred River Trail",
    asTitle: "ব্ৰহ্মপুত্ৰ পবিত্ৰ নদী যাত্ৰা",
    hiTitle: "ब्रह्मपुत्र पावन नदी यात्रा",
    mniTitle: "ব্রহ্মপুত্র তুরেল খোংচৎ",
    khaTitle: "Jingleit Wah Brahmaputra",
    description: "Retrace the safe riverway from Kamakhya Temple to the Majuli Satra.",
    targetSequence: ["kamakhya", "kaziranga", "majuli"],
    timeLimitSec: 45
  },
  {
    id: "trail-2",
    level: "Medium",
    title: "Rainforest & Floating Sanctuary Trail",
    asTitle: "বৰ্ষাৰণ্য আৰু লোকটক অভয়াৰণ্য পথ",
    hiTitle: "वर्षावन एवं लोकटक तैरती झील यात्रा",
    mniTitle: "উমং অমসুং লোকতাক পাত খোংচৎ",
    khaTitle: "Jingleit Khlaw bad Wah-um",
    description: "Safely navigate from Kaziranga grasslands through the Living Root Bridges to Loktak Lake.",
    targetSequence: ["kaziranga", "rootbridge", "loktak", "majuli"],
    timeLimitSec: 60
  },
  {
    id: "trail-3",
    level: "Advanced",
    title: "Grand Eight-State Himalayan Expedition",
    asTitle: "মহা অষ্ট-ৰাজ্য হিমালয় পৰিক্ৰমা",
    hiTitle: "भव्य पूर्वोत्तर अष्ट-राज्य हिमालयन परिक्रमा",
    mniTitle: "অৱাংগোম্পা অমসুং অৱাং খোংচৎ",
    khaTitle: "Jingleit Lum-Himalaya",
    description: "High-level allocentric navigation across sacred valley landmarks all the way to Tawang heights.",
    targetSequence: ["kamakhya", "rootbridge", "loktak", "majuli", "tawang"],
    timeLimitSec: 75
  }
];

export const INITIAL_PATIENT = {
  id: "P001",
  name: "Bhaben Baruah",
  age: 72,
  gender: "Male",
  condition: "Early Dementia & Cognitive Support",
  location: "Guwahati, Assam",
  state: "Assam",
  caregiverName: "Ritu Baruah",
  caregiverRelation: "Daughter",
  caregiverPhone: "+91 94350 82194",
  healthWorker: "Dr. A. Sarma (ASHA / PHC Beltola)",
  primaryLanguage: "Assamese / Hindi / English",
  currentLevel: "Medium",
  cognitiveIndex: 84.0,
  adherenceRate: 94,
  waterGlassesToday: 0,
  water_glasses: 0,
  waterGoal: 8,
  dailyMood: "Calm & Alert",
};

export const INITIAL_SESSIONS = [
  {
    id: "SES-1001",
    date: "Aug 31",
    activity: "Cultural Memory Match",
    level: "Easy",
    accuracy: 92,
    responseTime: 13.8,
    errors: 1,
    cognitiveScore: 88,
    status: "Completed",
    offline: false,
  },
  {
    id: "SES-1002",
    date: "Sep 01",
    activity: "Cultural Sound & Object Detective",
    level: "Medium",
    accuracy: 85,
    responseTime: 14.5,
    errors: 1,
    cognitiveScore: 86,
    status: "Completed",
    offline: false,
  },
  {
    id: "SES-1003",
    date: "Sep 02",
    activity: "Cultural Memory Match",
    level: "Medium",
    accuracy: 85,
    responseTime: 14.1,
    errors: 2,
    cognitiveScore: 82,
    status: "Completed",
    offline: false,
  },
  {
    id: "SES-1004",
    date: "Sep 03",
    activity: "Sacred Rhythm Sequence",
    level: "Medium",
    accuracy: 88,
    responseTime: 12.4,
    errors: 1,
    cognitiveScore: 87,
    status: "Completed",
    offline: false,
  },
  {
    id: "SES-1005",
    date: "Sep 04",
    activity: "Cultural Memory Match",
    level: "Medium",
    accuracy: 90,
    responseTime: 11.2,
    errors: 1,
    cognitiveScore: 89,
    status: "Completed",
    offline: false,
  },
  {
    id: "SES-1006",
    date: "Sep 05",
    activity: "Cultural Sound & Object Detective",
    level: "Advanced",
    accuracy: 80,
    responseTime: 18.0,
    errors: 2,
    cognitiveScore: 81,
    status: "Completed",
    offline: false,
  },
  {
    id: "SES-1007",
    date: "Sep 06 (Today)",
    activity: "Cultural Memory Match",
    level: "Medium",
    accuracy: 86,
    responseTime: 12.0,
    errors: 2,
    cognitiveScore: 84,
    status: "Completed",
    offline: false,
  },
];

export const INITIAL_REMINDERS = [
  {
    id: "REM-1",
    title: "Amlodipine (Blood Pressure)",
    time: "08:30 AM",
    category: "medication",
    dosage: "5mg with warm water",
    completed: true,
    audioText: "Morning blood pressure tablet taken."
  },
  {
    id: "REM-2",
    title: "Morning Fresh Hydration",
    time: "11:00 AM",
    category: "hydration",
    dosage: "1 full glass",
    completed: true,
    audioText: "Time for a refreshing glass of clean water."
  },
  {
    id: "REM-3",
    title: "Donepezil (Cognitive Health)",
    time: "02:00 PM",
    category: "medication",
    dosage: "10mg post lunch",
    completed: false,
    audioText: "Please take your afternoon cognitive wellness tablet."
  },
  {
    id: "REM-4",
    title: "Veranda Garden Walk",
    time: "05:00 PM",
    category: "routine",
    dosage: "15 minutes relaxed pace",
    completed: false,
    audioText: "Enjoy 15 minutes of gentle walking in fresh air."
  },
  {
    id: "REM-5",
    title: "Night Calcium & Water",
    time: "08:30 PM",
    category: "medication",
    dosage: "1 tablet after dinner",
    completed: false,
    audioText: "Night medication reminder before sleep."
  }
];

export const INITIAL_ALERTS = [
  {
    id: "ALT-1",
    type: "positive",
    timestamp: "10:30 AM Today",
    title: "Semantic Recall Improvement",
    message: "Bhaben identified regional motifs with 90% accuracy, showing strong episodic and cultural memory retention.",
    source: "Clinical AI Engine",
  },
  {
    id: "ALT-2",
    type: "warning",
    timestamp: "02:15 PM Today",
    title: "Pending Afternoon Medication",
    message: "2:00 PM Donepezil tablet has not been marked done yet. Sent audio reminder.",
    source: "Smart Caregiver Daemon",
  },
  {
    id: "ALT-3",
    type: "info",
    timestamp: "Yesterday",
    title: "Local Edge Sync Reconciled",
    message: "3 sessions recorded in low-connectivity garden synced smoothly to central health registry.",
    source: "MDoNER Tele-Health Daemon",
  }
];

export const REGIONAL_COHORT_PATIENTS = [
  {
    id: "P001",
    name: "Bhaben Baruah",
    age: 72,
    location: "Guwahati, Assam",
    trend: "Stable (+4%)",
    lastActive: "15 mins ago",
    status: "Active",
    risk: "Low"
  },
  {
    id: "P002",
    name: "Anjali Devi",
    age: 68,
    location: "Shillong, Meghalaya",
    trend: "Improving (+8%)",
    lastActive: "2 hours ago",
    status: "Active",
    risk: "Low"
  },
  {
    id: "P003",
    name: "Tsering Lhamo",
    age: 78,
    location: "Tawang, Arunachal Pradesh",
    trend: "Declining (-7%)",
    lastActive: "1 day ago",
    status: "Needs Review",
    risk: "Moderate"
  },
  {
    id: "P004",
    name: "Malsawma Lushai",
    age: 74,
    location: "Aizawl, Mizoram",
    trend: "Stable (+1%)",
    lastActive: "4 hours ago",
    status: "Active",
    risk: "Low"
  },
  {
    id: "P005",
    name: "Rongsenba Ao",
    age: 70,
    location: "Kohima, Nagaland",
    trend: "Improving (+5%)",
    lastActive: "1 hour ago",
    status: "Active",
    risk: "Low"
  },
  {
    id: "P006",
    name: "Thoiba Singh",
    age: 76,
    location: "Imphal, Manipur",
    trend: "Stable (+2%)",
    lastActive: "30 mins ago",
    status: "Active",
    risk: "Low"
  }
];
