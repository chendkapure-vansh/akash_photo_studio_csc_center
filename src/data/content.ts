import {
  DocumentGuideItem,
  HeroSlide,
  Language,
  ServiceCategory,
  TestimonialItem,
  TrustMetric,
} from '../types';

export const SHOP_CONTACT = {
  primaryPhoneDisplay: '9518761987',
  secondaryPhoneDisplay: '9766729387',
  callHref: 'tel:+919518761987',
  secondaryCallHref: 'tel:+919766729387',
  whatsappBase: 'https://wa.me/919518761987',
  whatsappShortUrl: 'wa.me/919518761987',
  whatsappGroupUrl: 'https://chat.whatsapp.com/KrAI4kbMhwEASMKjxqqn2c',
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${SHOP_CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildServiceDeepLink(
  categoryId: string,
  subItemId: string,
  cardId: string
): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.searchParams.set('cat', categoryId);
  if (subItemId && subItemId !== 'all') {
    url.searchParams.set('sub', subItemId);
  } else {
    url.searchParams.delete('sub');
  }
  url.searchParams.set('service', cardId);
  url.hash = `service-${cardId}`;
  return url.toString();
}

export function buildServiceShareLink(
  serviceTitle: string,
  lang: Language,
  deepLinkParams?: { categoryId: string; subItemId: string; cardId: string }
): string {
  const directLink = deepLinkParams
    ? buildServiceDeepLink(
        deepLinkParams.categoryId,
        deepLinkParams.subItemId,
        deepLinkParams.cardId
      )
    : '';
  const linkLine = directLink ? `\n🔗 ${directLink}` : '';

  const message =
    lang === 'mr'
      ? `🎯 ${serviceTitle}\nआकाश फोटो स्टुडिओ & CSC सेंटर, अमरावती\n📞 ${SHOP_CONTACT.primaryPhoneDisplay}${linkLine}`
      : `🎯 ${serviceTitle}\nAkash Photo Studio & CSC Center, Amravati\n📞 ${SHOP_CONTACT.primaryPhoneDisplay}${linkLine}`;
  return buildWhatsAppLink(message);
}

export const STUDIO_ASSETS = {
  heroStudio: '/src/assets/images/hero_photo_studio_1796233015000.jpg',
  weddingPortrait: '/src/assets/images/gallery_marathi_wedding_1796233017658.jpg',
  cscCounter: '/src/assets/images/csc_male_owner_desk_1797170323746.jpg',
  brandMark: '/assets/aistudio/image_f3151d4b.png',
  photoMug: '/assets/aistudio/image_ae6ddc45.png',
  photoKeychain: '/src/assets/images/photo_keychain_gift_1797167905049.jpg',
  preWedding: '/src/assets/images/prewedding_indian_couple_1797167905285.jpg',
  babyBirthday: '/src/assets/images/baby_birthday_portrait_1797167909003.jpg',
  weddingVideography: '/src/assets/images/wedding_videography_shoot_1797167906601.jpg',
  printingDesk: '/src/assets/images/csc_male_owner_desk_1797170323746.jpg',
  photoRestoration: '/src/assets/images/photo_restoration_editing_1797167908577.jpg',
  pvcAadhaar: '/src/assets/images/card_aadhaar_blur_1797170318042.jpg',
  pvcPan: '/src/assets/images/card_pan_real_1797170860475.jpg',
  pvcVoter: '/src/assets/images/card_voter_blur_1797170319118.jpg',
  pvcHealth: '/src/assets/images/card_ayushman_blur_1797170321497.jpg',
  pvcRto: '/src/assets/images/card_rto_blur_1797170321395.jpg',
  popupVoterPvc: '/src/assets/images/card_voter_blur_1797170319118.jpg',
  passportPhotos: '/src/assets/images/maharashtrian_passport_photos_1797168761877.jpg',
  biodataPortrait: '/src/assets/images/indian_biodata_portrait_1797168760347.jpg',
  marathiFrames: '/src/assets/images/marathi_photo_frames_1797168762640.jpg',
  glossyPhotoPrints: '/src/assets/images/glossy_photo_prints_india_1797168762406.jpg',
  docLamination: '/src/assets/images/document_lamination_csc_1797168763177.jpg',
  weddingAlbum: '/src/assets/images/marathi_wedding_album_1797168763809.jpg',
  docRation: '/src/assets/images/doc_ration_real_1797170860778.jpg',
  docEshram: '/src/assets/images/doc_eshram_card_1797169627999.jpg',
  docAbha: '/src/assets/images/doc_abha_card_1797169630522.jpg',
  docUdid: '/src/assets/images/doc_udid_card_1797169631298.jpg',
  docPmKisan: '/src/assets/images/doc_pmkisan_card_1797169633657.jpg',
  docPassbook: '/src/assets/images/doc_bank_passbook_1797169634985.jpg',
} as const;

/**
 * 3 Clean, Distinct Real-Photo Hero Slides (No Duplicate Images)
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-csc',
    src: STUDIO_ASSETS.cscCounter,
    alt: {
      mr: 'आकाश अधिकृत कॉमन सर्व्हिस सेंटर डेस्क, पंचशील नगर, अमरावती',
      en: 'Akash Authorized Common Service Center desk, Panchsheel Nagar, Amravati',
    },
  },
  {
    id: 'slide-wedding',
    src: STUDIO_ASSETS.weddingPortrait,
    alt: {
      mr: 'पारंपरिक महाराष्ट्रीयन लग्न फोटोग्राफी, अमरावती',
      en: 'Traditional Maharashtrian wedding photography, Amravati',
    },
  },
  {
    id: 'slide-gifts',
    src: STUDIO_ASSETS.glossyPhotoPrints,
    alt: {
      mr: 'कस्टम फोटो प्रिंट्स, फ्रेम्स आणि पर्सनलाईज्ड गिफ्ट्स, आकाश स्टुडिओ अमरावती',
      en: 'Custom photo prints, frames and personalized gifts at Akash Studio Amravati',
    },
  },
];

export const IMPORTANT_DOCUMENTS: DocumentGuideItem[] = [
  {
    id: 'doc-aadhaar',
    title: { mr: 'आधार कार्ड', en: 'Aadhaar Card' },
    subtitle: { mr: 'मोबाईल नंबर लिंक असलेले', en: 'With linked mobile number' },
    accent: 'orange',
    shortCode: 'UIDAI',
    imageSrc: STUDIO_ASSETS.pvcAadhaar,
  },
  {
    id: 'doc-pan',
    title: { mr: 'पॅन कार्ड', en: 'PAN Card' },
    subtitle: { mr: 'ओळख व आर्थिक सेवांसाठी', en: 'For tax & financial work' },
    accent: 'blue',
    shortCode: 'PAN',
    imageSrc: STUDIO_ASSETS.pvcPan,
  },
  {
    id: 'doc-voter',
    title: { mr: 'मतदार ओळखपत्र', en: 'Voter ID Card' },
    subtitle: { mr: 'नवीन व हरवलेले कार्ड', en: 'New & duplicate Voter ID' },
    accent: 'amber',
    shortCode: 'VOTER ID',
    imageSrc: STUDIO_ASSETS.pvcVoter,
  },
  {
    id: 'doc-ration',
    title: { mr: 'रेशन कार्ड', en: 'Ration Card' },
    subtitle: { mr: 'पिवळे / केशरी व e-KYC', en: 'Yellow / Orange & e-KYC' },
    accent: 'amber',
    shortCode: 'RATION',
    imageSrc: STUDIO_ASSETS.docRation,
  },
  {
    id: 'doc-eshram',
    title: { mr: 'ई-श्रम कार्ड', en: 'E-Shram Card' },
    subtitle: { mr: 'असंघटित कामगारांसाठी', en: 'For unorganized workers' },
    accent: 'indigo',
    shortCode: 'e-SHRAM',
    imageSrc: STUDIO_ASSETS.docEshram,
  },
  {
    id: 'doc-ayushman',
    title: { mr: 'आयुष्मान कार्ड', en: 'Ayushman Card' },
    subtitle: { mr: '₹5 लाख मोफत आरोग्य विमा', en: 'PM-JAY health cover' },
    accent: 'emerald',
    shortCode: 'PM-JAY',
    imageSrc: STUDIO_ASSETS.pvcHealth,
  },
  {
    id: 'doc-abha',
    title: { mr: 'ABHA हेल्थ आयडी', en: 'ABHA Health ID' },
    subtitle: { mr: 'डिजिटल आरोग्य ओळखपत्र', en: 'Digital health ID' },
    accent: 'rose',
    shortCode: 'ABHA',
    imageSrc: STUDIO_ASSETS.docAbha,
  },
  {
    id: 'doc-udid',
    title: { mr: 'दिव्यांग कार्ड', en: 'UDID Card' },
    subtitle: { mr: 'युनिक डिसॅबिलिटी आयडी', en: 'Unique Disability ID' },
    accent: 'blue',
    shortCode: 'UDID',
    imageSrc: STUDIO_ASSETS.docUdid,
  },
  {
    id: 'doc-pmkisan',
    title: { mr: 'PM-Kisan कार्ड', en: 'PM-Kisan Card' },
    subtitle: { mr: 'शेतकरी नोंदणी व e-KYC', en: 'Farmer scheme & e-KYC' },
    accent: 'emerald',
    shortCode: 'PM-KISAN',
    imageSrc: STUDIO_ASSETS.docPmKisan,
  },
  {
    id: 'doc-passbook',
    title: { mr: 'बँक पासबुक', en: 'Bank Passbook' },
    subtitle: { mr: 'आधार (NPCI) लिंक खाते', en: 'Aadhaar (NPCI) seeded' },
    accent: 'indigo',
    shortCode: 'BANK A/C',
    imageSrc: STUDIO_ASSETS.docPassbook,
    imageClassName: 'scale-[1.06]',
  },
];

/**
 * 7 Clean, Focused Service Categories (Other Services merged naturally into CSC, Gifts & Printing)
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'csc',
    pinnedTop: true,
    compactTextLayout: true,
    title: { mr: 'CSC डिजिटल सेवा', en: 'CSC Digital Services' },
    shortTitle: { mr: 'CSC सेवा', en: 'CSC Services' },
    tagline: {
      mr: 'सरकारी योजना, ओळखपत्रे, दाखले व डिजिटल बँकिंग — आवश्यक कागदपत्रांच्या यादीसह',
      en: 'Government schemes, ID cards, certificates & banking — with clear document checklists',
    },
    subItems: [
      { id: 'all', label: { mr: 'सर्व CSC सेवा', en: 'All CSC' } },
      { id: 'schemes', label: { mr: 'लाडकी बहीण व योजना ★', en: 'Ladki Bahin & Schemes ★' } },
      { id: 'cards', label: { mr: 'ओळखपत्र व कार्ड सेवा', en: 'ID Cards' } },
      { id: 'health-farmer', label: { mr: 'आरोग्य व शेतकरी', en: 'Health & Farmer' } },
      { id: 'certs-rto', label: { mr: 'दाखले, RC व बँकिंग', en: 'Certificates & Banking' } },
      { id: 'documents-guide', label: { mr: 'आवश्यक कागदपत्रे', en: 'Required Documents' } },
    ],
    promises: [
      { id: 'p2', icon: 'check', label: { mr: 'कागदपत्रांची अचूक तपासणी', en: 'Accurate Document Check' } },
      { id: 'p3', icon: 'clock', label: { mr: 'त्वरित ऑनलाइन पावती', en: 'Instant Print Receipt' } },
      { id: 'p4', icon: 'star', label: { mr: '२०२० पासून अमरावतीची सेवा', en: 'Trusted Since 2020' } },
    ],
    // Ordered so Top 6 most-requested schemes appear first!
    cards: [
      {
        id: 'csc-ladki-bahin',
        subItemId: 'schemes',
        pinnedTop: true,
        badge: { mr: '★ सर्वाधिक मागणी', en: '★ Most Requested' },
        title: { mr: 'लाडकी बहीण योजना', en: 'Ladki Bahin Yojana' },
        description: {
          mr: 'फॉर्म भरणे, कागदपत्रे स्कॅनिंग, e-KYC आणि बँक आधार लिंकिंग (NPCI) तपासणी सुरक्षितपणे करून दिली जाते.',
          en: 'Accurate form filing, document scanning, e-KYC, and bank Aadhaar-NPCI seeding verification.',
        },
        cscIcon: 'ladki',
        documents: {
          mr: ['आधार कार्ड (मोबाईल लिंक)', 'पिवळे / केशरी रेशन कार्ड', 'बँक पासबुक (NPCI लिंक)', 'पासपोर्ट साईज फोटो'],
          en: ['Aadhaar Card (mobile linked)', 'Yellow / Orange Ration Card', 'Bank Passbook (NPCI linked)', 'Passport Size Photo'],
        },
      },
      {
        id: 'csc-pan-card',
        subItemId: 'cards',
        title: { mr: 'पॅन कार्ड नवीन व दुरुस्ती', en: 'New PAN Card & Correction' },
        description: {
          mr: 'नवीन पॅन कार्ड नोंदणी, नाव किंवा जन्मतारीख दुरुस्ती, हरवलेले पॅन री-प्रिंट आणि आधार लिंकिंग.',
          en: 'Fresh PAN registration, name or date-of-birth correction, lost PAN reprint & Aadhaar linking.',
        },
        cscIcon: 'card',
        documents: {
          mr: ['मूळ आधार कार्ड', '१ पासपोर्ट फोटो', 'जुन्या PAN ची प्रत (दुरुस्तीसाठी)'],
          en: ['Original Aadhaar Card', '1 Passport photo', 'Existing PAN copy (for corrections)'],
        },
      },
      {
        id: 'csc-aadhaar-print',
        subItemId: 'cards',
        title: { mr: 'आधार कार्ड प्रिंट व डाउनलोड', en: 'Aadhaar Print & Download' },
        description: {
          mr: 'ई-आधार डाउनलोड, स्पष्ट कलर प्रिंट, लॅमिनेशन आणि स्मार्ट PVC आधार कार्ड त्वरित मिळेल.',
          en: 'Instant e-Aadhaar download, crisp color print, lamination, and durable PVC Aadhaar card.',
        },
        cscIcon: 'id',
        documents: {
          mr: ['आधार क्रमांक किंवा नोंदणी पावती', 'आधार लिंक मोबाईल नंबर'],
          en: ['Aadhaar Number or Enrolment Slip', 'Aadhaar-linked Mobile Number'],
        },
      },
      {
        id: 'csc-ayushman',
        subItemId: 'health-farmer',
        badge: { mr: 'आरोग्य सेवा', en: 'Health Cover' },
        title: { mr: 'आयुष्मान भारत कार्ड (PM-JAY)', en: 'Ayushman Bharat Card (PM-JAY)' },
        description: {
          mr: 'कुटुंबासाठी ₹५ लाखापर्यंत मोफत उपचाराचे आयुष्मान भारत कार्ड e-KYC व तात्काळ प्रिंट.',
          en: '₹5 lakh family health coverage eligibility check, e-KYC, and instant card print.',
        },
        cscIcon: 'health',
        documents: {
          mr: ['आधार कार्ड', 'रेशन कार्ड', 'आधार लिंक मोबाईल नंबर'],
          en: ['Aadhaar Card', 'Ration Card', 'Aadhaar-linked Mobile Number'],
        },
      },
      {
        id: 'csc-ration-ekyc',
        subItemId: 'health-farmer',
        title: { mr: 'रेशन कार्ड e-KYC सेवा', en: 'Ration Card e-KYC Service' },
        description: {
          mr: 'अन्न सुरक्षा योजनेसाठी रेशन कार्ड e-KYC, कुटुंब सदस्यांची पडताळणी आणि ऑनलाइन सहाय्य.',
          en: 'Ration card e-KYC verification, family member status check, and online assistance.',
        },
        cscIcon: 'farmer',
        documents: {
          mr: ['रेशन कार्ड (RC नंबर)', 'सर्व सदस्यांचे आधार कार्ड'],
          en: ['Ration Card (RC Number)', 'Aadhaar Cards of all family members'],
        },
      },
      {
        id: 'csc-pm-kisan',
        subItemId: 'health-farmer',
        title: { mr: 'PM किसान e-KYC', en: 'PM-Kisan e-KYC' },
        description: {
          mr: 'पीएम किसान सन्मान निधी e-KYC, हप्ता स्टेटस तपासणी, नमो शेतकरी निधी व डिजिटल ७/१२ उतारा.',
          en: 'PM-Kisan Samman Nidhi e-KYC, installment status check, Namo Shetkari & digital 7/12 extract.',
        },
        cscIcon: 'farmer',
        documents: {
          mr: ['शेतकऱ्याचे आधार कार्ड', 'जमिनीचा ७/१२ व ८अ उतारा', 'बँक पासबुक व मोबाईल नंबर'],
          en: ['Farmer Aadhaar Card', '7/12 & 8A Land Extract', 'Bank Passbook & Mobile Number'],
        },
      },
      {
        id: 'csc-income-cert',
        subItemId: 'certs-rto',
        title: { mr: 'उत्पन्नाचा दाखला व प्रमाणपत्रे', en: 'Income & Govt. Certificates' },
        description: {
          mr: 'उत्पन्न दाखला, अधिवास (Domicile), जात प्रमाणपत्र, नॉन-क्रिमीलेअर व EWS चे अधिकृत ऑनलाइन अर्ज.',
          en: 'Official Aaple Sarkar submissions for Income, Domicile, Caste, NCL, and EWS certificates.',
        },
        cscIcon: 'cert',
        documents: {
          mr: ['आधार कार्ड', '१ पासपोर्ट फोटो'],
          en: ['Aadhaar Card', '1 Passport photo'],
        },
      },
      // Additional CSC services revealed on "View All" or via sub-category filters
      {
        id: 'csc-voter-id',
        subItemId: 'cards',
        title: { mr: 'मतदान कार्ड व हरवलेले मतदान कार्ड', en: 'Voter ID & Lost Voter Card' },
        description: {
          mr: 'नवीन मतदार नोंदणी, पत्ता दुरुस्ती, मोबाईल लिंकिंग आणि हरवलेले मतदान कार्ड डाउनलोड/प्रिंट.',
          en: 'Fresh voter enrollment, address update, mobile linking, and duplicate Voter ID card print.',
        },
        cscIcon: 'id',
        documents: {
          mr: ['आधार कार्ड', 'पासपोर्ट फोटो व मोबाईल नंबर'],
          en: ['Aadhaar Card', 'Passport photo & mobile number'],
        },
      },
      {
        id: 'csc-maha-id',
        subItemId: 'cards',
        title: { mr: 'महा आयडी कार्ड (Maha ID)', en: 'Maha ID Card' },
        description: {
          mr: 'शासकीय सेवा व योजनांसाठी महा आयडी नोंदणी आणि डिजिटल कार्ड प्रिंट.',
          en: 'Quick Maha ID registration and printed card delivery for state services.',
        },
        cscIcon: 'id',
        documents: {
          mr: ['आधार कार्ड', 'चालू मोबाईल नंबर (OTP साठी)', 'पासपोर्ट फोटो'],
          en: ['Aadhaar Card', 'Active Mobile Number (OTP)', 'Passport Photo'],
        },
      },
      {
        id: 'csc-abha',
        subItemId: 'health-farmer',
        title: { mr: 'ABHA कार्ड (आरोग्य आयडी)', en: 'ABHA Health ID Card' },
        description: {
          mr: 'शासकीय व खाजगी रुग्णालयांसाठी डिजिटल ABHA आरोग्य आयडी कार्ड त्वरित बनवून मिळेल.',
          en: 'Instant ABHA digital health ID card creation and laminated print.',
        },
        cscIcon: 'health',
        documents: {
          mr: ['आधार कार्ड', 'मोबाईल नंबर (OTP साठी)'],
          en: ['Aadhaar Card', 'Mobile Number (for OTP)'],
        },
      },
      {
        id: 'csc-eshram',
        subItemId: 'cards',
        title: { mr: 'ई-श्रम कार्ड (E-Shram)', en: 'E-Shram Card' },
        description: {
          mr: 'असंघटित कामगारांसाठी ई-श्रम कार्ड नोंदणी, बँक तपशील अपडेट व कार्ड प्रिंट.',
          en: 'Unorganized worker E-Shram card registration, bank update, and card print.',
        },
        cscIcon: 'card',
        documents: {
          mr: ['आधार कार्ड', 'बँक पासबुक', 'मोबाईल नंबर'],
          en: ['Aadhaar Card', 'Bank Passbook', 'Mobile Number'],
        },
      },
      {
        id: 'csc-lost-rc',
        subItemId: 'certs-rto',
        title: { mr: 'हरवलेली RC (वाहन नोंदणी)', en: 'Lost Vehicle RC Print' },
        description: {
          mr: 'दुचाकी व चारचाकी वाहनाची हरवलेली RC ऑनलाइन डाउनलोड आणि टिकाऊ PVC स्मार्ट कार्ड प्रिंट.',
          en: 'Retrieve lost two-wheeler or four-wheeler RC online and print on durable PVC.',
        },
        cscIcon: 'rto',
        documents: {
          mr: ['वाहन क्रमांक', 'चेसिस/इंजिन नंबरचे शेवटचे ५ अंक', 'नोंदणीकृत मोबाईल नंबर'],
          en: ['Vehicle Number', 'Last 5 digits of Chassis/Engine No.', 'Registered Mobile Number'],
        },
      },
      {
        id: 'csc-lost-dl',
        subItemId: 'certs-rto',
        title: { mr: 'हरवलेले ड्रायव्हिंग लायसन्स (DL)', en: 'Lost Driving Licence (DL)' },
        description: {
          mr: 'हरवलेले ड्रायव्हिंग लायसन्स ऑनलाइन काढणे, स्टेटस तपासणे आणि स्मार्ट PVC प्रिंट.',
          en: 'Download lost driving licence online, check status, and print on durable PVC.',
        },
        cscIcon: 'rto',
        documents: {
          mr: ['लायसन्स क्रमांक', 'जन्मतारीख व आधार कार्ड', 'नोंदणीकृत मोबाईल नंबर'],
          en: ['Driving Licence Number', 'Date of Birth & Aadhaar Card', 'Registered Mobile Number'],
        },
      },
      {
        id: 'csc-exam-forms',
        subItemId: 'schemes',
        title: { mr: 'परीक्षा, नोकरी व शिष्यवृत्ती फॉर्म', en: 'Exam, Job & Scholarship Forms' },
        description: {
          mr: 'MPSC, पोलीस भरती, तलाठी, कॉलेज अ‍ॅडमिशन व महाडीबीटी शिष्यवृत्तीचे फॉर्म अचूक फोटो-सही साईजसह.',
          en: 'MPSC, Police Bharti, Talathi, college admissions & MahaDBT scholarships with exact upload sizing.',
        },
        cscIcon: 'cert',
        documents: {
          mr: ['१०वी / १२वी / पदवी गुणपत्रक', 'आधार व जात दाखला', 'ताजा फोटो व पांढऱ्या कागदावर सही'],
          en: ['10th / 12th / Degree Mark Sheets', 'Aadhaar & Caste Certificate', 'Recent photo & signature on white paper'],
        },
      },
      {
        id: 'csc-banking-bills',
        subItemId: 'certs-rto',
        title: { mr: 'AEPS बँकिंग', en: 'AEPS Banking' },
        description: {
          mr: 'आधार अंगठ्याद्वारे सर्व बँकांमधून पैसे काढणे, बॅलन्स तपासणी, बँक सीडिंग आणि एअरटेल पेमेंट बँक खाते.',
          en: 'Biometric Aadhaar cash withdrawal across all banks, balance check, bank seeding and Airtel Payment bank account.',
        },
        cscIcon: 'bank',
        documents: {
          mr: ['आधार कार्ड', 'मोबाईल नंबर'],
          en: ['Aadhaar Card', 'Mobile Number'],
        },
      },
    ],
  },
  {
    id: 'photography',
    title: { mr: 'फोटोग्राफी सेवा', en: 'Photography Services' },
    shortTitle: { mr: 'फोटोग्राफी', en: 'Photography' },
    tagline: {
      mr: 'लग्न, प्री-वेडिंग, बेबी शॉवर, वाढदिवस आणि ५ मिनिटांत Urgent पासपोर्ट फोटो',
      en: 'Weddings, pre-wedding, baby showers, birthdays & 5-minute urgent passport photos',
    },
    subItems: [
      { id: 'all', label: { mr: 'सर्व फोटोग्राफी', en: 'All Photography' } },
      { id: 'wedding', label: { mr: 'लग्न फोटोग्राफी', en: 'Wedding' } },
      { id: 'pre-wedding', label: { mr: 'प्री-वेडिंग', en: 'Pre-Wedding' } },
      { id: 'family', label: { mr: 'बेबी शॉवर व बर्थडे', en: 'Baby Shower & Birthday' } },
      { id: 'passport', label: { mr: 'पासपोर्ट व व्हिसा फोटो', en: 'Passport & Visa' } },
    ],
    promises: [
      { id: 'ph1', icon: 'sparkles', label: { mr: 'सॉफ्टबॉक्स स्टुडिओ लाइटिंग', en: 'Softbox Studio Lighting' } },
      { id: 'ph2', icon: 'check', label: { mr: '५ मिनिटांत Urgent पासपोर्ट फोटो', en: '5-Min Urgent Passport Photos' } },
      { id: 'ph3', icon: 'star', label: { mr: 'करिश्मा अल्बम व कलर करेक्शन', en: 'Karizma Albums & Retouching' } },
    ],
    cards: [
      {
        id: 'photo-wedding',
        subItemId: 'wedding',
        title: { mr: 'लग्न समारंभ फोटोग्राफी', en: 'Wedding Photography' },
        description: {
          mr: 'पारंपरिक महाराष्ट्रीयन लग्न विधी, कॅन्डिड पोर्ट्रेट आणि प्रीमियम करिश्मा अल्बमसह संपूर्ण कव्हरेज.',
          en: 'Traditional Maharashtrian rituals, candid moments, and family coverage with Karizma albums.',
        },
        visualKind: 'photo-wedding',
        imageSrc: STUDIO_ASSETS.weddingPortrait,
      },
      {
        id: 'photo-prewedding',
        subItemId: 'pre-wedding',
        title: { mr: 'प्री-वेडिंग शूट', en: 'Pre-Wedding Shoot' },
        description: {
          mr: 'आउटडोअर लोकेशनवर आकर्षक कपल पोर्ट्रेट आणि सेव्ह-द-डेट फोटोशूट.',
          en: 'Scenic outdoor couple portraits and Save-the-Date story photography.',
        },
        visualKind: 'photo-wedding',
        imageSrc: STUDIO_ASSETS.preWedding,
      },
      {
        id: 'photo-baby-birthday',
        subItemId: 'family',
        title: { mr: 'बेबी शॉवर व बर्थडे शूट', en: 'Baby Shower & Birthday Shoot' },
        description: {
          mr: 'डोहाळे जेवण, बारसे, पहिला वाढदिवस आणि कौटुंबिक कार्यक्रमांची प्रेमळ फोटोग्राफी.',
          en: 'Warm, joyful coverage for baby showers, naming ceremonies, and kids birthdays.',
        },
        visualKind: 'photo-studio',
        imageSrc: STUDIO_ASSETS.babyBirthday,
      },
      {
        id: 'photo-passport',
        subItemId: 'passport',
        title: { mr: 'पासपोर्ट साईज फोटो', en: 'Passport Size Photos' },
        description: {
          mr: 'परीक्षा फॉर्म, बँक, आधार/पॅन व सरकारी अर्जासाठी तात्काळ पासपोर्ट फोटो व डिजिटल कॉपी.',
          en: 'Crisp studio-lit passport photos with instant prints and digital copy for online forms.',
        },
        visualKind: 'photo-studio',
        imageSrc: STUDIO_ASSETS.passportPhotos,
      },
      {
        id: 'photo-visa-biodata',
        subItemId: 'passport',
        title: { mr: 'व्हिसा व बायोडाटा फोटो', en: 'Visa & Biodata Portrait' },
        description: {
          mr: 'आंतरराष्ट्रीय व्हिसा नियमांनुसार अचूक फोटो आणि लग्न बायोडाटासाठी आकर्षक पोर्ट्रेट.',
          en: 'Embassy-compliant visa photographs and polished portraits for marriage biodata.',
        },
        visualKind: 'photo-frame',
        imageSrc: STUDIO_ASSETS.biodataPortrait,
        imageClassName: 'object-top',
      },
    ],
  },
  {
    id: 'videography',
    title: { mr: 'व्हिडिओग्राफी सेवा', en: 'Videography Services' },
    shortTitle: { mr: 'व्हिडिओग्राफी', en: 'Videography' },
    tagline: {
      mr: 'लग्न व्हिडिओ शूटिंग, सिनेमॅटिक व्हिडिओ, व्हिडिओ एडिटिंग आणि रील्स व सोशल मीडिया व्हिडिओ',
      en: 'Wedding video shooting, cinematic videos, video editing & social media reels',
    },
    subItems: [
      { id: 'all', label: { mr: 'सर्व व्हिडिओग्राफी', en: 'All Videography' } },
    ],
    promises: [
      { id: 'v1', icon: 'video', label: { mr: 'लग्न व सिनेमॅटिक शूटिंग', en: 'Wedding & Cinematic Shoot' } },
      { id: 'v2', icon: 'sparkles', label: { mr: 'प्रोफेशनल व्हिडिओ एडिटिंग', en: 'Professional Video Editing' } },
      { id: 'v5', icon: 'truck', label: { mr: 'पेनड्राईव्ह / ऑनलाइन डिलिव्हरी', en: 'Pendrive & Online Delivery' } },
    ],
    cards: [
      {
        id: 'video-wedding',
        subItemId: 'all',
        title: { mr: 'लग्न व्हिडिओ शूटिंग', en: 'Wedding Video Shooting' },
        description: {
          mr: 'संपूर्ण लग्न सोहळ्याचे स्पष्ट व पारंपरिक व्हिडिओ शूटिंग आणि सुंदर पार्श्वसंगीतासह संकलन.',
          en: 'Complete wedding ceremony video shooting with crisp visuals and clear audio.',
        },
        visualKind: 'video-4k',
        imageSrc: STUDIO_ASSETS.weddingVideography,
      },
      {
        id: 'video-cinematic',
        subItemId: 'all',
        title: { mr: 'सिनेमॅटिक व्हिडिओ', en: 'Cinematic Video' },
        description: {
          mr: 'लग्न व खास कार्यक्रमासाठी आकर्षक सिनेमॅटिक टीझर व हायलाईट व्हिडिओ फिल्म.',
          en: 'Stylish cinematic highlight films and teasers for weddings and celebrations.',
        },
        visualKind: 'video-4k',
        imageSrc: STUDIO_ASSETS.preWedding,
      },
      {
        id: 'video-editing',
        subItemId: 'all',
        title: { mr: 'व्हिडिओ एडिटिंग', en: 'Video Editing' },
        description: {
          mr: 'लग्न, वाढदिवस व कार्यक्रमाच्या व्हिडिओचे आकर्षक टायटल, संगीत आणि कलर एडिटिंग.',
          en: 'Clean video editing with titles, music mixing, transitions, and color grading.',
        },
        visualKind: 'edit-restore',
        imageSrc: STUDIO_ASSETS.heroStudio,
      },
      {
        id: 'video-reels',
        subItemId: 'all',
        title: { mr: 'रील्स व सोशल मीडिया व्हिडिओ', en: 'Reels & Social Media Video' },
        description: {
          mr: 'इंस्टाग्राम रील्स, व्हॉट्सअ‍ॅप स्टेटस आणि व्यवसायाच्या जाहिरातीसाठी शॉर्ट व्हिडिओ.',
          en: 'Ready-to-post Instagram reels, WhatsApp status clips, and local promo videos.',
        },
        visualKind: 'photo-studio',
        imageSrc: STUDIO_ASSETS.weddingPortrait,
      },
    ],
  },
  {
    id: 'gifts',
    title: { mr: 'फोटो गिफ्ट व की-चेन', en: 'Photo Gifts & Keychains' },
    shortTitle: { mr: 'फोटो गिफ्ट्स', en: 'Photo Gifts' },
    tagline: {
      mr: 'फोटो की-चेन, कस्टम फोटो मग आणि सुंदर फोटो फ्रेम्स — WhatsApp वर थेट ऑर्डर करा',
      en: 'Custom photo keychains, printed photo mugs & photo frames — order directly on WhatsApp',
    },
    subItems: [
      { id: 'all', label: { mr: 'सर्व फोटो गिफ्ट्स', en: 'All Photo Gifts' } },
    ],
    promises: [
      { id: 'g1', icon: 'star', label: { mr: 'वैयक्तिकृत फोटो डिझाईन', en: 'Personalized Photo Design' } },
      { id: 'g2', icon: 'shield', label: { mr: 'उत्तम प्रिंट गुणवत्ता', en: 'Crisp Print Quality' } },
      { id: 'g3', icon: 'gift', label: { mr: 'भेटीसाठी सुंदर तयार', en: 'Gift-Ready Finish' } },
    ],
    cards: [
      {
        id: 'gift-mug',
        subItemId: 'all',
        title: { mr: 'फोटो मग (Photo Mug)', en: 'Custom Photo Mug' },
        description: {
          mr: 'तुमचा आवडता फोटो व नावासह आकर्षक सिरॅमिक फोटो मग — वाढदिवस व भेटीसाठी उत्तम.',
          en: 'Glossy ceramic photo mug customized with your favorite photograph and name.',
        },
        visualKind: 'gift-mug',
        imageSrc: STUDIO_ASSETS.photoMug,
      },
      {
        id: 'gift-keychain',
        subItemId: 'all',
        title: { mr: 'फोटो की-चेन (Photo Keychain)', en: 'Photo Keychain' },
        description: {
          mr: 'दुतर्फा फोटो प्रिंट असलेले हार्ट, राऊंड व स्क्वेअर अ‍ॅक्रेलिक/मेटल की-चेन.',
          en: 'Double-sided glossy acrylic & metal photo keychains in heart, round & square shapes.',
        },
        visualKind: 'gift-keychain',
        imageSrc: STUDIO_ASSETS.photoKeychain,
      },
      {
        id: 'gift-frame',
        subItemId: 'all',
        title: { mr: 'फोटो फ्रेम व फोटो गिफ्ट', en: 'Photo Frame & Custom Gift' },
        description: {
          mr: 'घर व भेटीसाठी सुंदर लाकडी, गोल्डन आणि कोलाज फोटो फ्रेम्स व कस्टम फोटो गिफ्ट्स.',
          en: 'Elegant wooden, brushed gold, and collage photo frames ready for gifting.',
        },
        visualKind: 'gift-frame',
        imageSrc: STUDIO_ASSETS.marathiFrames,
        imageClassName: 'object-bottom',
      },
    ],
  },
  {
    id: 'printing',
    title: { mr: 'प्रिंटिंग सेवा', en: 'Printing Services' },
    shortTitle: { mr: 'प्रिंटिंग', en: 'Printing' },
    tagline: {
      mr: 'कलर प्रिंट, झेरॉक्स, मोठ्या साईजचे फोटो प्रिंट, PDF स्कॅनिंग आणि लॅमिनेशन',
      en: 'Color prints, Xerox, large photo prints, PDF scanning & document lamination',
    },
    subItems: [
      { id: 'all', label: { mr: 'सर्व प्रिंटिंग', en: 'All Printing' } },
      { id: 'doc-print', label: { mr: 'कलर प्रिंट व झेरॉक्स', en: 'Color Print & Xerox' } },
      { id: 'photo-print', label: { mr: 'फोटो व मोठे प्रिंट्स', en: 'Photo Prints' } },
      { id: 'scan-lam', label: { mr: 'स्कॅनिंग, PDF व लॅमिनेशन', en: 'Scan, PDF & Lamination' } },
    ],
    promises: [
      { id: 'pr1', icon: 'check', label: { mr: 'तात्काळ प्रिंट आउट', en: 'Instant Printouts' } },
      { id: 'pr2', icon: 'sparkles', label: { mr: 'लॅब दर्जाचा फोटो पेपर', en: 'Lab-Grade Photo Paper' } },
      { id: 'pr3', icon: 'shield', label: { mr: 'मजबूत लॅमिनेशन संरक्षण', en: 'Waterproof Lamination' } },
    ],
    cards: [
      {
        id: 'print-color-xerox',
        subItemId: 'doc-print',
        title: { mr: 'कलर प्रिंट व झेरॉक्स', en: 'Color Print & Xerox' },
        description: {
          mr: 'WhatsApp वर पाठवलेले PDF, कागदपत्रे, मार्कशीट व सरकारी अर्जांचे स्पष्ट प्रिंट व झेरॉक्स.',
          en: 'Send files on WhatsApp for instant sharp color or B&W prints and clean Xerox copies.',
        },
        visualKind: 'print-color',
        imageSrc: STUDIO_ASSETS.printingDesk,
      },
      {
        id: 'print-photo-std',
        subItemId: 'photo-print',
        title: { mr: 'फोटो प्रिंटिंग', en: 'Photo Printing' },
        description: {
          mr: 'मोबाईलमधील आवडत्या फोटोंचे चमकदार आणि वर्षानुवर्षे न फिकटणारे 4x6 ते 8x12 लॅब प्रिंट.',
          en: 'Turn your phone gallery photos into crisp, fade-resistant 4x6 to 8x12 studio prints.',
        },
        visualKind: 'print-photo',
        imageSrc: STUDIO_ASSETS.glossyPhotoPrints,
      },
      {
        id: 'print-large-photo',
        subItemId: 'photo-print',
        title: { mr: 'मोठ्या साईजचे फोटो प्रिंट', en: 'Large Size Photo Prints' },
        description: {
          mr: 'लग्न व कौटुंबिक फोटोंचे 12x18 व 16x24 मोठ्या साईजमध्ये HD प्रिंटिंग आणि लॅमिनेशन फ्रेमिंग.',
          en: 'High-resolution 12x18 and 16x24 photo enlargements ready for wall framing.',
        },
        visualKind: 'photo-frame',
        imageSrc: STUDIO_ASSETS.marathiFrames,
        imageClassName: 'object-bottom',
      },
      {
        id: 'print-scan-lamination',
        subItemId: 'scan-lam',
        title: { mr: 'स्कॅनिंग, PDF व लॅमिनेशन', en: 'Scanning, PDF & Lamination' },
        description: {
          mr: 'महत्त्वाची प्रमाणपत्रे, ७/१२ व मार्कशीटचे HD PDF स्कॅनिंग, ई-मेल सहाय्य आणि लॅमिनेशन.',
          en: 'Clear PDF scanning and resizing for portals plus waterproof lamination for certificates.',
        },
        visualKind: 'print-lamination',
        imageSrc: STUDIO_ASSETS.docLamination,
      },
    ],
  },
  {
    id: 'editing',
    title: { mr: 'फोटो एडिटिंग', en: 'Photo Editing & Design' },
    shortTitle: { mr: 'एडिटिंग', en: 'Photo Editing' },
    tagline: {
      mr: 'जुने फोटो नवीन करणे, HD रिटचिंग, फोटो कोलाज आणि लग्न अल्बम डिझाईन',
      en: 'Old photo restoration, HD retouching, photo collages & wedding album design',
    },
    subItems: [
      { id: 'all', label: { mr: 'सर्व एडिटिंग', en: 'All Editing' } },
      { id: 'restore', label: { mr: 'जुने फोटो व रिटचिंग', en: 'Restoration & Retouch' } },
      { id: 'album', label: { mr: 'अल्बम व कोलाज', en: 'Albums & Collage' } },
    ],
    promises: [
      { id: 'e1', icon: 'sparkles', label: { mr: 'जुन्या फोटोंना रंगीत व स्पष्ट लूक', en: 'Colorize & Repair Old Photos' } },
      { id: 'e2', icon: 'star', label: { mr: 'प्रिंटपूर्वी डिझाईन पाहण्याची सोय', en: 'Preview Before Printing' } },
      { id: 'e3', icon: 'check', label: { mr: 'मराठी व इंग्लिश सुबक डिझाईन', en: 'Clean Marathi & English Layout' } },
    ],
    cards: [
      {
        id: 'edit-old-restore',
        subItemId: 'restore',
        title: { mr: 'जुने फोटो नवीन करणे', en: 'Old Photo Restoration' },
        description: {
          mr: 'फाटलेले, डाग पडलेले किंवा जुने ब्लॅक-अँड-व्हाईट कौटुंबिक फोटो अगदी नवीन व रंगीत करून मिळतात.',
          en: 'Carefully repair torn, faded, or B&W family portraits and restore natural color & clarity.',
        },
        visualKind: 'edit-restore',
        imageSrc: STUDIO_ASSETS.photoRestoration,
        imageClassName: 'origin-[22%_64%] scale-[1.88]',
      },
      {
        id: 'edit-hd-retouch',
        subItemId: 'restore',
        title: { mr: 'फोटो रिटचिंग व HD एडिटिंग', en: 'Photo Retouching & HD Editing' },
        description: {
          mr: 'बॅकग्राउंड बदलणे, कलर करेक्शन, क्लॅरिटी वाढवणे आणि नैसर्गिक स्टुडिओ फिनिश.',
          en: 'Clean background replacement, natural tone correction, and sharp HD enhancement.',
        },
        visualKind: 'photo-studio',
        imageSrc: STUDIO_ASSETS.heroStudio,
      },
      {
        id: 'edit-collage-frame',
        subItemId: 'album',
        title: { mr: 'फोटो कोलाज व फ्रेम डिझाईन', en: 'Photo Collage & Frame Design' },
        description: {
          mr: 'अनेक सुंदर फोटोंचा एकत्र कोलाज डिझाईन करून फ्रेमसह तयार करून मिळेल.',
          en: 'Combine your favorite family moments into a custom collage ready for framing.',
        },
        visualKind: 'photo-frame',
        imageSrc: STUDIO_ASSETS.marathiFrames,
        imageClassName: 'object-bottom',
      },
      {
        id: 'edit-wedding-album',
        subItemId: 'album',
        title: { mr: 'लग्न अल्बम डिझाईन', en: 'Wedding Album Design' },
        description: {
          mr: 'लग्न व साखरपुड्याचे आधुनिक करिश्मा अल्बम पेज डिझाईन व प्रिंटिंग.',
          en: 'Modern, balanced Karizma wedding album sheet layouts crafted with care.',
        },
        visualKind: 'edit-album',
        imageSrc: STUDIO_ASSETS.weddingAlbum,
      },
    ],
  },
  {
    id: 'pvc',
    title: { mr: 'PVC कार्ड प्रिंटिंग', en: 'PVC Card Printing' },
    shortTitle: { mr: 'PVC कार्ड', en: 'PVC Cards' },
    tagline: {
      mr: 'एटीएम सारखे मजबूत, वॉटरप्रूफ स्मार्ट PVC कार्ड — ५ मिनिटांत तयार',
      en: 'ATM-grade waterproof smart PVC cards printed clearly in 5 minutes',
    },
    subItems: [
      { id: 'all', label: { mr: 'सर्व PVC कार्ड्स', en: 'All PVC Cards' } },
      { id: 'id-pvc', label: { mr: 'आधार, पॅन व मतदान', en: 'Aadhaar, PAN & Voter' } },
      { id: 'health-pvc', label: { mr: 'आयुष्मान, ABHA व ई-श्रम', en: 'Ayushman, ABHA & E-Shram' } },
      { id: 'rto-pvc', label: { mr: 'वाहन RC व लायसन्स', en: 'Vehicle RC & DL' } },
    ],
    promises: [
      { id: 'pv1', icon: 'shield', label: { mr: '१००% वॉटरप्रूफ व टिकाऊ', en: '100% Waterproof & Durable' } },
      { id: 'pv2', icon: 'sparkles', label: { mr: 'स्पष्ट QR कोड व फोटो प्रिंट', en: 'Scannable HD QR & Photo' } },
      { id: 'pv3', icon: 'clock', label: { mr: '५ मिनिटांत तयार', en: 'Ready in 5 Minutes' } },
    ],
    cards: [
      {
        id: 'pvc-aadhaar',
        subItemId: 'id-pvc',
        title: { mr: 'आधार PVC स्मार्ट कार्ड', en: 'Aadhaar PVC Smart Card' },
        description: {
          mr: 'पर्समध्ये सहज राहणारे, पाण्याने खराब न होणारे स्पष्ट QR कोड असलेले आधार PVC कार्ड.',
          en: 'Wallet-friendly, crisp waterproof PVC Aadhaar card with scannable QR code.',
        },
        visualKind: 'pvc-aadhaar',
        imageSrc: STUDIO_ASSETS.pvcAadhaar,
      },
      {
        id: 'pvc-pan',
        subItemId: 'id-pvc',
        title: { mr: 'पॅन PVC कार्ड प्रिंट', en: 'PAN PVC Card Print' },
        description: {
          mr: 'ई-पॅन PDF मधून एटीएम दर्जाचे मजबूत पॅन PVC कार्ड त्वरित तयार करून मिळेल.',
          en: 'Convert your e-PAN PDF into an ATM-grade durable PVC card in minutes.',
        },
        visualKind: 'pvc-pan',
        imageSrc: STUDIO_ASSETS.pvcPan,
      },
      {
        id: 'pvc-voter',
        subItemId: 'id-pvc',
        title: { mr: 'मतदान PVC कार्ड', en: 'Voter ID PVC Card' },
        description: {
          mr: 'डिजिटल मतदान कार्डचे दोन्ही बाजूंनी स्पष्ट आणि टिकाऊ PVC प्रिंट.',
          en: 'Double-sided sharp PVC printing from your digital Voter ID.',
        },
        visualKind: 'pvc-voter',
        imageSrc: STUDIO_ASSETS.pvcVoter,
      },
      {
        id: 'pvc-health-cards',
        subItemId: 'health-pvc',
        title: { mr: 'आयुष्मान / ABHA / ई-श्रम PVC', en: 'Ayushman / ABHA / E-Shram PVC' },
        description: {
          mr: 'रुग्णालय व सरकारी कामासाठी नेहमी सोबत ठेवण्याजोगे आयुष्मान, ABHA व ई-श्रम PVC कार्ड.',
          en: 'Keep your Ayushman PM-JAY, ABHA health ID, and E-Shram cards protected on PVC.',
        },
        visualKind: 'pvc-health',
        imageSrc: STUDIO_ASSETS.pvcHealth,
      },
      {
        id: 'pvc-rto-cards',
        subItemId: 'rto-pvc',
        title: { mr: 'वाहन RC व ड्रायव्हिंग लायसन्स PVC', en: 'Vehicle RC & DL PVC Card' },
        description: {
          mr: 'दुचाकी/चारचाकीची RC आणि ड्रायव्हिंग लायसन्सचे टिकाऊ स्मार्ट PVC कार्ड.',
          en: 'Durable pocket-sized PVC print for Vehicle RC and Driving Licence.',
        },
        visualKind: 'pvc-rto',
        imageSrc: STUDIO_ASSETS.pvcRto,
      },
    ],
  },
];

export const TRUST_METRICS: TrustMetric[] = [
  {
    id: 'beneficiaries',
    value: { mr: '२,०००+', en: '2,000+' },
    label: { mr: 'समाधानी ग्राहक', en: 'Happy Customers' },
  },
  {
    id: 'verified',
    value: { mr: 'Verified', en: 'Verified' },
    label: { mr: 'CSC केंद्र', en: 'CSC Center' },
  },
  {
    id: 'since',
    value: { mr: '२०२०', en: '2020' },
    label: { mr: 'पासून सेवेत', en: 'Serving Since' },
  },
  {
    id: 'schemes',
    value: { mr: '१५+', en: '15+' },
    label: { mr: 'सरकारी योजना व सेवा', en: 'Govt. Schemes' },
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    rating: 5,
    review: {
      mr: 'लाडकी बहीण योजनेचा फॉर्म खूप लवकर भरून मिळाला. सर्व कागदपत्रे व्यवस्थित तपासून दिली, पुन्हा हेलपाटे मारावे लागले नाहीत.',
      en: 'My Ladki Bahin Yojana form was completed smoothly and quickly. They checked every document carefully so I didn’t have to make multiple trips.',
    },
    name: { mr: 'सुनीता पाटील', en: 'Sunita Patil' },
    serviceTag: { mr: 'लाडकी बहीण योजना', en: 'Ladki Bahin Yojana' },
    area: { mr: 'वडरपुरा', en: 'Wadarpura' },
  },
  {
    id: 'rev-2',
    rating: 5,
    review: {
      mr: 'MPSC फॉर्मसाठी आलो होतो, फोटो साईज आणि डॉक्युमेंट अपलोड सगळं व्यवस्थित झालं. वेळेवर प्रिंट पावती सुद्धा मिळाली.',
      en: 'Visited for my MPSC exam form—photo resizing, document upload, and submission were all handled neatly with an instant printed receipt.',
    },
    name: { mr: 'रमेश गायकवाड', en: 'Ramesh Gaikwad' },
    serviceTag: { mr: 'परीक्षा फॉर्म', en: 'Exam Form' },
    area: { mr: 'अमरावती', en: 'Amravati' },
  },
  {
    id: 'rev-3',
    rating: 5,
    review: {
      mr: 'Photo Keychain आणि Custom Chai Cup सगळ्यांना खूप आवडल्या! प्रिंटची Quality भारी आहे आणि त्याच दिवशी तयार करून मिळाले.',
      en: 'Everyone loved the Photo Keychains and Custom Chai Cups! Print clarity is crisp and the order was ready the very same day.',
    },
    name: { mr: 'प्रिया देशमुख', en: 'Priya Deshmukh' },
    serviceTag: { mr: 'Photo Keychain', en: 'Photo Keychain' },
    area: { mr: 'वडरपुरा', en: 'Wadarpura' },
  },
  {
    id: 'rev-4',
    rating: 5,
    review: {
      mr: 'अर्जंट पासपोर्ट फोटो आणि आधार PVC कार्ड फक्त १५ मिनिटांत मिळाले. फोटोची क्लॅरिटी आणि लॅमिनेशन एकदम उत्तम आहे.',
      en: 'Got urgent passport photos and an Aadhaar PVC card in just 15 minutes. Photo clarity and lamination quality are top-notch.',
    },
    name: { mr: 'अमित वानखडे', en: 'Amit Wankhade' },
    serviceTag: { mr: 'पासपोर्ट फोटो व PVC', en: 'Passport Photo & PVC' },
    area: { mr: 'पंचशील नगर', en: 'Panchsheel Nagar' },
  },
  {
    id: 'rev-5',
    rating: 5,
    review: {
      mr: 'माझ्या मुलीच्या लग्नाची फोटोग्राफी आणि व्हिडिओग्राफी आकाश स्टुडिओने केली. अल्बम आणि एडिटिंग पाहून सगळे नातेवाईक खुश झाले.',
      en: 'Akash Studio covered my daughter’s wedding photography and videography. Everyone in the family loved the album and video editing.',
    },
    name: { mr: 'संजय इंगळे', en: 'Sanjay Ingale' },
    serviceTag: { mr: 'लग्न फोटोग्राफी', en: 'Wedding Photography' },
    area: { mr: 'अमरावती', en: 'Amravati' },
  },
  {
    id: 'rev-6',
    rating: 5,
    review: {
      mr: 'पॅन कार्ड दुरुस्ती आणि रेशन कार्ड E-KYC साठी खूप मदत झाली. प्रत्येक स्टेप समजावून सांगितली आणि काम वेळेत पूर्ण केले.',
      en: 'Very helpful for PAN card correction and Ration Card e-KYC. They explained every step clearly and completed the work on time.',
    },
    name: { mr: 'कविता मोरे', en: 'Kavita More' },
    serviceTag: { mr: 'पॅन व E-KYC सेवा', en: 'PAN & e-KYC Service' },
    area: { mr: 'वडरपुरा', en: 'Wadarpura' },
  },
];

export const UI_COPY: Record<
  Language,
  {
    header: {
      brand: string;
      subtitle: string;
      verifiedBadge: string;
      callBtn: string;
      toggleBtn: string;
      toggleAria: string;
      menuAria: string;
      drawerTitle: string;
      nav: {
        csc: string;
        photo: string;
        gifts: string;
        location: string;
      };
    };
    hero: {
      location: string;
      titleLine1: string;
      titleLine2: string;
      subtitle: string;
      callBtn: string;
      whatsappBtn: string;
      whatsappGroupBtn: string;
    };
    workspace: {
      sectionTitle: string;
      sectionSubtitle: string;
      sidebarHeading: string;
      topTag: string;
      shareBtn: string;
      bookNowBtn: string;
      docsBtnOpen: string;
      docsBtnClose: string;
      viewAllCscBtn: string;
      showLessCscBtn: string;
      openDocsTabBtn: string;
      importantDocsTitle: string;
      importantDocsSub: string;
      docsTipLabel: string;
      docsTipText: string;
      docsInquiryBtn: string;
    };
    trust: {
      badges: string[];
    };
    testimonials: {
      heading: string;
      subheading: string;
    };
    location: {
      heading: string;
      addressLabel: string;
      addressText: string;
      timingLabel: string;
      timingText: string;
      phoneLabel: string;
      directionsBtn: string;
    };
    footer: {
      brand: string;
      about: string;
      phoneBtn: string;
      waBtn: string;
      waGroupBtn: string;
      cscHeading: string;
      studioHeading: string;
      cscLinks: Array<{ subItemId: string; label: string }>;
      studioLinks: Array<{ categoryId: 'photography' | 'videography' | 'gifts' | 'pvc'; label: string }>;
      copyright: string;
      madeFor: string;
    };
    floatingWa: {
      label: string;
      message: string;
    };
  }
> = {
  mr: {
    header: {
      brand: 'आकाश डिजिटल फोटो स्टुडिओ',
      subtitle: 'व कॉमन सर्व्हिस सेंटर • पंचशील नगर, अमरावती',
      verifiedBadge: 'Verified CSC',
      callBtn: 'फोन करा',
      toggleBtn: 'English',
      toggleAria: 'Switch language to English',
      menuAria: 'सेवा मेन्यू उघडा',
      drawerTitle: 'आमच्या सेवा',
      nav: {
        csc: 'CSC सेवा',
        photo: 'फोटोग्राफी',
        gifts: 'फोटो गिफ्ट्स',
        location: 'संपर्क',
      },
    },
    hero: {
      location: 'पंचशील नगर, वडरपुरा, अमरावती',
      titleLine1: 'आकाश डिजिटल फोटो स्टुडिओ',
      titleLine2: 'व कॉमन सर्व्हिस सेंटर',
      subtitle: 'सरकारी योजना • फोटोग्राफी • व्हिडिओग्राफी • प्रिंटिंग व PVC कार्ड',
      callBtn: 'आत्ता फोन करा',
      whatsappBtn: 'WhatsApp',
      whatsappGroupBtn: '📲 WhatsApp ग्रुप जॉईन करा!',
    },
    workspace: {
      sectionTitle: 'आमच्या सेवा',
      sectionSubtitle: 'विभाग निवडा — सरकारी योजना, कागदपत्रे, फोटोग्राफी, व्हिडिओ व गिफ्ट्स एकाच ठिकाणी',
      sidebarHeading: 'सेवा विभाग',
      topTag: '★ Top',
      shareBtn: 'WhatsApp वर विचारा',
      bookNowBtn: 'बुक करा',
      docsBtnOpen: 'आवश्यक कागदपत्रे पहा',
      docsBtnClose: 'कागदपत्रे लपवा',
      viewAllCscBtn: 'सर्व CSC सेवा पहा',
      showLessCscBtn: 'फक्त प्रमुख ६ सेवा पहा',
      openDocsTabBtn: 'प्रमुख कागदपत्रांची यादी पहा →',
      importantDocsTitle: 'प्रमुख आवश्यक कागदपत्रे',
      importantDocsSub: 'शासकीय योजना व ऑनलाइन अर्जांसाठी लागणारी कागदपत्रे सोबत आणा — हेलपाटे वाचवा',
      docsTipLabel: 'टीप:',
      docsTipText: 'योजनेनुसार कागदपत्रे बदलू शकतात. येण्यापूर्वी WhatsApp वर विचारून घेतल्यास काम लवकर होते.',
      docsInquiryBtn: 'WhatsApp वर चौकशी करा',
    },
    trust: {
      badges: ['Govt. of India', 'Digital India'],
    },
    testimonials: {
      heading: 'लोक काय म्हणतात',
      subheading: 'वडरपुरा व अमरावतीतील ग्राहकांचे विश्वासार्ह अनुभव',
    },
    location: {
      heading: 'येथे भेट द्या',
      addressLabel: 'पत्ता',
      addressText: 'पंचशील नगर, महात्मा फुले सभागृह, वडरपुरा, अमरावती, महाराष्ट्र',
      timingLabel: 'वेळ',
      timingText: 'सकाळी १०:०० – रात्री ८:००',
      phoneLabel: 'संपर्क क्रमांक',
      directionsBtn: 'Google Maps वर Directions घ्या',
    },
    footer: {
      brand: 'आकाश डिजिटल फोटो स्टुडिओ व कॉमन सर्व्हिस सेंटर',
      about: 'पंचशील नगर, अमरावतीचे अधिकृत कॉमन सर्व्हिस सेंटर आणि डिजिटल फोटो स्टुडिओ.',
      phoneBtn: '9518761987',
      waBtn: 'WhatsApp',
      waGroupBtn: '📲 WhatsApp ग्रुप जॉईन करा!',
      cscHeading: 'ऑनलाईन व डिजिटल सेवा',
      studioHeading: 'फोटो स्टुडिओ & प्रिंटिंग',
      cscLinks: [
        { subItemId: 'schemes', label: 'लाडकी बहीण व शासकीय योजना' },
        { subItemId: 'cards', label: 'पॅन / आधार / मतदान कार्ड' },
        { subItemId: 'health-farmer', label: 'आयुष्मान / रेशन / PM किसान' },
        { subItemId: 'documents-guide', label: 'आवश्यक कागदपत्रे यादी' },
      ],
      studioLinks: [
        { categoryId: 'photography', label: 'लग्न व पासपोर्ट फोटोग्राफी' },
        { categoryId: 'videography', label: 'लग्न व सिनेमॅटिक व्हिडिओग्राफी' },
        { categoryId: 'gifts', label: 'फोटो की-चेन, मग व फ्रेम्स' },
        { categoryId: 'pvc', label: 'PVC स्मार्ट कार्ड प्रिंटिंग' },
      ],
      copyright: '© २०२० आकाश डिजिटल फोटो स्टुडिओ व कॉमन सर्व्हिस सेंटर, अमरावती',
      madeFor: 'पंचशील नगर, अमरावतीसाठी प्रेमाने तयार',
    },
    floatingWa: {
      label: 'WhatsApp वर संपर्क साधा',
      message: 'नमस्कार आकाश डिजिटल फोटो स्टुडिओ व कॉमन सर्व्हिस सेंटर, अमरावती! मला सेवेबद्दल माहिती हवी आहे.',
    },
  },
  en: {
    header: {
      brand: 'Akash Digital Photo Studio',
      subtitle: '& Common Service Center • Panchsheel Nagar, Amravati',
      verifiedBadge: 'Verified CSC',
      callBtn: 'Call Now',
      toggleBtn: 'मराठी',
      toggleAria: 'भाषा मराठीत बदला',
      menuAria: 'Open services menu',
      drawerTitle: 'Our Services',
      nav: {
        csc: 'CSC Services',
        photo: 'Photography',
        gifts: 'Photo Gifts',
        location: 'Visit Us',
      },
    },
    hero: {
      location: 'Panchsheel Nagar, Wadarpura, Amravati',
      titleLine1: 'Akash Digital Photo Studio',
      titleLine2: '& Common Service Center',
      subtitle: 'Government Schemes • Photography • Videography • Printing & PVC Cards',
      callBtn: 'Call Now',
      whatsappBtn: 'WhatsApp',
      whatsappGroupBtn: '📲 Join WhatsApp Group!',
    },
    workspace: {
      sectionTitle: 'Our Services',
      sectionSubtitle: 'Select a category for government schemes, documents, photography, 4K video & custom gifts',
      sidebarHeading: 'Service Categories',
      topTag: '★ Top',
      shareBtn: 'Ask on WhatsApp',
      bookNowBtn: 'Book Now',
      docsBtnOpen: 'Required Documents',
      docsBtnClose: 'Hide Documents',
      viewAllCscBtn: 'View All CSC Services',
      showLessCscBtn: 'Show Top 6 Services',
      openDocsTabBtn: 'View Required Documents Guide →',
      importantDocsTitle: 'Important Documents',
      importantDocsSub: 'Keep these common documents ready for government schemes & online applications',
      docsTipLabel: 'Tip:',
      docsTipText: 'Required documents may vary by scheme. Message us on WhatsApp before visiting to save time.',
      docsInquiryBtn: 'Ask on WhatsApp',
    },
    trust: {
      badges: ['Govt. of India', 'Digital India'],
    },
    testimonials: {
      heading: 'What People Say',
      subheading: 'Trusted by families and students across Wadarpura & Amravati',
    },
    location: {
      heading: 'Visit Our Center',
      addressLabel: 'Address',
      addressText: 'Panchsheel Nagar, Mahatma Phule Sabhagruh, Wadarpura, Amravati, Maharashtra',
      timingLabel: 'Timings',
      timingText: '10:00 AM – 8:00 PM',
      phoneLabel: 'Phone Numbers',
      directionsBtn: 'Get Directions on Google Maps',
    },
    footer: {
      brand: 'Akash Digital Photo Studio & Common Service Center',
      about: 'Authorized Common Service Center & Digital Photo Studio in Panchsheel Nagar, Amravati.',
      phoneBtn: '9518761987',
      waBtn: 'WhatsApp',
      waGroupBtn: '📲 Join WhatsApp Group!',
      cscHeading: 'Online & Digital Services',
      studioHeading: 'Photo Studio & Printing',
      cscLinks: [
        { subItemId: 'schemes', label: 'Ladki Bahin & Govt. Schemes' },
        { subItemId: 'cards', label: 'PAN / Aadhaar / Voter ID' },
        { subItemId: 'health-farmer', label: 'Ayushman / Ration / PM-Kisan' },
        { subItemId: 'documents-guide', label: 'Required Documents List' },
      ],
      studioLinks: [
        { categoryId: 'photography', label: 'Wedding & Passport Photography' },
        { categoryId: 'videography', label: 'Wedding & Cinematic Videography' },
        { categoryId: 'gifts', label: 'Photo Keychains, Mugs & Frames' },
        { categoryId: 'pvc', label: 'PVC Smart Card Printing' },
      ],
      copyright: '© 2020 Akash Digital Photo Studio & Common Service Center, Amravati',
      madeFor: 'Built with care for Panchsheel Nagar, Amravati',
    },
    floatingWa: {
      label: 'Chat on WhatsApp',
      message: 'Hello Akash Digital Photo Studio & Common Service Center, Amravati! I would like to inquire about your services.',
    },
  },
};
