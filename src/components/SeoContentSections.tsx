'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LOCALES, type LanguageCode, type TranslationPack } from '../i18n/translations';
import Image from 'next/image';
import logo from '../img/logo.png';
import { LEGAL_LABELS } from '../i18n/legal';

type SeoContentSectionsProps = {
  lang: LanguageCode;
  t: TranslationPack;
  onChangeLang: (next: LanguageCode) => void;
};

export function SeoContentSections({ lang, t, onChangeLang }: SeoContentSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Section 1: Numbered Editorial How-To Guide */}
      <section id="how-to-use" className="py-16 sm:py-24 border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance">
              {t.guide.sectionTitle}
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              {t.guide.sectionSubtitle}
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {t.guide.steps.map((step) => (
              <li key={step.number} className="pt-6 border-t border-zinc-300">
                <span className="text-sm font-semibold text-[#E11D48] tabular-nums">
                  {step.number}.
                </span>
                <h3 className="mt-3 text-lg font-semibold text-zinc-950">{step.title}</h3>
                <p className="mt-2.5 text-sm sm:text-base text-zinc-600 leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 2: Asymmetric Editorial Bento — Supported Formats */}
      <section id="formats" className="py-16 sm:py-24 border-t border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance">
              {t.formats.sectionTitle}
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              {t.formats.sectionSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {t.formats.cards.map((card, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <article
                  key={card.title}
                  className={`${spanClass} p-7 bg-[#FAFAFA] border border-zinc-200 rounded-xl flex flex-col justify-between`}
                >
                  <div>
                    <p className="text-xs font-medium text-zinc-500">{card.meta}</p>
                    <h3 className="mt-2.5 text-xl font-semibold text-zinc-950 tracking-tight">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xl">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Accessible FAQ Accordion */}
      <section id="faq" className="py-16 sm:py-24 border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance">
                {t.faq.sectionTitle}
              </h2>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed">
                {t.faq.sectionSubtitle}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {t.faq.items.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-6 text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] rounded"
                    >
                      <span className="text-base font-semibold text-zinc-950">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-zinc-900' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pe-8 text-sm sm:text-base text-zinc-600 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer with SEO Language Links */}
      <footer className="py-14 border-t border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
            <div className="max-w-md">
              <a
                href="#downloader"
                className="inline-block"
              >
                <Image src={logo} alt="ReelSnap" className="h-8 w-auto" />
              </a>
              <p className="mt-2.5 text-xs sm:text-sm text-zinc-500 leading-relaxed">
                {t.footer.disclaimer}
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-600">
              <a href="#downloader" className="hover:text-zinc-950 transition-colors">
                {t.nav.downloader}
              </a>
              <a href="#how-to-use" className="hover:text-zinc-950 transition-colors">
                {t.nav.howToUse}
              </a>
              <a href="#formats" className="hover:text-zinc-950 transition-colors">
                {t.nav.formats}
              </a>
              <a href="#faq" className="hover:text-zinc-950 transition-colors">
                {t.nav.faq}
              </a>
              <a href="#/contact" className="hover:text-zinc-950 transition-colors">
                {LEGAL_LABELS[lang].contact}
              </a>
              <a href="#/privacy" className="hover:text-zinc-950 transition-colors">
                {LEGAL_LABELS[lang].privacy}
              </a>
              <a href="#/terms" className="hover:text-zinc-950 transition-colors">
                {LEGAL_LABELS[lang].terms}
              </a>
            </nav>
          </div>

          <div className="pt-8 border-t border-zinc-200">
            <p className="text-xs font-medium text-zinc-500 mb-3">{t.footer.globalLanguages}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-600">
              {LOCALES.map((locale) => (
                <button
                  key={locale.code}
                  type="button"
                  onClick={() => {
                    onChangeLang(locale.code);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`transition-colors cursor-pointer ${
                    locale.code === lang
                      ? 'text-zinc-950 font-semibold underline underline-offset-4'
                      : 'hover:text-zinc-950'
                  }`}
                >
                  {locale.nativeName} ({locale.countryCode})
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-100 text-xs text-zinc-400">
            © {new Date().getFullYear()} {t.footer.copyright}
          </div>
        </div>
      </footer>
    </>
  );
}
