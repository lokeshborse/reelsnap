export type LanguageCode =
  | 'en'
  | 'hi'
  | 'es'
  | 'pt'
  | 'fr'
  | 'de'
  | 'it'
  | 'ru'
  | 'ar'
  | 'ja'
  | 'ko'
  | 'zh'
  | 'id'
  | 'tr'
  | 'vi'
  | 'th'
  | 'ms'
  | 'nl'
  | 'pl'
  | 'uk'
  | 'cs'
  | 'ro'
  | 'sk'
  | 'sv'
  | 'fa'
  | 'bn'
  | 'ur'
  | 'tl'
  | 'el'
  | 'hu'
  | 'da'
  | 'fi'
  | 'no'
  | 'he';

export type LocaleMeta = {
  code: LanguageCode;
  countryCode: string;
  countryName: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
};

export type TranslationPack = {
  seo: {
    title: string;
    description: string;
  };
  nav: {
    downloader: string;
    howToUse: string;
    formats: string;
    faq: string;
    selectLanguage: string;
    searchCountry: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    modeAll: string;
    modeVideo: string;
    modePhoto: string;
    modeCarousel: string;
    inputPlaceholder: string;
    pasteButton: string;
    clearButton: string;
    downloadButton: string;
    fetchingButton: string;
    supportedNote: string;
    clipboardError: string;
  };
  result: {
    readyTitle: string;
    videoLabel: string;
    photoLabel: string;
    downloadVideo: string;
    downloadPhoto: string;
    downloadAll: string;
    downloading: string;
    openOriginal: string;
    itemsFound: string;
    newSearch: string;
    previewUnavailable: string;
  };
  errors: {
    INVALID_URL: string;
    UNSUPPORTED_URL: string;
    PRIVATE_OR_LOGIN_REQUIRED: string;
    NOT_FOUND: string;
    RATE_LIMITED: string;
    EXTRACTION_FAILED: string;
    NETWORK_ERROR: string;
    tryChecklistTitle: string;
    tryChecklistItems: [string, string, string];
  };
  guide: {
    sectionTitle: string;
    sectionSubtitle: string;
    steps: [
      { number: string; title: string; description: string },
      { number: string; title: string; description: string },
      { number: string; title: string; description: string },
    ];
  };
  formats: {
    sectionTitle: string;
    sectionSubtitle: string;
    cards: [
      { title: string; meta: string; description: string },
      { title: string; meta: string; description: string },
      { title: string; meta: string; description: string },
      { title: string; meta: string; description: string },
    ];
  };
  faq: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: Array<{ question: string; answer: string }>;
  };
  footer: {
    disclaimer: string;
    globalLanguages: string;
    copyright: string;
  };
};

