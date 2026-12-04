'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { LanguageCode, TranslationPack } from '../i18n/translations';
import Image from 'next/image';
import logo from '../img/logo.png';
import { LEGAL_LABELS } from '../i18n/legal';
import {
  TOOL_PAGES,
  TOOL_PAGE_LIST,
  type ToolPageId,
} from '../config/toolPages';
import type { ResolvedStepImages } from '../server/stepImages';
import { buildLocalizedHref } from './Navbar';
import { StepGuideVisual } from './StepGuideVisual';

type SeoContentSectionsProps = {
  lang: LanguageCode;
  t: TranslationPack;
  activeTool: ToolPageId;
  stepImages: ResolvedStepImages;
};

export function SeoContentSections({
  lang,
  t,
  activeTool,
  stepImages,
}: SeoContentSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const pageConfig = TOOL_PAGES[activeTool];
  const relatedTools = TOOL_PAGE_LIST.filter((tool) => tool.id !== activeTool);

  const useLocalizedHomeCopy = activeTool === 'home' && lang !== 'en';
  const guideTitle = useLocalizedHomeCopy ? t.guide.sectionTitle : pageConfig.guide.sectionTitle;
  const guideSubtitle = useLocalizedHomeCopy ? t.guide.sectionSubtitle : pageConfig.guide.sectionSubtitle;
  const featuresTitle = useLocalizedHomeCopy ? t.formats.sectionTitle : pageConfig.features.sectionTitle;
  const featuresSubtitle = useLocalizedHomeCopy ? t.formats.sectionSubtitle : pageConfig.features.sectionSubtitle;
  const featureCards = useLocalizedHomeCopy ? t.formats.cards : pageConfig.features.cards;
  const faqTitle = useLocalizedHomeCopy ? t.faq.sectionTitle : pageConfig.faq.sectionTitle;
  const faqSubtitle = useLocalizedHomeCopy ? t.faq.sectionSubtitle : pageConfig.faq.sectionSubtitle;
  const faqItems = useLocalizedHomeCopy ? t.faq.items : pageConfig.faq.items;

  return (
    <>
      {/* Section 1: Visual 3-Step Editorial How-To Guide (supports user images in /public/img/<tool>/) */}
      <section id="how-to-use" className="py-16 sm:py-24 border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance">
              {guideTitle}
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              {guideSubtitle}
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {pageConfig.guide.steps.map((step, index) => {
              const localizedStep = useLocalizedHomeCopy ? t.guide.steps[index] : null;
              const title = localizedStep ? localizedStep.title : step.title;
              const description = localizedStep ? localizedStep.description : step.description;

              return (
                <li key={step.number} className="flex flex-col">
                  <StepGuideVisual
                    toolId={activeTool}
                    stepNumber={step.number}
                    caption={step.visualCaption}
                    imageSrc={stepImages[step.imageBaseName]}
                    alt={`${pageConfig.toolTitle} — ${title}`}
                  />
                  <div className="mt-5 pt-4 border-t border-zinc-200">
                    <span className="text-sm font-semibold text-[#E11D48] tabular-nums">
                      {step.number}.
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-zinc-950">{title}</h3>
                    <p className="mt-2 text-sm sm:text-base text-zinc-600 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Section 2: Asymmetric Editorial Bento — Page-Specific Capabilities & Keywords */}
      <section id="formats" className="py-16 sm:py-24 border-t border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance">
              {featuresTitle}
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              {featuresSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {featureCards.map((card, index) => {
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

      {/* Section 3: Explore Dedicated ReelSnap Tool Pages (Internal SEO & Cross-Navigation) */}
      <section id="all-tools" className="py-16 sm:py-24 border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance">
              Explore all Instagram downloaders
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              Every tool page includes step-by-step guides tailored to that format, while still letting you download any link you paste.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedTools.map((tool) => (
              <Link
                key={tool.id}
                href={buildLocalizedHref(tool.slug, lang)}
                className="group p-6 bg-white border border-zinc-200 hover:border-zinc-900 rounded-xl transition-colors flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-zinc-950 group-hover:text-[#E11D48] transition-colors">
                      {tool.toolTitle}
                    </h3>
                    <ArrowUpRight
                      className="w-4 h-4 text-zinc-400 group-hover:text-[#E11D48] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                    {tool.cardSummary}
                  </p>
                </div>
                <span className="text-xs font-medium text-zinc-500">
                  {tool.slug === '/' ? 'Universal Home' : tool.slug}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Interactive Accessible Page-Specific FAQ Accordion */}
      <section id="faq" className="py-16 sm:py-24 border-t border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance">
                {faqTitle}
              </h2>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed">
                {faqSubtitle}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {faqItems.map((item, index) => {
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

      {/* Quiet Editorial Footer with All Dedicated Tool Pages */}
      <footer className="py-14 border-t border-zinc-200 bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <Link href={buildLocalizedHref('/', lang)} className="inline-block">
                <Image src={logo} alt="ReelSnap" className="h-8 w-auto" />
              </Link>
              <p className="mt-2.5 text-xs sm:text-sm text-zinc-500 leading-relaxed max-w-md">
                {t.footer.disclaimer}
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-zinc-900 mb-3">Dedicated Downloaders</p>
              <nav aria-label="Dedicated tool pages" className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-zinc-600">
                {TOOL_PAGE_LIST.map((tool) => (
                  <Link
                    key={tool.id}
                    href={buildLocalizedHref(tool.slug, lang)}
                    className={`hover:text-zinc-950 transition-colors ${
                      tool.id === activeTool ? 'text-zinc-950 font-semibold' : ''
                    }`}
                  >
                    {tool.shortLabel}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-zinc-900 mb-3">Resources &amp; Legal</p>
              <nav aria-label="Footer legal navigation" className="flex flex-col gap-2 text-sm text-zinc-600">
                <a href="#how-to-use" className="hover:text-zinc-950 transition-colors">
                  {t.nav.howToUse}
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
          </div>

          <div className="pt-6 border-t border-zinc-200/70 text-xs text-zinc-400">
            © {new Date().getFullYear()} {t.footer.copyright}
          </div>
        </div>
      </footer>
    </>
  );
}
