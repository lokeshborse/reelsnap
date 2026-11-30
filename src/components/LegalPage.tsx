import { ArrowLeft, Mail } from 'lucide-react';
import { CONTACT_EMAIL, LEGAL_CONTENT, LEGAL_LABELS, type LegalPageId } from '../i18n/legal';
import type { LanguageCode, TranslationPack } from '../i18n/translations';

type LegalPageProps = {
  page: LegalPageId;
  lang: LanguageCode;
  t: TranslationPack;
};

export function LegalPage({ page, lang, t }: LegalPageProps) {
  const labels = LEGAL_LABELS[lang];
  const content = LEGAL_CONTENT[page];

  return (
    <>
      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <a
            href="#downloader"
            className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            {labels.backHome}
          </a>

          <h1
            className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {labels[page]}
          </h1>
          {content.updated && <p className="mt-2 text-xs text-zinc-400">{content.updated}</p>}
          <p className="mt-5 text-base text-zinc-600 leading-relaxed">{content.intro}</p>

          <div className="mt-10 space-y-8">
            {content.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-semibold text-zinc-950">{section.heading}</h2>
                <div className="mt-2 space-y-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {page === 'contact' && (
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-8 inline-flex items-center gap-2 h-11 px-5 text-sm font-medium text-white bg-zinc-950 rounded-lg hover:bg-zinc-800 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          )}
        </div>
      </section>

      <footer className="py-10 border-t border-zinc-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <span>
            © {new Date().getFullYear()} {t.footer.copyright}
          </span>
          <nav aria-label="Legal navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="#/contact" className="hover:text-zinc-950 transition-colors">{labels.contact}</a>
            <a href="#/privacy" className="hover:text-zinc-950 transition-colors">{labels.privacy}</a>
            <a href="#/terms" className="hover:text-zinc-950 transition-colors">{labels.terms}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