export const LOCALES: LocaleMeta[] = [
  { code: 'en', countryCode: 'US', countryName: 'United States', nativeName: 'English', dir: 'ltr' },
  { code: 'hi', countryCode: 'IN', countryName: 'India', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'es', countryCode: 'ES', countryName: 'Spain', nativeName: 'Español', dir: 'ltr' },
  { code: 'pt', countryCode: 'BR', countryName: 'Brazil', nativeName: 'Português', dir: 'ltr' },
  { code: 'fr', countryCode: 'FR', countryName: 'France', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', countryCode: 'DE', countryName: 'Germany', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'it', countryCode: 'IT', countryName: 'Italy', nativeName: 'Italiano', dir: 'ltr' },
  { code: 'ru', countryCode: 'RU', countryName: 'Russia', nativeName: 'Русский', dir: 'ltr' },
  { code: 'ar', countryCode: 'SA', countryName: 'Saudi Arabia', nativeName: 'العربية', dir: 'rtl' },
  { code: 'ja', countryCode: 'JP', countryName: 'Japan', nativeName: '日本語', dir: 'ltr' },
  { code: 'ko', countryCode: 'KR', countryName: 'South Korea', nativeName: '한국어', dir: 'ltr' },
  { code: 'zh', countryCode: 'CN', countryName: 'China', nativeName: '中文', dir: 'ltr' },
  { code: 'id', countryCode: 'ID', countryName: 'Indonesia', nativeName: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'tr', countryCode: 'TR', countryName: 'Turkey', nativeName: 'Türkçe', dir: 'ltr' },
  { code: 'vi', countryCode: 'VN', countryName: 'Vietnam', nativeName: 'Tiếng Việt', dir: 'ltr' },
  { code: 'th', countryCode: 'TH', countryName: 'Thailand', nativeName: 'ไทย', dir: 'ltr' },
  { code: 'ms', countryCode: 'MY', countryName: 'Malaysia', nativeName: 'Bahasa Melayu', dir: 'ltr' },
  { code: 'nl', countryCode: 'NL', countryName: 'Netherlands', nativeName: 'Nederlands', dir: 'ltr' },
  { code: 'pl', countryCode: 'PL', countryName: 'Poland', nativeName: 'Polski', dir: 'ltr' },
  { code: 'uk', countryCode: 'UA', countryName: 'Ukraine', nativeName: 'Українська', dir: 'ltr' },
  { code: 'cs', countryCode: 'CZ', countryName: 'Czechia', nativeName: 'Čeština', dir: 'ltr' },
  { code: 'ro', countryCode: 'RO', countryName: 'Romania', nativeName: 'Română', dir: 'ltr' },
  { code: 'sk', countryCode: 'SK', countryName: 'Slovakia', nativeName: 'Slovenčina', dir: 'ltr' },
  { code: 'sv', countryCode: 'SE', countryName: 'Sweden', nativeName: 'Svenska', dir: 'ltr' },
  { code: 'fa', countryCode: 'IR', countryName: 'Iran', nativeName: 'فارسی', dir: 'rtl' },
  { code: 'bn', countryCode: 'BD', countryName: 'Bangladesh', nativeName: 'বাংলা', dir: 'ltr' },
  { code: 'ur', countryCode: 'PK', countryName: 'Pakistan', nativeName: 'اردو', dir: 'rtl' },
  { code: 'tl', countryCode: 'PH', countryName: 'Philippines', nativeName: 'Filipino', dir: 'ltr' },
  { code: 'el', countryCode: 'GR', countryName: 'Greece', nativeName: 'Ελληνικά', dir: 'ltr' },
  { code: 'hu', countryCode: 'HU', countryName: 'Hungary', nativeName: 'Magyar', dir: 'ltr' },
  { code: 'da', countryCode: 'DK', countryName: 'Denmark', nativeName: 'Dansk', dir: 'ltr' },
  { code: 'fi', countryCode: 'FI', countryName: 'Finland', nativeName: 'Suomi', dir: 'ltr' },
  { code: 'no', countryCode: 'NO', countryName: 'Norway', nativeName: 'Norsk', dir: 'ltr' },
  { code: 'he', countryCode: 'IL', countryName: 'Israel', nativeName: 'עברית', dir: 'rtl' },
];

const EN: TranslationPack = {
  seo: {
    title: 'ReelSnap – Free Instagram Video, Reels, Story, Photo Downloader',
    description:
      'Download Instagram videos, Reels, Stories, Photos, and Highlights in original HD MP4 and JPG for free—no login, no watermark.',
  },
  nav: {
    downloader: 'Downloader',
    howToUse: 'How to Use',
    formats: 'Formats',
    faq: 'FAQ',
    selectLanguage: 'Country & Language',
    searchCountry: 'Search country or language...',
  },
  hero: {
    headline: 'Download Instagram media in original HD',
    subheadline:
      'Paste any public Instagram Video, Reel, Story, Photo, or Highlight URL below to save clean MP4 and JPG files—fast, free, and without watermarks.',
    modeAll: 'All Media',
    modeVideo: 'Videos & Reels',
    modePhoto: 'Photos',
    modeCarousel: 'Carousels',
    inputPlaceholder: 'Paste any Instagram, Reel, Story, or Highlight link...',
    pasteButton: 'Paste',
    clearButton: 'Clear',
    downloadButton: 'Download',
    fetchingButton: 'Fetching...',
    supportedNote: 'Works with Videos, Reels, Stories, Photos, Highlights & Carousels · Free forever',
    clipboardError: 'Clipboard access blocked. Press Ctrl+V or long-press to paste your link.',
  },
  result: {
    readyTitle: 'Ready to download',
    videoLabel: 'HD Video · MP4',
    photoLabel: 'Original Photo · JPG',
    downloadVideo: 'Download Video',
    downloadPhoto: 'Download Photo',
    downloadAll: 'Download All',
    downloading: 'Saving...',
    openOriginal: 'Open Original',
    itemsFound: 'files ready',
    newSearch: 'Download another link',
    previewUnavailable: 'Preview blocked by CDN — click Download to save file',
  },
  errors: {
    INVALID_URL: 'Please paste a valid Instagram link.',
    UNSUPPORTED_URL: 'Paste a public Instagram Video, Reel, Photo, Story, or Highlight link.',
    PRIVATE_OR_LOGIN_REQUIRED:
      'Unable to fetch this media. Make sure the account is Public and the link can be viewed without logging in.',
    NOT_FOUND: 'This post or profile was not found or may have been deleted.',
    RATE_LIMITED: 'Instagram temporarily rate-limited public requests. Please wait a few seconds and try again.',
    EXTRACTION_FAILED: 'We could not extract media from that link right now. Please try again shortly.',
    NETWORK_ERROR: 'Network error while contacting the server. Check your connection and retry.',
    tryChecklistTitle: 'Quick checklist',
    tryChecklistItems: [
      'Confirm the Instagram profile is Public (private accounts cannot be accessed without login).',
      'Copy the link directly via Share → Copy Link from the post, Reel, Story, Highlight, or Profile.',
      'If the link still fails, wait a few seconds and try again.',
    ],
  },
  guide: {
    sectionTitle: 'How to download Instagram videos and photos',
    sectionSubtitle: 'Works directly in Chrome, Safari, and Edge on Android, iPhone, Windows, and macOS without installing apps.',
    steps: [
      {
        number: '01',
        title: 'Copy the Instagram link',
        description:
          'Open Instagram on your phone or browser, tap the Share icon or three-dot menu on any public Reel, video, or photo post, and choose Copy Link.',
      },
      {
        number: '02',
        title: 'Paste the URL into ReelSnap',
        description:
          'Return here, tap Paste (or press Ctrl+V) inside the link box above, and click Download. ReelSnap extracts every photo and video automatically.',
      },
      {
        number: '03',
        title: 'Save in original HD quality',
        description:
          'Click Download Video or Download Photo beneath each preview to save the full-resolution MP4 or JPG directly to your device gallery or Downloads folder.',
      },
    ],
  },
  formats: {
    sectionTitle: 'Built for every public Instagram format',
    sectionSubtitle: 'No paid API keys, no watermarks, and no quality downgrade.',
    cards: [
      {
        title: 'Reels & Videos in HD MP4',
        meta: 'MP4 · Original audio included',
        description:
          'Save vertical Reels and feed videos in their original resolution and bitrate with synchronized audio—ready for offline viewing or editing.',
      },
      {
        title: 'Full-Resolution Post Photos',
        meta: 'JPG · Uncompressed source',
        description:
          'Extract crisp portrait, square, and landscape Instagram photos directly from the CDN without screenshot blur or cropping.',
      },
      {
        title: 'Multi-Slide Carousels',
        meta: 'Photos & Videos · Batch save',
        description:
          'Paste a single carousel URL to list every slide in one place, letting you download individual items or save the full set.',
      },
      {
        title: 'Private, Free & Global',
        meta: 'No login · 26 languages',
        description:
          'ReelSnap never asks for your Instagram password, stores zero downloaded files on servers, and adapts to your country and language.',
      },
    ],
  },
  faq: {
    sectionTitle: 'Frequently asked questions',
    sectionSubtitle: 'Everything you need to know about downloading Instagram videos and photos safely.',
    items: [
      {
        question: 'Is ReelSnap completely free with no paid API or subscription?',
        answer:
          'Yes. ReelSnap uses free public web extraction on our server with no subscription fees, no paid third-party API required, and no download caps.',
      },
      {
        question: 'Can I download both Instagram videos and post images?',
        answer:
          'Yes. Paste any public Reel, feed video, single photo, or mixed carousel link and ReelSnap automatically detects whether each slide is an MP4 video or JPG photo.',
      },
      {
        question: 'Where are downloaded videos and images saved on my device?',
        answer:
          'On Android and desktop browsers, files save directly to your Downloads folder and appear in your Gallery. On iPhone Safari, tap Download and check the Files app under Downloads to save to Photos.',
      },
      {
        question: 'Why does a private Instagram link not download?',
        answer:
          'ReelSnap respects user privacy and does not bypass login screens. Only posts shared by Public Instagram accounts can be retrieved.',
      },
      {
        question: 'Do downloaded Reels or photos contain any watermark?',
        answer:
          'No. Every file is streamed directly from Instagram’s original media file without added logos, watermarks, or compression.',
      },
      {
        question: 'Can I switch the interface to my country’s language?',
        answer:
          'Yes. Use the country and language switcher in the top right corner to browse ReelSnap in 34 country languages including English, Hindi, Spanish, Portuguese, French, German, Italian, Russian, Arabic, Japanese, Korean, Chinese, Indonesian, Turkish, Vietnamese, Thai, Malay, Dutch, Polish, Ukrainian, and more.',
      },
    ],
  },
  footer: {
    disclaimer:
      'ReelSnap is an independent web utility and is not affiliated with Instagram or Meta. Please respect copyright and only download public content you have permission to save.',
    globalLanguages: 'Available worldwide in',
    copyright: 'ReelSnap. Free Instagram Media Downloader.',
  },
};

const HI: TranslationPack = {
  seo: {
    title: 'ReelSnap – फ्री Instagram वीडियो, रील्स और फोटो डाउनलोडर',
    description:
      'Instagram वीडियो, Reels, फोटो और कैरोसेल HD MP4 और JPG में मुफ्त डाउनलोड करें। बस पब्लिक लिंक पेस्ट करें—बिना लॉगिन, बिना वॉटरमार्क।',
  },
  nav: {
    downloader: 'डाउनलोडर',
    howToUse: 'कैसे उपयोग करें',
    formats: 'फॉर्मेट्स',
    faq: 'सवाल-जवाब',
    selectLanguage: 'देश और भाषा',
    searchCountry: 'देश या भाषा खोजें...',
  },
  hero: {
    headline: 'Instagram वीडियो और फोटो ओरिजिनल HD में डाउनलोड करें',
    subheadline:
      'किसी भी पब्लिक Instagram Reel, वीडियो, फोटो या कैरोसेल का लिंक नीचे पेस्ट करें और सीधे MP4 या JPG मुफ्त सेव करें—बिना लॉगिन और बिना वॉटरमार्क।',
    modeAll: 'सभी मीडिया',
    modeVideo: 'वीडियो व Reels',
    modePhoto: 'फोटो',
    modeCarousel: 'कैरोसेल',
    inputPlaceholder: 'Instagram पोस्ट, रील या फोटो का लिंक यहाँ पेस्ट करें...',
    pasteButton: 'पेस्ट करें',
    clearButton: 'साफ़ करें',
    downloadButton: 'डाउनलोड करें',
    fetchingButton: 'खोजा जा रहा है...',
    supportedNote: 'पब्लिक पोस्ट, Reels, IGTV, फोटो और कैरोसेल सपोर्ट · हमेशा के लिए मुफ्त',
    clipboardError: 'क्लिपबोर्ड एक्सेस ब्लॉक है। लिंक पेस्ट करने के लिए Ctrl+V या लॉन्ग-प्रेस करें।',
  },
  result: {
    readyTitle: 'डाउनलोड के लिए तैयार',
    videoLabel: 'HD वीडियो · MP4',
    photoLabel: 'ओरिजिनल फोटो · JPG',
    downloadVideo: 'वीडियो डाउनलोड करें',
    downloadPhoto: 'फोटो डाउनलोड करें',
    downloadAll: 'सभी डाउनलोड करें',
    downloading: 'सेव हो रहा है...',
    openOriginal: 'Instagram पर खोलें',
    itemsFound: 'फ़ाइलें तैयार',
    newSearch: 'दूसरा लिंक डाउनलोड करें',
    previewUnavailable: 'प्रीव्यू उपलब्ध नहीं है — फ़ाइल सेव करने के लिए डाउनलोड पर क्लिक करें',
  },
  errors: {
    INVALID_URL: 'कृपया एक मान्य Instagram लिंक पेस्ट करें (जैसे https://www.instagram.com/reel/...).',
    UNSUPPORTED_URL: 'केवल पब्लिक पोस्ट, Reels, वीडियो, फोटो और कैरोसेल समर्थित हैं।',
    PRIVATE_OR_LOGIN_REQUIRED:
      'यह मीडिया प्राप्त नहीं हो सका। सुनिश्चित करें कि Instagram अकाउंट पब्लिक है।',
    NOT_FOUND: 'यह Instagram पोस्ट नहीं मिली या डिलीट कर दी गई है।',
    RATE_LIMITED: 'Instagram ने अस्थायी रूप से अनुरोध सीमित किए हैं। कुछ सेकंड बाद पुनः प्रयास करें।',
    EXTRACTION_FAILED: 'इस लिंक से अभी मीडिया डाउनलोड नहीं हो पाया। कृपया पुनः प्रयास करें।',
    NETWORK_ERROR: 'सर्वर से कनेक्ट करते समय नेटवर्क त्रुटि हुई। कृपया दोबारा कोशिश करें।',
    tryChecklistTitle: 'त्वरित जांच',
    tryChecklistItems: [
      'सुनिश्चित करें कि Instagram प्रोफ़ाइल पब्लिक है।',
      'Instagram में Share → Copy Link से सीधा पोस्ट या रील का लिंक कॉपी करें।',
      'प्रोफ़ाइल URL के बजाय Post (/p/...) या Reel (/reel/...) का लिंक पेस्ट करें।',
    ],
  },
  guide: {
    sectionTitle: 'Instagram वीडियो और फोटो कैसे डाउनलोड करें',
    sectionSubtitle: 'Android, iPhone, Windows और Mac पर बिना किसी ऐप के सीधे ब्राउज़र में काम करता है।',
    steps: [
      {
        number: '01',
        title: 'Instagram लिंक कॉपी करें',
        description:
          'Instagram खोलें, किसी भी पब्लिक रील, वीडियो या फोटो पर Share या तीन-डॉट मेन्यू पर टैप करें और Copy Link चुनें।',
      },
      {
        number: '02',
        title: 'ReelSnap में लिंक पेस्ट करें',
        description:
          'ऊपर दिए गए बॉक्स में लिंक पेस्ट करें और डाउनलोड करें पर क्लिक करें। सभी वीडियो और फोटो तुरंत तैयार हो जाएंगे।',
      },
      {
        number: '03',
        title: 'ओरिजिनल HD क्वालिटी में सेव करें',
        description:
          'प्रत्येक प्रीव्यू के नीचे डाउनलोड बटन दबाएं और सीधे अपनी गैलरी में MP4 या JPG फ़ाइल सेव करें।',
      },
    ],
  },
  formats: {
    sectionTitle: 'हर पब्लिक Instagram फॉर्मेट के लिए तैयार',
    sectionSubtitle: 'कोई पेड API नहीं, कोई वॉटरमार्क नहीं, और ओरिजिनल क्वालिटी।',
    cards: [
      {
        title: 'HD MP4 में Reels और वीडियो',
        meta: 'MP4 · ओरिजिनल ऑडियो सहित',
        description: 'Instagram Reels और वीडियो को मूल HD रिज़ॉल्यूशन और साफ़ ऑडियो के साथ डाउनलोड करें।',
      },
      {
        title: 'फुल-रिज़ॉल्यूशन पोस्ट फोटो',
        meta: 'JPG · बिना क्वालिटी कम किए',
        description: 'स्क्रीनशॉट के बजाय पोस्ट के ओरिजिनल हाई-क्वालिटी JPG फोटो सीधे सेव करें।',
      },
      {
        title: 'मल्टी-स्लाइड कैरोसेल',
        meta: 'फोटो और वीडियो · बैच सेव',
        description: 'एक ही कैरोसेल लिंक से सभी फोटो और वीडियो स्लाइड एक साथ निकालें और सेव करें।',
      },
      {
        title: 'सुरक्षित, फ्री और ग्लोबल',
        meta: 'लॉगिन नहीं · 26 भाषाएँ',
        description: 'कोई Instagram लॉगिन नहीं चाहिए और ऊपर से किसी भी देश की भाषा चुनी जा सकती है।',
      },
    ],
  },
  faq: {
    sectionTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    sectionSubtitle: 'Instagram वीडियो और फोटो डाउनलोड करने से जुड़े प्रमुख सवालों के जवाब।',
    items: [
      {
        question: 'क्या ReelSnap पूरी तरह मुफ्त है?',
        answer: 'हाँ, ReelSnap 100% मुफ्त है और इसमें किसी पेड API या सब्सक्रिप्शन की आवश्यकता नहीं है।',
      },
      {
        question: 'क्या मैं वीडियो और फोटो दोनों डाउनलोड कर सकता हूँ?',
        answer: 'हाँ, आप Reels, फीड वीडियो, फोटो और कैरोसेल पोस्ट सभी को HD MP4 और JPG में डाउनलोड कर सकते हैं।',
      },
      {
        question: 'डाउनलोड फ़ाइलें डिवाइस में कहाँ सेव होती हैं?',
        answer: 'Android और कंप्यूटर पर Downloads फ़ोल्डर में, तथा iPhone Safari में Files ऐप के Downloads फ़ोल्डर में सेव होती हैं।',
      },
      {
        question: 'क्या प्राइवेट अकाउंट के पोस्ट डाउनलोड हो सकते हैं?',
        answer: 'नहीं, प्राइवेसी नियमों का सम्मान करते हुए केवल पब्लिक Instagram लिंक ही डाउनलोड किए जा सकते हैं।',
      },
      {
        question: 'क्या वीडियो पर कोई वॉटरमार्क आता है?',
        answer: 'नहीं, कोई वॉटरमार्क नहीं आता। आपको सीधे मूल उच्च गुणवत्ता की फ़ाइल मिलती है।',
      },
      {
        question: 'भाषा कैसे बदलें?',
        answer: 'ऊपर दाईं ओर देश और भाषा सिलेक्टर पर क्लिक करें और अपनी पसंदीदा भाषा चुनें।',
      },
    ],
  },
  footer: {
    disclaimer:
      'ReelSnap एक स्वतंत्र वेब टूल है और Instagram या Meta से संबद्ध नहीं है। कृपया कॉपीराइट का सम्मान करें।',
    globalLanguages: 'विश्व स्तर पर उपलब्ध भाषाएँ',
    copyright: 'ReelSnap. फ्री Instagram मीडिया डाउनलोडर।',
  },
};

const ES: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Descargador Gratis de Videos, Reels y Fotos de Instagram',
    description:
      'Descarga videos, Reels, fotos y carruseles de Instagram en HD MP4 y JPG gratis. Pega cualquier enlace público sin iniciar sesión ni marcas de agua.',
  },
  nav: {
    downloader: 'Descargador',
    howToUse: 'Cómo usar',
    formats: 'Formatos',
    faq: 'Preguntas',
    selectLanguage: 'País e Idioma',
    searchCountry: 'Buscar país o idioma...',
  },
  hero: {
    headline: 'Descarga videos y fotos de Instagram en HD original',
    subheadline:
      'Pega cualquier enlace público de Reel, video, foto o carrusel de Instagram para guardar archivos MP4 y JPG gratis, sin registro ni marcas de agua.',
    modeAll: 'Todo',
    modeVideo: 'Videos y Reels',
    modePhoto: 'Fotos',
    modeCarousel: 'Carruseles',
    inputPlaceholder: 'Pega aquí el enlace de Instagram (Reel, video o foto)...',
    pasteButton: 'Pegar',
    clearButton: 'Limpiar',
    downloadButton: 'Descargar',
    fetchingButton: 'Obteniendo...',
    supportedNote: 'Compatible con Posts públicos, Reels, Fotos y Carruseles · Gratis siempre',
    clipboardError: 'Acceso al portapapeles bloqueado. Usa Ctrl+V para pegar.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Listo para descargar',
    videoLabel: 'Video HD · MP4',
    photoLabel: 'Foto Original · JPG',
    downloadVideo: 'Descargar Video',
    downloadPhoto: 'Descargar Foto',
    downloadAll: 'Descargar Todo',
    downloading: 'Guardando...',
    openOriginal: 'Abrir en Instagram',
    itemsFound: 'archivos listos',
    newSearch: 'Descargar otro enlace',
  },
  guide: {
    sectionTitle: 'Cómo descargar videos y fotos de Instagram',
    sectionSubtitle: 'Funciona en Android, iPhone, Windows y macOS directamente desde el navegador.',
    steps: [
      { number: '01', title: 'Copia el enlace de Instagram', description: 'Abre Instagram, toca Compartir en cualquier Reel, video o foto pública y selecciona Copiar enlace.' },
      { number: '02', title: 'Pega el enlace en ReelSnap', description: 'Pega la URL en el campo superior y pulsa Descargar para extraer cada archivo.' },
      { number: '03', title: 'Guarda en calidad HD', description: 'Pulsa Descargar Video o Descargar Foto para guardar el archivo MP4 o JPG en tu dispositivo.' },
    ],
  },
  formats: {
    sectionTitle: 'Compatible con cada formato público de Instagram',
    sectionSubtitle: 'Sin APIs de pago, sin marcas de agua y con calidad original.',
    cards: [
      { title: 'Reels y Videos en MP4 HD', meta: 'MP4 · Audio original', description: 'Guarda Reels verticales y videos del feed en resolución original con audio sincronizado.' },
      { title: 'Fotos en Máxima Resolución', meta: 'JPG · Sin compresión', description: 'Descarga imágenes nítidas directamente desde la publicación original sin capturas.' },
      { title: 'Carruseles Múltiples', meta: 'Fotos y Videos · Lote', description: 'Pega un enlace de carrusel para obtener todas las diapositivas de una sola vez.' },
      { title: 'Gratis, Privado y Global', meta: 'Sin cuenta · 26 idiomas', description: 'No requiere contraseña de Instagram y cambia el idioma según tu país.' },
    ],
  },
  faq: {
    sectionTitle: 'Preguntas frecuentes',
    sectionSubtitle: 'Respuestas claras sobre cómo descargar videos y fotos de Instagram.',
    items: [
      { question: '¿ReelSnap es 100% gratuito?', answer: 'Sí. Es completamente gratis, sin suscripciones ni APIs de pago.' },
      { question: '¿Puedo descargar tanto videos como imágenes?', answer: 'Sí, soporta Reels, videos, fotos individuales y carruseles mixtos.' },
      { question: '¿Funciona con cuentas privadas?', answer: 'No. Por privacidad, solo procesamos publicaciones públicas de Instagram.' },
      { question: '¿Los archivos tienen marca de agua?', answer: 'No. Descargas el archivo original limpio sin logotipos añadidos.' },
    ],
  },
  footer: {
    disclaimer: 'ReelSnap es una herramienta independiente no afiliada a Instagram ni a Meta. Descarga únicamente contenido público con permiso.',
    globalLanguages: 'Disponible en todo el mundo en',
    copyright: 'ReelSnap. Descargador Gratis de Instagram.',
  },
};

