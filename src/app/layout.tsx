import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { LOCALES } from '@/i18n/translations';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAFAFA',
};

// Schema.org structured data (WebApplication + HowTo + FAQPage)
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'ReelSnap',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript',
      inLanguage: LOCALES.map((l) => l.code),
      description:
        'Free online Instagram video, Reel, photo, and carousel downloader in original HD quality without watermarks or login.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'HowTo',
      name: 'How to download Instagram videos and photos with ReelSnap',
      description: 'Save public Instagram Reels, videos, photos, and carousels in three simple steps.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Copy the Instagram link',
          text: 'Open Instagram, tap the Share or three-dot icon on any public Reel, video, or photo post, and select Copy Link.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Paste the link into ReelSnap',
          text: 'Return to ReelSnap, paste the copied URL into the input field, and select Download to inspect the media.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Save in original HD quality',
          text: 'Preview every video or photo slide and save MP4 videos or JPG images directly to your phone or computer.',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is ReelSnap completely free to use?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. ReelSnap is 100% free with unlimited downloads, no registration, no Instagram login, and no paid subscriptions.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I download both Instagram Reels videos and post photos?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. ReelSnap supports Instagram Reels (HD MP4 with audio), single post photos (original JPG), IGTV videos, and multi-slide carousel posts containing both photos and videos.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does ReelSnap work on Android, iPhone, and desktop?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. ReelSnap runs directly inside Chrome, Safari, Firefox, and Edge across Android, iOS, Windows, and macOS without installing an app.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I download content from private Instagram accounts?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. To respect user privacy and platform rules, ReelSnap only processes publicly accessible Instagram links.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        {/* Fonts: Bricolage Grotesque (Display) + DM Sans (Body) + Devanagari/Arabic support */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Noto+Sans+Arabic:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
      </head>
      <body className="bg-[#FAFAFA] text-[#111111] antialiased selection:bg-[#E11D48]/15 selection:text-[#E11D48]">
        {children}
      </body>
    </html>
  );
}
