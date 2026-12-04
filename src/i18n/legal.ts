import type { LanguageCode } from './translations';

// TODO: replace with your real support email before going live.
export const CONTACT_EMAIL = 'your-email@example.com';

export type LegalPageId = 'contact' | 'privacy' | 'terms';

export type LegalLabels = {
  contact: string;
  privacy: string;
  terms: string;
  backHome: string;
};

export const LEGAL_LABELS: Record<LanguageCode, LegalLabels> = {
  en: { contact: 'Contact', privacy: 'Privacy Policy', terms: 'Terms & Conditions', backHome: 'Back to home' },
  hi: { contact: 'संपर्क', privacy: 'गोपनीयता नीति', terms: 'नियम और शर्तें', backHome: 'होम पर वापस जाएँ' },
  es: { contact: 'Contacto', privacy: 'Política de privacidad', terms: 'Términos y condiciones', backHome: 'Volver al inicio' },
  pt: { contact: 'Contato', privacy: 'Política de Privacidade', terms: 'Termos e Condições', backHome: 'Voltar ao início' },
  fr: { contact: 'Contact', privacy: 'Politique de confidentialité', terms: 'Conditions générales', backHome: 'Retour à l’accueil' },
  de: { contact: 'Kontakt', privacy: 'Datenschutzerklärung', terms: 'Allgemeine Geschäftsbedingungen', backHome: 'Zurück zur Startseite' },
  it: { contact: 'Contatti', privacy: 'Informativa sulla privacy', terms: 'Termini e condizioni', backHome: 'Torna alla home' },
  ru: { contact: 'Контакты', privacy: 'Политика конфиденциальности', terms: 'Условия использования', backHome: 'На главную' },
  ar: { contact: 'اتصل بنا', privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام', backHome: 'العودة إلى الرئيسية' },
  ja: { contact: 'お問い合わせ', privacy: 'プライバシーポリシー', terms: '利用規約', backHome: 'ホームに戻る' },
  ko: { contact: '문의하기', privacy: '개인정보 처리방침', terms: '이용약관', backHome: '홈으로 돌아가기' },
  zh: { contact: '联系我们', privacy: '隐私政策', terms: '条款与条件', backHome: '返回首页' },
  id: { contact: 'Kontak', privacy: 'Kebijakan Privasi', terms: 'Syarat & Ketentuan', backHome: 'Kembali ke beranda' },
  tr: { contact: 'İletişim', privacy: 'Gizlilik Politikası', terms: 'Şartlar ve Koşullar', backHome: 'Ana sayfaya dön' },
  vi: { contact: 'Liên hệ', privacy: 'Chính sách quyền riêng tư', terms: 'Điều khoản & Điều kiện', backHome: 'Về trang chủ' },
  th: { contact: 'ติดต่อเรา', privacy: 'นโยบายความเป็นส่วนตัว', terms: 'ข้อกำหนดและเงื่อนไข', backHome: 'กลับไปหน้าหลัก' },
  ms: { contact: 'Hubungi Kami', privacy: 'Dasar Privasi', terms: 'Terma & Syarat', backHome: 'Kembali ke laman utama' },
  nl: { contact: 'Contact', privacy: 'Privacybeleid', terms: 'Algemene voorwaarden', backHome: 'Terug naar home' },
  pl: { contact: 'Kontakt', privacy: 'Polityka prywatności', terms: 'Regulamin', backHome: 'Powrót do strony głównej' },
  uk: { contact: 'Контакти', privacy: 'Політика конфіденційності', terms: 'Умови використання', backHome: 'На головну' },
  cs: { contact: 'Kontakt', privacy: 'Zásady ochrany osobních údajů', terms: 'Smluvní podmínky', backHome: 'Zpět na úvod' },
  ro: { contact: 'Contact', privacy: 'Politica de confidențialitate', terms: 'Termeni și condiții', backHome: 'Înapoi la pagina principală' },
  sk: { contact: 'Kontakt', privacy: 'Zásady ochrany osobních údajů', terms: 'Zmluvné podmienky', backHome: 'Späť na úvod' },
  sv: { contact: 'Kontakt', privacy: 'Integritetspolicy', terms: 'Villkor', backHome: 'Tillbaka till startsidan' },
  fa: { contact: 'تماس با ما', privacy: 'سیاست حریم خصوصی', terms: 'شرایط و ضوابط', backHome: 'بازگشت به صفحه اصلی' },
  bn: { contact: 'যোগাযোগ', privacy: 'গোপনীয়তা নীতি', terms: 'শর্তাবলী', backHome: 'হোমে ফিরে যান' },
  ur: { contact: 'رابطہ', privacy: 'رازداری کی پالیسی', terms: 'شرائط و ضوابط', backHome: 'ہوم پر واپس جائیں' },
  tl: { contact: 'Makipag-ugnayan', privacy: 'Patakaran sa Privacy', terms: 'Mga Tuntunin', backHome: 'Bumalik sa home' },
  el: { contact: 'Επικοινωνία', privacy: 'Πολιτική Απορρήτου', terms: 'Όροι Χρήσης', backHome: 'Επιστροφή στην αρχική' },
  hu: { contact: 'Kapcsolat', privacy: 'Adatvédelmi irányelvek', terms: 'Felhasználási feltételek', backHome: 'Vissza a főoldalra' },
  da: { contact: 'Kontakt', privacy: 'Privatlivspolitik', terms: 'Vilkår og betingelser', backHome: 'Tilbage til forsiden' },
  fi: { contact: 'Yhteystiedot', privacy: 'Tietosuojakäytäntö', terms: 'Käyttöehdot', backHome: 'Takaisin etusivulle' },
  no: { contact: 'Kontakt', privacy: 'Personvern', terms: 'Vilkår og betingelser', backHome: 'Tilbake til forsiden' },
  he: { contact: 'צור קשר', privacy: 'מדיניות פרטיות', terms: 'תנאי שימוש', backHome: 'חזרה לדף הבית' },
};

export type LegalSection = { heading: string; body: string[] };

// Page bodies are written in English and shown in every interface language.
export const LEGAL_CONTENT: Record<LegalPageId, { updated: string; intro: string; sections: LegalSection[] }> = {
  contact: {
    updated: '',
    intro:
      'Have a question, found a bug, or want to report content? Send us a message and we will get back to you as soon as we can.',
    sections: [
      {
        heading: 'Email',
        body: ['For support, feedback, business enquiries, or copyright and takedown requests, write to us at the address below.'],
      },
      {
        heading: 'Before you write',
        body: [
          'ReelSnap only works with public Instagram posts. Private accounts and content that requires login cannot be downloaded.',
          'Please include the link you tried and a short description of the problem so we can help faster.',
        ],
      },
    ],
  },
  privacy: {
    updated: 'Last updated: November 2026',
    intro:
      'ReelSnap is a free tool for saving public Instagram media. This policy explains what information is handled when you use it.',
    sections: [
      {
        heading: 'Information we do not collect',
        body: [
          'We do not ask you to create an account, and we never ask for your Instagram username or password.',
          'We do not store the links you paste or the videos and photos you download.',
        ],
      },
      {
        heading: 'Information handled to run the service',
        body: [
          'When you submit a link, it is sent to our server so the public media can be located and delivered to your browser. It is used only for that request.',
          'Your IP address is used temporarily in memory to limit the number of requests and prevent abuse. It is not kept as a long-term record.',
        ],
      },
      {
        heading: 'Local storage',
        body: ['Your chosen interface language is saved in your browser’s local storage so the site opens in the same language next time. You can clear it at any time from your browser settings.'],
      },
      {
        heading: 'Third parties',
        body: ['ReelSnap is not affiliated with Instagram or Meta. Media is fetched from Instagram’s public servers, which are governed by their own policies.'],
      },
      {
        heading: 'Changes and contact',
        body: ['We may update this policy from time to time. Questions about privacy can be sent through the Contact page.'],
      },
    ],
  },
  terms: {
    updated: 'Last updated: November 2026',
    intro: 'By using ReelSnap you agree to the terms below. If you do not agree, please do not use the service.',
    sections: [
      {
        heading: 'Use of the service',
        body: [
          'ReelSnap is provided free of charge to help you save public Instagram videos, Reels, photos, and carousels.',
          'You may only download content that is public and that you own or have permission to save.',
        ],
      },
      {
        heading: 'Copyright and responsibility',
        body: [
          'All media remains the property of its original creators. You are responsible for how you use downloaded content and for respecting copyright and Instagram’s terms.',
          'Do not use ReelSnap to infringe on others’ rights, to harass anyone, or to republish content without permission.',
        ],
      },
      {
        heading: 'No affiliation',
        body: ['ReelSnap is an independent tool and is not affiliated with, endorsed by, or sponsored by Instagram or Meta.'],
      },
      {
        heading: 'Availability and disclaimer',
        body: [
          'The service is provided “as is” without warranties. Downloads may fail or change if Instagram changes its platform, and we do not guarantee uninterrupted availability.',
          'To the fullest extent permitted by law, we are not liable for any loss arising from your use of the service.',
        ],
      },
      {
        heading: 'Abuse and changes',
        body: ['We may limit or block access to protect the service from abuse. We may update these terms at any time; continued use means you accept the updated terms.'],
      },
    ],
  },
};