const PT: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Baixar Vídeos, Reels e Fotos do Instagram Grátis',
    description:
      'Baixe vídeos, Reels, fotos e carrosséis do Instagram em HD MP4 e JPG grátis. Cole qualquer link público sem login e sem marca d’água.',
  },
  nav: {
    downloader: 'Baixar',
    howToUse: 'Como usar',
    formats: 'Formatos',
    faq: 'Dúvidas',
    selectLanguage: 'País e Idioma',
    searchCountry: 'Buscar país ou idioma...',
  },
  hero: {
    headline: 'Baixe vídeos e fotos do Instagram em HD original',
    subheadline:
      'Cole qualquer link público de Reel, vídeo, foto ou carrossel do Instagram para salvar arquivos MP4 e JPG grátis—sem login e sem marca d’água.',
    modeAll: 'Tudo',
    modeVideo: 'Vídeos e Reels',
    modePhoto: 'Fotos',
    modeCarousel: 'Carrosséis',
    inputPlaceholder: 'Cole o link do post, Reel ou foto do Instagram aqui...',
    pasteButton: 'Colar',
    clearButton: 'Limpar',
    downloadButton: 'Baixar',
    fetchingButton: 'Buscando...',
    supportedNote: 'Suporta Posts públicos, Reels, Fotos e Carrosséis · Grátis para sempre',
    clipboardError: 'Acesso à área de transferência bloqueado. Use Ctrl+V para colar.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Pronto para baixar',
    videoLabel: 'Vídeo HD · MP4',
    photoLabel: 'Foto Original · JPG',
    downloadVideo: 'Baixar Vídeo',
    downloadPhoto: 'Baixar Foto',
    downloadAll: 'Baixar Tudo',
    downloading: 'Salvando...',
    openOriginal: 'Abrir no Instagram',
    itemsFound: 'arquivos prontos',
    newSearch: 'Baixar outro link',
  },
  guide: {
    sectionTitle: 'Como baixar vídeos e fotos do Instagram',
    sectionSubtitle: 'Funciona no Android, iPhone, Windows e macOS direto no navegador.',
    steps: [
      { number: '01', title: 'Copie o link do Instagram', description: 'Abra o Instagram, toque em Compartilhar no Reel ou foto pública e escolha Copiar link.' },
      { number: '02', title: 'Cole o link no ReelSnap', description: 'Cole o endereço no campo acima e clique em Baixar para extrair a mídia.' },
      { number: '03', title: 'Salve em qualidade HD', description: 'Clique em Baixar Vídeo ou Baixar Foto para salvar o arquivo MP4 ou JPG no seu aparelho.' },
    ],
  },
  footer: {
    disclaimer: 'ReelSnap é uma ferramenta independente sem vínculo com o Instagram ou a Meta.',
    globalLanguages: 'Disponível globalmente em',
    copyright: 'ReelSnap. Baixador Grátis de Instagram.',
  },
};

const FR: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Téléchargeur Gratuit Vidéo, Reel et Photo Instagram',
    description:
      'Téléchargez gratuitement vidéos, Reels, photos et carrousels Instagram en HD MP4 et JPG. Collez un lien public sans connexion ni filigrane.',
  },
  nav: {
    downloader: 'Téléchargeur',
    howToUse: 'Guide',
    formats: 'Formats',
    faq: 'FAQ',
    selectLanguage: 'Pays et Langue',
    searchCountry: 'Rechercher un pays ou une langue...',
  },
  hero: {
    headline: 'Téléchargez des vidéos et photos Instagram en HD',
    subheadline:
      'Collez le lien public d’un Reel, d’une vidéo, d’une photo ou d’un carrousel Instagram pour enregistrer des fichiers MP4 et JPG gratuitement.',
    modeAll: 'Tout',
    modeVideo: 'Vidéos & Reels',
    modePhoto: 'Photos',
    modeCarousel: 'Carrousels',
    inputPlaceholder: 'Collez le lien Instagram ici...',
    pasteButton: 'Coller',
    clearButton: 'Effacer',
    downloadButton: 'Télécharger',
    fetchingButton: 'Chargement...',
    supportedNote: 'Compatible Posts publics, Reels, Photos et Carrousels · 100% gratuit',
    clipboardError: 'Accès au presse-papiers bloqué. Utilisez Ctrl+V.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Prêt au téléchargement',
    downloadVideo: 'Télécharger la vidéo',
    downloadPhoto: 'Télécharger la photo',
    downloadAll: 'Tout télécharger',
    downloading: 'Enregistrement...',
    openOriginal: 'Ouvrir sur Instagram',
    itemsFound: 'fichiers prêts',
    newSearch: 'Autre lien',
  },
  guide: {
    sectionTitle: 'Comment télécharger des vidéos et photos Instagram',
    sectionSubtitle: 'Fonctionne sur Android, iPhone, Windows et Mac sans application.',
    steps: [
      { number: '01', title: 'Copiez le lien Instagram', description: 'Ouvrez Instagram, appuyez sur Partager sur un post public et choisissez Copier le lien.' },
      { number: '02', title: 'Collez le lien dans ReelSnap', description: 'Collez l’URL dans la barre ci-dessus puis cliquez sur Télécharger.' },
      { number: '03', title: 'Enregistrez en qualité HD', description: 'Cliquez sur le bouton de téléchargement pour sauvegarder le MP4 ou JPG sur votre appareil.' },
    ],
  },
  footer: {
    disclaimer: 'ReelSnap est un outil indépendant non affilié à Instagram ou Meta.',
    globalLanguages: 'Disponible dans le monde entier en',
    copyright: 'ReelSnap. Téléchargeur Instagram Gratuit.',
  },
};

const DE: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Kostenloser Instagram Video-, Reel- & Foto-Downloader',
    description:
      'Lade Instagram-Videos, Reels, Fotos und Karussells kostenlos in HD MP4 und JPG herunter. Link einfügen – ohne Login und ohne Wasserzeichen.',
  },
  nav: {
    downloader: 'Downloader',
    howToUse: 'Anleitung',
    formats: 'Formate',
    faq: 'FAQ',
    selectLanguage: 'Land & Sprache',
    searchCountry: 'Land oder Sprache suchen...',
  },
  hero: {
    headline: 'Instagram-Videos und Fotos in Original-HD laden',
    subheadline:
      'Füge einen öffentlichen Instagram-Link für Reels, Videos, Fotos oder Karussells ein und speichere MP4- und JPG-Dateien kostenlos ohne Anmeldung.',
    modeAll: 'Alle Medien',
    modeVideo: 'Videos & Reels',
    modePhoto: 'Fotos',
    modeCarousel: 'Karussells',
    inputPlaceholder: 'Instagram-Link hier einfügen...',
    pasteButton: 'Einfügen',
    clearButton: 'Leeren',
    downloadButton: 'Herunterladen',
    fetchingButton: 'Wird geladen...',
    supportedNote: 'Unterstützt öffentliche Posts, Reels, Fotos & Karussells · Dauerhaft kostenlos',
    clipboardError: 'Zwischenablage blockiert. Bitte mit Strg+V einfügen.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Bereit zum Download',
    downloadVideo: 'Video laden',
    downloadPhoto: 'Foto laden',
    downloadAll: 'Alle laden',
    downloading: 'Wird gespeichert...',
    openOriginal: 'Auf Instagram öffnen',
    itemsFound: 'Dateien bereit',
    newSearch: 'Neuen Link laden',
  },
  guide: {
    sectionTitle: 'So lädst du Instagram-Videos und Fotos herunter',
    sectionSubtitle: 'Funktioniert direkt im Browser auf Android, iPhone, Windows und macOS.',
    steps: [
      { number: '01', title: 'Instagram-Link kopieren', description: 'Tippe bei einem öffentlichen Beitrag oder Reel auf Teilen und wähle Link kopieren.' },
      { number: '02', title: 'Link in ReelSnap einfügen', description: 'Füge die URL oben ein und klicke auf Herunterladen.' },
      { number: '03', title: 'In Original-HD speichern', description: 'Speichere MP4-Videos oder JPG-Fotos direkt auf deinem Gerät.' },
    ],
  },
  footer: {
    disclaimer: 'ReelSnap ist ein unabhängiges Tool und steht in keiner Verbindung zu Instagram oder Meta.',
    globalLanguages: 'Weltweit verfügbar in',
    copyright: 'ReelSnap. Kostenloser Instagram-Downloader.',
  },
};

const AR: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – تحميل فيديوهات وريلز وصور انستقرام مجاناً بجودة HD',
    description:
      'حمّل فيديوهات وريلز وصور انستقرام بجودة عالية MP4 وJPG مجاناً. الصق رابط المنشور العام بدون تسجيل دخول وبدون علامة مائية.',
  },
  nav: {
    downloader: 'التحميل',
    howToUse: 'طريقة الاستخدام',
    formats: 'الصيغ',
    faq: 'الأسئلة الشائعة',
    selectLanguage: 'الدولة واللغة',
    searchCountry: 'ابحث عن الدولة أو اللغة...',
  },
  hero: {
    headline: 'تحميل فيديوهات وصور انستقرام بجودة HD الأصلية',
    subheadline:
      'الصق أي رابط عام لريلز أو فيديو أو صورة انستقرام بالأسفل لحفظ ملفات MP4 وJPG مجاناً—بدون تسجيل دخول وبدون علامة مائية.',
    modeAll: 'الكل',
    modeVideo: 'فيديو وريلز',
    modePhoto: 'صور',
    modeCarousel: 'ألبومات',
    inputPlaceholder: 'الصق رابط منشور أو ريلز انستقرام هنا...',
    pasteButton: 'لصق',
    clearButton: 'مسح',
    downloadButton: 'تحميل',
    fetchingButton: 'جاري الجلب...',
    supportedNote: 'يدعم المنشورات العامة، الريلز، الصور والألبومات · مجاني دائماً',
    clipboardError: 'تم حظر الوصول للحافظة. استخدم اللصق اليدوي.',
  },
  result: {
    ...EN.result,
    readyTitle: 'جاهز للتحميل',
    videoLabel: 'فيديو HD · MP4',
    photoLabel: 'صورة أصلية · JPG',
    downloadVideo: 'تحميل الفيديو',
    downloadPhoto: 'تحميل الصورة',
    downloadAll: 'تحميل الكل',
    downloading: 'جاري الحفظ...',
    openOriginal: 'فتح في انستقرام',
    itemsFound: 'ملفات جاهزة',
    newSearch: 'رابط آخر',
  },
  guide: {
    sectionTitle: 'كيفية تحميل فيديوهات وصور انستقرام',
    sectionSubtitle: 'يعمل مباشرة على أندرويد وآيفون والكمبيوتر بدون تثبيت أي تطبيق.',
    steps: [
      { number: '01', title: 'انسخ رابط انستقرام', description: 'افتح انستقرام واضغط على مشاركة في أي منشور أو ريلز عام ثم اختر نسخ الرابط.' },
      { number: '02', title: 'الصق الرابط في ReelSnap', description: 'الصق الرابط في الخانة بالأعلى واضغط على زر تحميل.' },
      { number: '03', title: 'احفظ بجودة عالية', description: 'اضغط على تحميل الفيديو أو الصورة لحفظ الملف مباشرة على جهازك.' },
    ],
  },
  footer: {
    disclaimer: 'ReelSnap أداة مستقلة وغير تابعة لشركة انستقرام أو ميتا.',
    globalLanguages: 'متوفر عالمياً باللغات',
    copyright: 'ReelSnap. أداة تحميل انستقرام المجانية.',
  },
};

const JA: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – 無料Instagram動画・リール・画像ダウンローダー',
    description:
      'Instagramの動画・リール・写真・カルーセルをHD MP4/JPGで無料保存。公開リンクを貼り付けるだけ、ログイン不要・透かしなし。',
  },
  nav: {
    downloader: 'ダウンローダー',
    howToUse: '使い方',
    formats: '対応形式',
    faq: 'よくある質問',
    selectLanguage: '国と言語',
    searchCountry: '国または言語を検索...',
  },
  hero: {
    headline: 'Instagramの動画と写真を高画質HDで無料保存',
    subheadline:
      '公開されているInstagramリール・動画・写真・カルーセルのリンクを貼り付けるだけで、ログイン不要・透かしなしでMP4/JPGを保存できます。',
    modeAll: 'すべて',
    modeVideo: '動画・リール',
    modePhoto: '写真',
    modeCarousel: 'カルーセル',
    inputPlaceholder: 'Instagramの投稿・リールURLを貼り付け...',
    pasteButton: '貼り付け',
    clearButton: 'クリア',
    downloadButton: 'ダウンロード',
    fetchingButton: '取得中...',
    supportedNote: '公開投稿・リール・写真・複数スライド対応 · 完全無料',
    clipboardError: 'クリップボードにアクセスできません。手動で貼り付けてください。',
  },
  result: {
    ...EN.result,
    readyTitle: 'ダウンロード準備完了',
    downloadVideo: '動画を保存',
    downloadPhoto: '写真を保存',
    downloadAll: 'すべて保存',
    downloading: '保存中...',
    openOriginal: 'Instagramで開く',
    itemsFound: '件のファイル',
    newSearch: '別のリンクを保存',
  },
  guide: {
    sectionTitle: 'Instagram動画・写真の保存方法',
    sectionSubtitle: 'アプリ不要でiPhone、Android、PCのブラウザからそのまま利用できます。',
    steps: [
      { number: '01', title: 'Instagramのリンクをコピー', description: '公開されている投稿やリールの共有メニューから「リンクをコピー」を選びます。' },
      { number: '02', title: 'URLをReelSnapに貼り付け', description: '上の入力欄にリンクを貼り付けて「ダウンロード」をクリックします。' },
      { number: '03', title: 'オリジナルHD画質で保存', description: 'プレビュー下の保存ボタンを押すとMP4やJPGが端末に保存されます。' },
    ],
  },
  footer: {
    disclaimer: 'ReelSnapは独立したウェブツールであり、InstagramやMetaとは関係ありません。',
    globalLanguages: '対応言語',
    copyright: 'ReelSnap. 無料Instagramダウンローダー。',
  },
};

const KO: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – 무료 인스타그램 동영상·릴스·사진 다운로더',
    description:
      '인스타그램 동영상, 릴스, 사진, 캐러셀을 원본 HD MP4 및 JPG로 무료 다운로드하세요. 로그인 및 워터마크 없음.',
  },
  nav: {
    downloader: '다운로더',
    howToUse: '사용 방법',
    formats: '지원 형식',
    faq: 'FAQ',
    selectLanguage: '국가 및 언어',
    searchCountry: '국가 또는 언어 검색...',
  },
  hero: {
    headline: '인스타그램 동영상과 사진을 원본 HD로 다운로드',
    subheadline:
      '공개 인스타그램 릴스, 동영상, 사진, 캐러셀 링크를 붙여넣어 로그인이나 워터마크 없이 무료로 MP4·JPG를 저장하세요.',
    modeAll: '전체',
    modeVideo: '동영상 · 릴스',
    modePhoto: '사진',
    modeCarousel: '캐러셀',
    inputPlaceholder: '인스타그램 게시물 또는 릴스 링크를 붙여넣으세요...',
    pasteButton: '붙여넣기',
    clearButton: '지우기',
    downloadButton: '다운로드',
    fetchingButton: '불러오는 중...',
    supportedNote: '공개 게시물, 릴스, 사진, 다중 슬라이드 지원 · 평생 무료',
    clipboardError: '클립보드 접근이 차단되었습니다. 직접 붙여넣어 주세요.',
  },
  result: {
    ...EN.result,
    readyTitle: '다운로드 준비 완료',
    downloadVideo: '동영상 저장',
    downloadPhoto: '사진 저장',
    downloadAll: '모두 저장',
    downloading: '저장 중...',
    openOriginal: '인스타그램에서 열기',
    itemsFound: '개 파일 준비됨',
    newSearch: '다른 링크 다운로드',
  },
  footer: {
    disclaimer: 'ReelSnap은 독립적인 웹 도구이며 Instagram 또는 Meta와 제휴되어 있지 않습니다.',
    globalLanguages: '지원 국가 및 언어',
    copyright: 'ReelSnap. 무료 인스타그램 다운로더.',
  },
};

const ID: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Download Video, Reels & Foto Instagram Gratis HD',
    description:
      'Unduh video, Reels, foto, dan carousel Instagram dalam kualitas HD MP4 dan JPG secara gratis tanpa login dan tanpa watermark.',
  },
  nav: {
    downloader: 'Downloader',
    howToUse: 'Cara Pakai',
    formats: 'Format',
    faq: 'FAQ',
    selectLanguage: 'Negara & Bahasa',
    searchCountry: 'Cari negara atau bahasa...',
  },
  hero: {
    headline: 'Download video dan foto Instagram kualitas HD asli',
    subheadline:
      'Tempel tautan publik Instagram Reel, video, foto, atau carousel di bawah ini untuk menyimpan file MP4 dan JPG secara gratis tanpa login.',
    modeAll: 'Semua',
    modeVideo: 'Video & Reels',
    modePhoto: 'Foto',
    modeCarousel: 'Carousel',
    inputPlaceholder: 'Tempel tautan postingan, Reel, atau foto Instagram...',
    pasteButton: 'Tempel',
    clearButton: 'Hapus',
    downloadButton: 'Download',
    fetchingButton: 'Memproses...',
    supportedNote: 'Mendukung Post publik, Reels, Foto & Carousel · Gratis selamanya',
    clipboardError: 'Akses clipboard diblokir. Tempel tautan secara manual.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Siap diunduh',
    downloadVideo: 'Download Video',
    downloadPhoto: 'Download Foto',
    downloadAll: 'Download Semua',
    downloading: 'Menyimpan...',
    openOriginal: 'Buka di Instagram',
    itemsFound: 'file siap',
    newSearch: 'Tautan lain',
  },
  footer: {
    disclaimer: 'ReelSnap adalah alat independen dan tidak berafiliasi dengan Instagram atau Meta.',
    globalLanguages: 'Tersedia di seluruh dunia dalam',
    copyright: 'ReelSnap. Downloader Instagram Gratis.',
  },
};

const TR: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Ücretsiz Instagram Video, Reels ve Fotoğraf İndirici',
    description:
      'Instagram videolarını, Reels, fotoğraf ve karuselleri ücretsiz HD MP4 ve JPG olarak indirin. Giriş yok, filigran yok.',
  },
  nav: {
    downloader: 'İndirici',
    howToUse: 'Nasıl Kullanılır',
    formats: 'Formatlar',
    faq: 'SSS',
    selectLanguage: 'Ülke ve Dil',
    searchCountry: 'Ülke veya dil ara...',
  },
  hero: {
    headline: 'Instagram video ve fotoğraflarını orijinal HD indir',
    subheadline:
      'Herkese açık Instagram Reels, video, fotoğraf veya karusel bağlantısını yapıştırarak MP4 ve JPG dosyalarını ücretsiz kaydedin.',
    modeAll: 'Tümü',
    modeVideo: 'Video & Reels',
    modePhoto: 'Fotoğraflar',
    modeCarousel: 'Karusel',
    inputPlaceholder: 'Instagram gönderi veya Reels bağlantısını yapıştırın...',
    pasteButton: 'Yapıştır',
    clearButton: 'Temizle',
    downloadButton: 'İndir',
    fetchingButton: 'Alınıyor...',
    supportedNote: 'Herkese açık Gönderi, Reels, Fotoğraf ve Karusel · Tamamen ücretsiz',
    clipboardError: 'Pano erişimi engellendi. Bağlantıyı manuel yapıştırın.',
  },
  result: {
    ...EN.result,
    readyTitle: 'İndirmeye hazır',
    downloadVideo: 'Videoyu İndir',
    downloadPhoto: 'Fotoğrafı İndir',
    downloadAll: 'Tümünü İndir',
    downloading: 'Kaydediliyor...',
    openOriginal: 'Instagram’da Aç',
    itemsFound: 'dosya hazır',
    newSearch: 'Başka bağlantı indir',
  },
  footer: {
    disclaimer: 'ReelSnap bağımsız bir araçtır ve Instagram veya Meta ile bağlantılı değildir.',
    globalLanguages: 'Dünya çapında desteklenen diller',
    copyright: 'ReelSnap. Ücretsiz Instagram İndirici.',
  },
};

const IT: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Scarica Video, Reel e Foto Instagram Gratis in HD',
    description:
      'Scarica video, Reel, foto e caroselli Instagram in HD MP4 e JPG gratis. Incolla un link pubblico senza login né filigrana.',
  },
  nav: {
    downloader: 'Downloader',
    howToUse: 'Come funziona',
    formats: 'Formati',
    faq: 'FAQ',
    selectLanguage: 'Paese e Lingua',
    searchCountry: 'Cerca paese o lingua...',
  },
  hero: {
    headline: 'Scarica video e foto Instagram in HD originale',
    subheadline:
      'Incolla qualsiasi link pubblico di Reel, video, foto o carosello Instagram per salvare file MP4 e JPG gratis, senza login né filigrana.',
    modeAll: 'Tutto',
    modeVideo: 'Video e Reel',
    modePhoto: 'Foto',
    modeCarousel: 'Caroselli',
    inputPlaceholder: 'Incolla qui il link del post o Reel Instagram...',
    pasteButton: 'Incolla',
    clearButton: 'Cancella',
    downloadButton: 'Scarica',
    fetchingButton: 'Caricamento...',
    supportedNote: 'Supporta Post pubblici, Reel, Foto e Caroselli · Gratis per sempre',
    clipboardError: 'Accesso agli appunti bloccato. Incolla manualmente con Ctrl+V.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Pronto per il download',
    downloadVideo: 'Scarica Video',
    downloadPhoto: 'Scarica Foto',
    downloadAll: 'Scarica Tutto',
    downloading: 'Salvataggio...',
    openOriginal: 'Apri su Instagram',
    itemsFound: 'file pronti',
    newSearch: 'Nuovo link',
  },
  footer: {
    disclaimer: 'ReelSnap è uno strumento indipendente non affiliato a Instagram o Meta.',
    globalLanguages: 'Disponibile in tutto il mondo in',
    copyright: 'ReelSnap. Downloader Instagram Gratis.',
  },
};

const RU: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Бесплатный загрузчик видео, Reels и фото Instagram',
    description:
      'Скачивайте видео, Reels, фото и карусели из Instagram в HD MP4 и JPG бесплатно. Без входа в аккаунт и без водяных знаков.',
  },
  nav: {
    downloader: 'Загрузчик',
    howToUse: 'Инструкция',
    formats: 'Форматы',
    faq: 'Вопросы',
    selectLanguage: 'Страна и язык',
    searchCountry: 'Поиск страны или языка...',
  },
  hero: {
    headline: 'Скачивайте видео и фото из Instagram в HD качестве',
    subheadline:
      'Вставьте публичную ссылку на Reel, видео, фото или карусель Instagram, чтобы бесплатно сохранить MP4 и JPG без входа и водяных знаков.',
    modeAll: 'Все медиа',
    modeVideo: 'Видео и Reels',
    modePhoto: 'Фото',
    modeCarousel: 'Карусели',
    inputPlaceholder: 'Вставьте ссылку на пост или Reel Instagram...',
    pasteButton: 'Вставить',
    clearButton: 'Очистить',
    downloadButton: 'Скачать',
    fetchingButton: 'Загрузка...',
    supportedNote: 'Поддержка публичных постов, Reels, фото и каруселей · Бесплатно',
    clipboardError: 'Доступ к буферу обмена запрещён. Вставьте ссылку вручную.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Готово к скачиванию',
    downloadVideo: 'Скачать видео',
    downloadPhoto: 'Скачать фото',
    downloadAll: 'Скачать всё',
    downloading: 'Сохранение...',
    openOriginal: 'Открыть в Instagram',
    itemsFound: 'файлов готово',
    newSearch: 'Другая ссылка',
  },
  footer: {
    disclaimer: 'ReelSnap — независимый инструмент, не связанный с Instagram или Meta.',
    globalLanguages: 'Доступно по всему миру на языках',
    copyright: 'ReelSnap. Бесплатный загрузчик Instagram.',
  },
};

const CS: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Stáhněte videa, Reels a fotky z Instagramu zdarma v HD',
    description:
      'Stahujte videa, Reels, fotky a karusely z Instagramu v HD MP4 a JPG zdarma. Vložte veřejný odkaz bez přihlášení a bez vodoznaku.',
  },
  nav: {
    downloader: 'Stahovač',
    howToUse: 'Návod',
    formats: 'Formáty',
    faq: 'FAQ',
    selectLanguage: 'Země a jazyk',
    searchCountry: 'Hledat zemi nebo jazyk...',
  },
  hero: {
    headline: 'Stahujte videa a fotky z Instagramu v původním HD',
    subheadline:
      'Vložte libovolný veřejný odkaz na Reel, video, fotku nebo karusel z Instagramu a uložte soubory MP4 a JPG zdarma, bez přihlášení a vodoznaku.',
    modeAll: 'Vše',
    modeVideo: 'Videa a Reels',
    modePhoto: 'Fotky',
    modeCarousel: 'Karusely',
    inputPlaceholder: 'Sem vložte odkaz na příspěvek, Reel nebo fotku z Instagramu...',
    pasteButton: 'Vložit',
    clearButton: 'Smazat',
    downloadButton: 'Stáhnout',
    fetchingButton: 'Načítání...',
    supportedNote: 'Podporuje veřejné příspěvky, Reels, fotky a karusely · Navždy zdarma',
    clipboardError: 'Přístup ke schránce je zablokován. Vložte pomocí Ctrl+V.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Připraveno ke stažení',
    downloadVideo: 'Stáhnout video',
    downloadPhoto: 'Stáhnout fotku',
    downloadAll: 'Stáhnout vše',
    downloading: 'Ukládání...',
    openOriginal: 'Otevřít na Instagramu',
    itemsFound: 'souborů připraveno',
    newSearch: 'Další odkaz',
  },
  footer: {
    disclaimer: 'ReelSnap je nezávislý webový nástroj a není spojen s Instagramem ani Metou.',
    globalLanguages: 'Dostupné po celém světě v jazycích',
    copyright: 'ReelSnap. Bezplatný stahovač médií z Instagramu.',
  },
};

const FA: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – دانلود رایگان ویدیو، ریلز و عکس اینستاگرام با کیفیت HD',
    description:
      'ویدیو، ریلز، عکس و کاروسل اینستاگرام را رایگان با کیفیت HD در قالب MP4 و JPG دانلود کنید. هر لینک عمومی را بدون ورود و بدون واترمارک جای‌گذاری کنید.',
  },
  nav: {
    downloader: 'دانلودر',
    howToUse: 'راهنما',
    formats: 'قالب‌ها',
    faq: 'سوالات متداول',
    selectLanguage: 'کشور و زبان',
    searchCountry: 'جستجوی کشور یا زبان...',
  },
  hero: {
    headline: 'ویدیوها و عکس‌های اینستاگرام را با کیفیت اصلی HD دانلود کنید',
    subheadline:
      'لینک عمومی هر ریل، ویدیو، عکس یا کاروسل اینستاگرام را جای‌گذاری کنید و فایل‌های MP4 و JPG را رایگان، بدون ورود و بدون واترمارک ذخیره کنید.',
    modeAll: 'همه',
    modeVideo: 'ویدیو و ریلز',
    modePhoto: 'عکس‌ها',
    modeCarousel: 'کاروسل‌ها',
    inputPlaceholder: 'لینک پست، ریل یا عکس اینستاگرام را اینجا جای‌گذاری کنید...',
    pasteButton: 'چسباندن',
    clearButton: 'پاک کردن',
    downloadButton: 'دانلود',
    fetchingButton: 'در حال دریافت...',
    supportedNote: 'پشتیبانی از پست‌های عمومی، ریلز، عکس و کاروسل · همیشه رایگان',
    clipboardError: 'دسترسی به کلیپ‌بورد مسدود است. از Ctrl+V استفاده کنید.',
  },
  result: {
    ...EN.result,
    readyTitle: 'آماده دانلود',
    downloadVideo: 'دانلود ویدیو',
    downloadPhoto: 'دانلود عکس',
    downloadAll: 'دانلود همه',
    downloading: 'در حال ذخیره...',
    openOriginal: 'باز کردن در اینستاگرام',
    itemsFound: 'فایل آماده',
    newSearch: 'لینک دیگر',
  },
  footer: {
    disclaimer: 'ReelSnap یک ابزار وب مستقل است و با اینستاگرام یا متا ارتباطی ندارد.',
    globalLanguages: 'در سراسر جهان به زبان‌های',
    copyright: 'ReelSnap. دانلودر رایگان رسانه اینستاگرام.',
  },
};

const NL: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Gratis Instagram-video’s, Reels en foto’s downloaden in HD',
    description:
      'Download Instagram-video’s, Reels, foto’s en carrousels gratis in HD MP4 en JPG. Plak een openbare link zonder inloggen en zonder watermerk.',
  },
  nav: {
    downloader: 'Downloader',
    howToUse: 'Hoe werkt het',
    formats: 'Formaten',
    faq: 'FAQ',
    selectLanguage: 'Land en taal',
    searchCountry: 'Zoek land of taal...',
  },
  hero: {
    headline: 'Download Instagram-video’s en foto’s in originele HD',
    subheadline:
      'Plak een openbare Instagram-link naar een Reel, video, foto of carrousel en bewaar MP4- en JPG-bestanden gratis, zonder inloggen en zonder watermerk.',
    modeAll: 'Alles',
    modeVideo: 'Video’s en Reels',
    modePhoto: 'Foto’s',
    modeCarousel: 'Carrousels',
    inputPlaceholder: 'Plak hier je Instagram-link (post, Reel of foto)...',
    pasteButton: 'Plakken',
    clearButton: 'Wissen',
    downloadButton: 'Downloaden',
    fetchingButton: 'Ophalen...',
    supportedNote: 'Ondersteunt openbare posts, Reels, foto’s en carrousels · Altijd gratis',
    clipboardError: 'Toegang tot klembord geblokkeerd. Gebruik Ctrl+V om te plakken.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Klaar om te downloaden',
    downloadVideo: 'Video downloaden',
    downloadPhoto: 'Foto downloaden',
    downloadAll: 'Alles downloaden',
    downloading: 'Opslaan...',
    openOriginal: 'Openen op Instagram',
    itemsFound: 'bestanden klaar',
    newSearch: 'Nieuwe link',
  },
  footer: {
    disclaimer: 'ReelSnap is een onafhankelijke webtool en is niet verbonden met Instagram of Meta.',
    globalLanguages: 'Wereldwijd beschikbaar in',
    copyright: 'ReelSnap. Gratis Instagram-mediadownloader.',
  },
};

const PL: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Pobieraj filmy, Reelsy i zdjęcia z Instagrama za darmo w HD',
    description:
      'Pobieraj filmy, Reelsy, zdjęcia i karuzele z Instagrama w HD MP4 i JPG za darmo. Wklej publiczny link bez logowania i bez znaku wodnego.',
  },
  nav: {
    downloader: 'Pobieranie',
    howToUse: 'Jak używać',
    formats: 'Formaty',
    faq: 'FAQ',
    selectLanguage: 'Kraj i język',
    searchCountry: 'Szukaj kraju lub języka...',
  },
  hero: {
    headline: 'Pobieraj filmy i zdjęcia z Instagrama w oryginalnym HD',
    subheadline:
      'Wklej publiczny link do Reela, filmu, zdjęcia lub karuzeli z Instagrama, aby zapisać pliki MP4 i JPG za darmo, bez logowania i znaku wodnego.',
    modeAll: 'Wszystko',
    modeVideo: 'Filmy i Reelsy',
    modePhoto: 'Zdjęcia',
    modeCarousel: 'Karuzele',
    inputPlaceholder: 'Wklej tutaj link do posta, Reela lub zdjęcia z Instagrama...',
    pasteButton: 'Wklej',
    clearButton: 'Wyczyść',
    downloadButton: 'Pobierz',
    fetchingButton: 'Pobieranie danych...',
    supportedNote: 'Obsługuje publiczne posty, Reelsy, zdjęcia i karuzele · Zawsze za darmo',
    clipboardError: 'Dostęp do schowka zablokowany. Wklej za pomocą Ctrl+V.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Gotowe do pobrania',
    downloadVideo: 'Pobierz film',
    downloadPhoto: 'Pobierz zdjęcie',
    downloadAll: 'Pobierz wszystko',
    downloading: 'Zapisywanie...',
    openOriginal: 'Otwórz na Instagramie',
    itemsFound: 'plików gotowych',
    newSearch: 'Nowy link',
  },
  footer: {
    disclaimer: 'ReelSnap to niezależne narzędzie internetowe niezwiązane z Instagramem ani Metą.',
    globalLanguages: 'Dostępne na całym świecie w językach',
    copyright: 'ReelSnap. Darmowy pobieracz mediów z Instagrama.',
  },
};

const RO: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Descarcă gratuit videoclipuri, Reels și fotografii Instagram în HD',
    description:
      'Descarcă videoclipuri, Reels, fotografii și carusele Instagram în HD MP4 și JPG, gratuit. Lipește orice link public, fără autentificare și fără filigran.',
  },
  nav: {
    downloader: 'Descărcare',
    howToUse: 'Cum se folosește',
    formats: 'Formate',
    faq: 'Întrebări',
    selectLanguage: 'Țară și limbă',
    searchCountry: 'Caută țară sau limbă...',
  },
  hero: {
    headline: 'Descarcă videoclipuri și fotografii Instagram în HD original',
    subheadline:
      'Lipește orice link public de Reel, videoclip, fotografie sau carusel Instagram pentru a salva fișiere MP4 și JPG gratuit, fără autentificare și fără filigran.',
    modeAll: 'Tot',
    modeVideo: 'Videoclipuri și Reels',
    modePhoto: 'Fotografii',
    modeCarousel: 'Carusele',
    inputPlaceholder: 'Lipește aici linkul postării, Reelului sau fotografiei Instagram...',
    pasteButton: 'Lipește',
    clearButton: 'Șterge',
    downloadButton: 'Descarcă',
    fetchingButton: 'Se încarcă...',
    supportedNote: 'Acceptă postări publice, Reels, fotografii și carusele · Gratuit pentru totdeauna',
    clipboardError: 'Acces la clipboard blocat. Folosește Ctrl+V pentru a lipi.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Gata de descărcare',
    downloadVideo: 'Descarcă videoclipul',
    downloadPhoto: 'Descarcă fotografia',
    downloadAll: 'Descarcă tot',
    downloading: 'Se salvează...',
    openOriginal: 'Deschide pe Instagram',
    itemsFound: 'fișiere gata',
    newSearch: 'Link nou',
  },
  footer: {
    disclaimer: 'ReelSnap este un instrument web independent și nu este afiliat cu Instagram sau Meta.',
    globalLanguages: 'Disponibil în întreaga lume în',
    copyright: 'ReelSnap. Descărcător gratuit de media Instagram.',
  },
};

const SK: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Stiahnite videá, Reels a fotky z Instagramu zadarmo v HD',
    description:
      'Sťahujte videá, Reels, fotky a karusely z Instagramu v HD MP4 a JPG zadarmo. Vložte verejný odkaz bez prihlásenia a bez vodoznaku.',
  },
  nav: {
    downloader: 'Sťahovač',
    howToUse: 'Návod',
    formats: 'Formáty',
    faq: 'FAQ',
    selectLanguage: 'Krajina a jazyk',
    searchCountry: 'Hľadať krajinu alebo jazyk...',
  },
  hero: {
    headline: 'Sťahujte videá a fotky z Instagramu v pôvodnom HD',
    subheadline:
      'Vložte ľubovoľný verejný odkaz na Reel, video, fotku alebo karusel z Instagramu a uložte súbory MP4 a JPG zadarmo, bez prihlásenia a vodoznaku.',
    modeAll: 'Všetko',
    modeVideo: 'Videá a Reels',
    modePhoto: 'Fotky',
    modeCarousel: 'Karusely',
    inputPlaceholder: 'Sem vložte odkaz na príspevok, Reel alebo fotku z Instagramu...',
    pasteButton: 'Vložiť',
    clearButton: 'Vymazať',
    downloadButton: 'Stiahnuť',
    fetchingButton: 'Načítavanie...',
    supportedNote: 'Podporuje verejné príspevky, Reels, fotky a karusely · Navždy zadarmo',
    clipboardError: 'Prístup do schránky je zablokovaný. Vložte pomocou Ctrl+V.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Pripravené na stiahnutie',
    downloadVideo: 'Stiahnuť video',
    downloadPhoto: 'Stiahnuť fotku',
    downloadAll: 'Stiahnuť všetko',
    downloading: 'Ukladanie...',
    openOriginal: 'Otvoriť na Instagrame',
    itemsFound: 'súborov pripravených',
    newSearch: 'Ďalší odkaz',
  },
  footer: {
    disclaimer: 'ReelSnap je nezávislý webový nástroj a nie je spojený s Instagramom ani Metou.',
    globalLanguages: 'Dostupné po celom svete v jazykoch',
    copyright: 'ReelSnap. Bezplatný sťahovač médií z Instagramu.',
  },
};

const SV: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Ladda ner Instagram-videor, Reels och foton gratis i HD',
    description:
      'Ladda ner Instagram-videor, Reels, foton och karuseller i HD MP4 och JPG gratis. Klistra in valfri offentlig länk utan inloggning och utan vattenstämpel.',
  },
  nav: {
    downloader: 'Nedladdare',
    howToUse: 'Så fungerar det',
    formats: 'Format',
    faq: 'FAQ',
    selectLanguage: 'Land och språk',
    searchCountry: 'Sök land eller språk...',
  },
  hero: {
    headline: 'Ladda ner Instagram-videor och foton i original-HD',
    subheadline:
      'Klistra in en offentlig Instagram-länk till en Reel, video, bild eller karusell och spara MP4- och JPG-filer gratis, utan inloggning och vattenstämpel.',
    modeAll: 'Alla',
    modeVideo: 'Videor och Reels',
    modePhoto: 'Foton',
    modeCarousel: 'Karuseller',
    inputPlaceholder: 'Klistra in länken till Instagram-inlägget, Reel eller foto här...',
    pasteButton: 'Klistra in',
    clearButton: 'Rensa',
    downloadButton: 'Ladda ner',
    fetchingButton: 'Hämtar...',
    supportedNote: 'Stöder offentliga inlägg, Reels, foton och karuseller · Alltid gratis',
    clipboardError: 'Åtkomst till urklipp blockerad. Använd Ctrl+V för att klistra in.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Redo att ladda ner',
    downloadVideo: 'Ladda ner video',
    downloadPhoto: 'Ladda ner foto',
    downloadAll: 'Ladda ner allt',
    downloading: 'Sparar...',
    openOriginal: 'Öppna på Instagram',
    itemsFound: 'filer redo',
    newSearch: 'Ny länk',
  },
  footer: {
    disclaimer: 'ReelSnap är ett oberoende webbverktyg och är inte knutet till Instagram eller Meta.',
    globalLanguages: 'Tillgängligt över hela världen på',
    copyright: 'ReelSnap. Gratis nedladdare för Instagram-media.',
  },
};

const VI: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Tải Video, Reels và Ảnh Instagram Miễn Phí Chất Lượng HD',
    description:
      'Tải video, Reels, ảnh và carousel Instagram chất lượng HD MP4 và JPG miễn phí. Dán bất kỳ liên kết công khai nào, không cần đăng nhập, không có watermark.',
  },
  nav: {
    downloader: 'Trình tải',
    howToUse: 'Hướng dẫn',
    formats: 'Định dạng',
    faq: 'FAQ',
    selectLanguage: 'Quốc gia & Ngôn ngữ',
    searchCountry: 'Tìm quốc gia hoặc ngôn ngữ...',
  },
  hero: {
    headline: 'Tải video và ảnh Instagram chất lượng HD gốc',
    subheadline:
      'Dán liên kết công khai của bất kỳ Reel, video, ảnh hoặc carousel Instagram nào để lưu tệp MP4 và JPG miễn phí, không cần đăng nhập và không có watermark.',
    modeAll: 'Tất cả',
    modeVideo: 'Video & Reels',
    modePhoto: 'Ảnh',
    modeCarousel: 'Carousel',
    inputPlaceholder: 'Dán liên kết bài viết, Reel hoặc ảnh Instagram vào đây...',
    pasteButton: 'Dán',
    clearButton: 'Xóa',
    downloadButton: 'Tải xuống',
    fetchingButton: 'Đang lấy...',
    supportedNote: 'Hỗ trợ bài đăng công khai, Reels, ảnh và carousel · Miễn phí mãi mãi',
    clipboardError: 'Quyền truy cập bộ nhớ tạm bị chặn. Hãy dùng Ctrl+V để dán.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Sẵn sàng tải xuống',
    downloadVideo: 'Tải video',
    downloadPhoto: 'Tải ảnh',
    downloadAll: 'Tải tất cả',
    downloading: 'Đang lưu...',
    openOriginal: 'Mở trên Instagram',
    itemsFound: 'tệp sẵn sàng',
    newSearch: 'Liên kết mới',
  },
  footer: {
    disclaimer: 'ReelSnap là công cụ web độc lập, không liên kết với Instagram hoặc Meta.',
    globalLanguages: 'Có mặt trên toàn thế giới bằng',
    copyright: 'ReelSnap. Trình tải phương tiện Instagram miễn phí.',
  },
};

const ZH: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – 免费下载 Instagram 视频、Reels 和照片（高清）',
    description:
      '免费下载 HD MP4 和 JPG 格式的 Instagram 视频、Reels、照片和轮播图。粘贴任意公开链接，无需登录，无水印。',
  },
  nav: {
    downloader: '下载器',
    howToUse: '使用方法',
    formats: '格式',
    faq: '常见问题',
    selectLanguage: '国家和语言',
    searchCountry: '搜索国家或语言...',
  },
  hero: {
    headline: '下载原画质高清 Instagram 视频和照片',
    subheadline:
      '粘贴任意公开的 Instagram Reel、视频、照片或轮播图链接，即可免费保存 MP4 和 JPG 文件，无需登录，无水印。',
    modeAll: '全部',
    modeVideo: '视频和 Reels',
    modePhoto: '照片',
    modeCarousel: '轮播图',
    inputPlaceholder: '在此粘贴 Instagram 帖子、Reel 或照片链接...',
    pasteButton: '粘贴',
    clearButton: '清除',
    downloadButton: '下载',
    fetchingButton: '获取中...',
    supportedNote: '支持公开帖子、Reels、照片和轮播图 · 永久免费',
    clipboardError: '剪贴板访问被阻止，请使用 Ctrl+V 粘贴。',
  },
  result: {
    ...EN.result,
    readyTitle: '可以下载了',
    downloadVideo: '下载视频',
    downloadPhoto: '下载照片',
    downloadAll: '全部下载',
    downloading: '保存中...',
    openOriginal: '在 Instagram 中打开',
    itemsFound: '个文件已就绪',
    newSearch: '新链接',
  },
  footer: {
    disclaimer: 'ReelSnap 是独立的网页工具，与 Instagram 或 Meta 无关。',
    globalLanguages: '全球可用语言',
    copyright: 'ReelSnap. 免费 Instagram 媒体下载器。',
  },
};

const MS: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Muat Turun Video, Reels dan Foto Instagram Percuma dalam HD',
    description:
      'Muat turun video, Reels, foto dan karusel Instagram dalam HD MP4 dan JPG secara percuma. Tampal sebarang pautan awam tanpa log masuk dan tanpa watermark.',
  },
  nav: {
    downloader: 'Pemuat Turun',
    howToUse: 'Cara guna',
    formats: 'Format',
    faq: 'Soalan Lazim',
    selectLanguage: 'Negara & Bahasa',
    searchCountry: 'Cari negara atau bahasa...',
  },
  hero: {
    headline: 'Muat turun video dan foto Instagram dalam HD asal',
    subheadline:
      'Tampal sebarang pautan awam Reel, video, foto atau karusel Instagram untuk menyimpan fail MP4 dan JPG secara percuma, tanpa log masuk dan tanpa watermark.',
    modeAll: 'Semua',
    modeVideo: 'Video & Reels',
    modePhoto: 'Foto',
    modeCarousel: 'Karusel',
    inputPlaceholder: 'Tampal pautan siaran, Reel atau foto Instagram di sini...',
    pasteButton: 'Tampal',
    clearButton: 'Kosongkan',
    downloadButton: 'Muat turun',
    fetchingButton: 'Mendapatkan...',
    supportedNote: 'Menyokong siaran awam, Reels, foto dan karusel · Percuma selamanya',
    clipboardError: 'Akses papan keratan disekat. Gunakan Ctrl+V untuk menampal.',
  },
  result: {
    ...EN.result,
    readyTitle: 'Sedia untuk dimuat turun',
    downloadVideo: 'Muat Turun Video',
    downloadPhoto: 'Muat Turun Foto',
    downloadAll: 'Muat Turun Semua',
    downloading: 'Menyimpan...',
    openOriginal: 'Buka di Instagram',
    itemsFound: 'fail sedia',
    newSearch: 'Pautan baharu',
  },
  footer: {
    disclaimer: 'ReelSnap ialah alat web bebas dan tidak berkaitan dengan Instagram atau Meta.',
    globalLanguages: 'Tersedia di seluruh dunia dalam',
    copyright: 'ReelSnap. Pemuat Turun Media Instagram Percuma.',
  },
};

const TH: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – ดาวน์โหลดวิดีโอ Reels และรูปภาพ Instagram ฟรี คุณภาพ HD',
    description:
      'ดาวน์โหลดวิดีโอ Reels รูปภาพ และแคโรเซลของ Instagram ฟรีในรูปแบบ HD MP4 และ JPG เพียงวางลิงก์สาธารณะ ไม่ต้องเข้าสู่ระบบ ไม่มีลายน้ำ',
  },
  nav: {
    downloader: 'ดาวน์โหลด',
    howToUse: 'วิธีใช้',
    formats: 'รูปแบบ',
    faq: 'คำถามที่พบบ่อย',
    selectLanguage: 'ประเทศและภาษา',
    searchCountry: 'ค้นหาประเทศหรือภาษา...',
  },
  hero: {
    headline: 'ดาวน์โหลดวิดีโอและรูปภาพ Instagram คุณภาพ HD ต้นฉบับ',
    subheadline:
      'วางลิงก์สาธารณะของ Reel วิดีโอ รูปภาพ หรือแคโรเซล Instagram เพื่อบันทึกไฟล์ MP4 และ JPG ฟรี โดยไม่ต้องเข้าสู่ระบบและไม่มีลายน้ำ',
    modeAll: 'ทั้งหมด',
    modeVideo: 'วิดีโอและ Reels',
    modePhoto: 'รูปภาพ',
    modeCarousel: 'แคโรเซล',
    inputPlaceholder: 'วางลิงก์โพสต์ Reel หรือรูปภาพ Instagram ที่นี่...',
    pasteButton: 'วาง',
    clearButton: 'ล้าง',
    downloadButton: 'ดาวน์โหลด',
    fetchingButton: 'กำลังดึงข้อมูล...',
    supportedNote: 'รองรับโพสต์สาธารณะ Reels รูปภาพ และแคโรเซล · ฟรีตลอดไป',
    clipboardError: 'การเข้าถึงคลิปบอร์ดถูกบล็อก โปรดใช้ Ctrl+V เพื่อวาง',
  },
  result: {
    ...EN.result,
    readyTitle: 'พร้อมดาวน์โหลด',
    downloadVideo: 'ดาวน์โหลดวิดีโอ',
    downloadPhoto: 'ดาวน์โหลดรูปภาพ',
    downloadAll: 'ดาวน์โหลดทั้งหมด',
    downloading: 'กำลังบันทึก...',
    openOriginal: 'เปิดใน Instagram',
    itemsFound: 'ไฟล์พร้อมแล้ว',
    newSearch: 'ลิงก์ใหม่',
  },
  footer: {
    disclaimer: 'ReelSnap เป็นเครื่องมือเว็บอิสระและไม่เกี่ยวข้องกับ Instagram หรือ Meta',
    globalLanguages: 'ใช้งานได้ทั่วโลกในภาษา',
    copyright: 'ReelSnap. ตัวดาวน์โหลดสื่อ Instagram ฟรี',
  },
};

const UK: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Безкоштовний завантажувач відео, Reels, Stories і фото з Instagram',
    description:
      'Завантажуйте відео, Reels, Stories, фото та Highlights у HD MP4 і JPG безкоштовно, без входу та водяних знаків.',
  },
  nav: {
    downloader: 'Завантажувач',
    howToUse: 'Як користуватися',
    formats: 'Формати',
    faq: 'Питання',
    selectLanguage: 'Країна та мова',
    searchCountry: 'Пошук країни або мови...',
  },
  hero: {
    ...EN.hero,
    headline: 'Завантажуйте відео, Reels та фото з Instagram у HD',
    subheadline:
      'Вставте будь-яке публічне посилання Instagram (відео, Reel, Story, фото, Highlights) для миттєвого безкоштовного збереження.',
    pasteButton: 'Вставити',
    clearButton: 'Очистити',
    downloadButton: 'Завантажити',
    fetchingButton: 'Отримання...',
  },
  result: {
    ...EN.result,
    readyTitle: 'Готово до завантаження',
    downloadVideo: 'Завантажити відео',
    downloadPhoto: 'Завантажити фото',
    downloadAll: 'Завантажити все',
    downloading: 'Збереження...',
    newSearch: 'Нове посилання',
  },
};

const BN: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – ফ্রি Instagram ভিডিও, Reels, Story, ফটো ডাউনলোডার',
    description:
      'অরিজিনাল HD কোয়ালিটিতে Instagram ভিডিও, Reels, Story, ফটো এবং Highlights বিনামূল্যে ডাউনলোড করুন—কোনো লগইন বা ওয়াটারমার্ক ছাড়াই।',
  },
  nav: {
    downloader: 'ডাউনলোডার',
    howToUse: 'ব্যবহারের নিয়ম',
    formats: 'ফরম্যাট',
    faq: 'প্রশ্নোত্তর',
    selectLanguage: 'দেশ ও ভাষা',
    searchCountry: 'দেশ বা ভাষা খুঁজুন...',
  },
  hero: {
    ...EN.hero,
    headline: 'অরিজিনাল HD কোয়ালিটিতে Instagram মিডিয়া ডাউনলোড করুন',
    subheadline:
      'যেকোনো পাবলিক Instagram ভিডিও, Reel, Story, ফটো বা Highlights লিংক পেস্ট করে বিনামূল্যে MP4 ও JPG সেভ করুন।',
    pasteButton: 'পেস্ট করুন',
    clearButton: 'মুছুন',
    downloadButton: 'ডাউনলোড',
    fetchingButton: 'খোঁজা হচ্ছে...',
  },
  result: {
    ...EN.result,
    readyTitle: 'ডাউনলোডের জন্য প্রস্তুত',
    downloadVideo: 'ভিডিও ডাউনলোড করুন',
    downloadPhoto: 'ফটো ডাউনলোড করুন',
    downloadAll: 'সব ডাউনলোড করুন',
    downloading: 'সেভ হচ্ছে...',
    newSearch: 'নতুন লিংক',
  },
};

const UR: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – مفت Instagram ویڈیو، Reels، Story، فوٹو ڈاؤنلوڈر',
    description:
      'Instagram ویڈیوز، Reels، Stories، فوٹوز اور Highlights اصل HD کوالٹی میں مفت ڈاؤن لوڈ کریں—بغیر لاگ ان اور واٹر مارک کے۔',
  },
  nav: {
    downloader: 'ڈاؤنلوڈر',
    howToUse: 'طریقہ کار',
    formats: 'فارمیٹس',
    faq: 'سوالات',
    selectLanguage: 'ملک اور زبان',
    searchCountry: 'ملک یا زبان تلاش کریں...',
  },
  hero: {
    ...EN.hero,
    headline: 'Instagram میڈیا اصل HD میں ڈاؤن لوڈ کریں',
    subheadline:
      'کسی بھی پبلک Instagram ویڈیو، Reel، Story، فوٹو یا Highlight لنک کو پیسٹ کریں اور مفت MP4 یا JPG محفوظ کریں۔',
    pasteButton: 'پیسٹ کریں',
    clearButton: 'صاف کریں',
    downloadButton: 'ڈاؤن لوڈ',
    fetchingButton: 'حاصل ہو رہا ہے...',
  },
  result: {
    ...EN.result,
    readyTitle: 'ڈاؤن لوڈ کے لیے تیار',
    downloadVideo: 'ویڈیو ڈاؤن لوڈ کریں',
    downloadPhoto: 'فوٹو ڈاؤن لوڈ کریں',
    downloadAll: 'سب ڈاؤن لوڈ کریں',
    downloading: 'محفوظ ہو رہا ہے...',
    newSearch: 'نیا لنک',
  },
};

const TL: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Libreng Instagram Video, Reels, Story, Photo Downloader',
    description:
      'Mag-download ng Instagram videos, Reels, Stories, Photos, at Highlights sa orihinal na HD MP4 at JPG nang libre at walang watermark.',
  },
  nav: {
    downloader: 'Downloader',
    howToUse: 'Paano Gamitin',
    formats: 'Mga Format',
    faq: 'FAQ',
    selectLanguage: 'Bansa at Wika',
    searchCountry: 'Maghanap ng bansa o wika...',
  },
  hero: {
    ...EN.hero,
    headline: 'Mag-download ng Instagram media sa HD',
    subheadline:
      'I-paste ang anumang pampublikong link ng Instagram Video, Reel, Story, Photo, o Highlight upang mag-save ng MP4 at JPG nang libre.',
    pasteButton: 'I-paste',
    clearButton: 'Burahin',
    downloadButton: 'I-download',
    fetchingButton: 'Kinukuha...',
  },
  result: {
    ...EN.result,
    readyTitle: 'Handa nang i-download',
    downloadVideo: 'I-download ang Video',
    downloadPhoto: 'I-download ang Larawan',
    downloadAll: 'I-download Lahat',
    downloading: 'Sine-save...',
    newSearch: 'Bagong link',
  },
};

const EL: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Δωρεάν Λήψη Βίντεο, Reels, Story, Φωτογραφιών Instagram',
    description:
      'Κατεβάστε βίντεο, Reels, Stories, φωτογραφίες και Highlights από το Instagram σε HD MP4 & JPG δωρεάν, χωρίς σύνδεση και υδατογράφημα.',
  },
  nav: {
    downloader: 'Λήψη',
    howToUse: 'Οδηγός',
    formats: 'Μορφές',
    faq: 'Ερωτήσεις',
    selectLanguage: 'Χώρα & Γλώσσα',
    searchCountry: 'Αναζήτηση χώρας ή γλώσσας...',
  },
  hero: {
    ...EN.hero,
    headline: 'Κατεβάστε βίντεο και φωτογραφίες Instagram σε HD',
    pasteButton: 'Επικόλληση',
    clearButton: 'Καθαρισμός',
    downloadButton: 'Λήψη',
    fetchingButton: 'Φόρτωση...',
  },
  result: {
    ...EN.result,
    readyTitle: 'Έτοιμο για λήψη',
    downloadVideo: 'Λήψη Βίντεο',
    downloadPhoto: 'Λήψη Φωτογραφίας',
    downloadAll: 'Λήψη Όλων',
    downloading: 'Αποθήκευση...',
    newSearch: 'Νέος σύνδεσμος',
  },
};

const HU: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Ingyenes Instagram Videó, Reels, Story, Fotó Letöltő',
    description:
      'Tölts le Instagram videókat, Reels-eket, sztorikat, fotókat és kiemeléseket eredeti HD MP4 és JPG minőségben ingyen.',
  },
  nav: {
    downloader: 'Letöltő',
    howToUse: 'Használat',
    formats: 'Formátumok',
    faq: 'GYIK',
    selectLanguage: 'Ország és nyelv',
    searchCountry: 'Ország vagy nyelv keresése...',
  },
  hero: {
    ...EN.hero,
    headline: 'Tölts le Instagram médiát eredeti HD minőségben',
    pasteButton: 'Beillesztés',
    clearButton: 'Törlés',
    downloadButton: 'Letöltés',
    fetchingButton: 'Betöltés...',
  },
  result: {
    ...EN.result,
    readyTitle: 'Letöltésre kész',
    downloadVideo: 'Videó letöltése',
    downloadPhoto: 'Fotó letöltése',
    downloadAll: 'Összes letöltése',
    downloading: 'Mentés...',
    newSearch: 'Új link',
  },
};

const DA: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Gratis Instagram Video, Reels, Story, Foto Downloader',
    description:
      'Download Instagram-videoer, Reels, Stories, fotos og Highlights i original HD MP4 og JPG gratis uden login.',
  },
  nav: {
    downloader: 'Downloader',
    howToUse: 'Sådan gør du',
    formats: 'Formater',
    faq: 'FAQ',
    selectLanguage: 'Land & Sprog',
    searchCountry: 'Søg efter land eller sprog...',
  },
  hero: {
    ...EN.hero,
    headline: 'Download Instagram-medier i original HD',
    pasteButton: 'Indsæt',
    clearButton: 'Ryd',
    downloadButton: 'Download',
    fetchingButton: 'Henter...',
  },
  result: {
    ...EN.result,
    readyTitle: 'Klar til download',
    downloadVideo: 'Download video',
    downloadPhoto: 'Download foto',
    downloadAll: 'Download alle',
    downloading: 'Gemmer...',
    newSearch: 'Nyt link',
  },
};

const FI: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Ilmainen Instagram-video, Reels, Story, Kuva -lataaja',
    description:
      'Lataa Instagram-videoita, Reels-videoita, tarinoita, kuvia ja kohokohtia alkuperäisellä HD-laadulla ilmaiseksi.',
  },
  nav: {
    downloader: 'Lataaja',
    howToUse: 'Käyttöohje',
    formats: 'Muodot',
    faq: 'UKK',
    selectLanguage: 'Maa ja kieli',
    searchCountry: 'Hae maata tai kieltä...',
  },
  hero: {
    ...EN.hero,
    headline: 'Lataa Instagram-mediaa alkuperäisellä HD-laadulla',
    pasteButton: 'Liitä',
    clearButton: 'Tyhjennä',
    downloadButton: 'Lataa',
    fetchingButton: 'Haetaan...',
  },
  result: {
    ...EN.result,
    readyTitle: 'Valmis ladattavaksi',
    downloadVideo: 'Lataa video',
    downloadPhoto: 'Lataa kuva',
    downloadAll: 'Lataa kaikki',
    downloading: 'Tallennetaan...',
    newSearch: 'Uusi linkki',
  },
};

const NO: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – Gratis Instagram Video, Reels, Story, Foto Nedlaster',
    description:
      'Last ned Instagram-videoer, Reels, Stories, bilder og Høydepunkter i original HD MP4 og JPG helt gratis.',
  },
  nav: {
    downloader: 'Nedlaster',
    howToUse: 'Slik bruker du',
    formats: 'Formater',
    faq: 'FAQ',
    selectLanguage: 'Land og språk',
    searchCountry: 'Søk etter land eller språk...',
  },
  hero: {
    ...EN.hero,
    headline: 'Last ned Instagram-media i original HD',
    pasteButton: 'Lim inn',
    clearButton: 'Tøm',
    downloadButton: 'Last ned',
    fetchingButton: 'Henter...',
  },
  result: {
    ...EN.result,
    readyTitle: 'Klar for nedlasting',
    downloadVideo: 'Last ned video',
    downloadPhoto: 'Last ned bilde',
    downloadAll: 'Last ned alle',
    downloading: 'Lagrer...',
    newSearch: 'Ny lenke',
  },
};

const HE: TranslationPack = {
  ...EN,
  seo: {
    title: 'ReelSnap – הורדה חינמית של סרטונים, Reels, סטוריז ותמונות מאינסטגרם',
    description:
      'הורידו סרטוני אינסטגרם, Reels, סטוריז, תמונות והיילייטס באיכות HD מקורית בחינם וללא סימן מים.',
  },
  nav: {
    downloader: 'הורדה',
    howToUse: 'איך להשתמש',
    formats: 'פורמטים',
    faq: 'שאלות נפוצות',
    selectLanguage: 'מדינה ושפה',
    searchCountry: 'חיפוש מדינה או שפה...',
  },
  hero: {
    ...EN.hero,
    headline: 'הורידו סרטונים ותמונות מאינסטגרם באיכות HD',
    pasteButton: 'הדבק',
    clearButton: 'נקה',
    downloadButton: 'הורד',
    fetchingButton: 'טוען...',
  },
  result: {
    ...EN.result,
    readyTitle: 'מוכן להורדה',
    downloadVideo: 'הורד סרטון',
    downloadPhoto: 'הורד תמונה',
    downloadAll: 'הורד הכל',
    downloading: 'שומר...',
    newSearch: 'קישור חדש',
  },
};

export const TRANSLATIONS: Record<LanguageCode, TranslationPack> = {
  en: EN,
  hi: HI,
  es: ES,
  pt: PT,
  fr: FR,
  de: DE,
  it: IT,
  ru: RU,
  ar: AR,
  ja: JA,
  ko: KO,
  zh: ZH,
  id: ID,
  tr: TR,
  vi: VI,
  th: TH,
  ms: MS,
  nl: NL,
  pl: PL,
  uk: UK,
  cs: CS,
  ro: RO,
  sk: SK,
  sv: SV,
  fa: FA,
  bn: BN,
  ur: UR,
  tl: TL,
  el: EL,
  hu: HU,
  da: DA,
  fi: FI,
  no: NO,
  he: HE,
};

export function isSupportedLanguage(code: string | null | undefined): code is LanguageCode {
  if (!code) return false;
  return code in TRANSLATIONS;
}

export function detectInitialLanguage(): LanguageCode {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang')?.toLowerCase();
    if (isSupportedLanguage(queryLang)) return queryLang;

    try {
      const saved = window.localStorage.getItem('reelsnap_lang');
      if (isSupportedLanguage(saved)) return saved;
    } catch {
      // Ignore storage access errors in restricted iframes
    }

    const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const raw of browserLangs) {
      if (!raw) continue;
      const base = raw.toLowerCase().split('-')[0];
      if (isSupportedLanguage(base)) return base;
    }
  }
  return 'en';
}
