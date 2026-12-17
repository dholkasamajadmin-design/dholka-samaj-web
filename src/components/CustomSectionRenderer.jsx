import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

function SectionActionButton({ text, link, darkBg }) {
  if (!text || !link) return null;
  const isInternal = link.startsWith('/');
  const btnClass = darkBg
    ? 'inline-flex items-center gap-2 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm rounded-xl shadow-lg transition-transform hover:scale-105'
    : 'inline-flex items-center gap-2 px-6 py-3 bg-red-900 hover:bg-red-800 text-amber-200 font-bold text-xs sm:text-sm rounded-xl shadow-md border border-amber-400/40 transition-transform hover:scale-105';

  if (isInternal) {
    return (
      <Link to={link} className={btnClass}>
        <span>{text}</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    );
  }
  return (
    <a href={link} target="_blank" rel="noreferrer" className={btnClass}>
      <span>{text}</span>
      <ArrowRight className="w-4 h-4" />
    </a>
  );
}

/**
 * Renders a single admin-configured custom section block in English or Gujarati.
 */
export function CustomSectionBlock({ section }) {
  const { lang } = useLanguage();
  if (!section || section.enabled === false) return null;

  const badge = lang === 'gu' ? (section.badgeGu || section.badgeEn) : (section.badgeEn || section.badgeGu);
  const title = lang === 'gu' ? (section.titleGu || section.titleEn) : (section.titleEn || section.titleGu);
  const subtitle = lang === 'gu' ? (section.subtitleGu || section.subtitleEn) : (section.subtitleEn || section.subtitleGu);
  const content = lang === 'gu' ? (section.contentGu || section.contentEn) : (section.contentEn || section.contentGu);
  const buttonText = lang === 'gu' ? (section.buttonTextGu || section.buttonTextEn) : (section.buttonTextEn || section.buttonTextGu);

  const isDark = section.theme === 'maroon-gold';
  const isCream = section.theme === 'cream';
  const layout = section.layout || 'text-image';
  const cards = Array.isArray(section.cards) ? section.cards : [];

  // 1. BANNER LAYOUT
  if (layout === 'banner') {
    return (
      <section className={`py-12 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-gradient-to-r from-red-950 via-red-900 to-amber-950 text-white border-y-2 border-amber-500/40' : ''}`}>
        <div className="max-w-6xl mx-auto">
          <div className={`rounded-3xl p-6 sm:p-10 shadow-xl border-2 flex flex-col md:flex-row items-center justify-between gap-8 ${
            isDark
              ? 'bg-red-900/40 border-amber-400/50 text-white'
              : isCream
                ? 'bg-amber-50/90 border-amber-300 text-stone-900'
                : 'bg-white/95 border-amber-300 text-stone-900'
          }`}>
            <div className="space-y-3 flex-1 text-center md:text-left">
              {badge && (
                <span className={`inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                  isDark ? 'bg-red-950 text-amber-300 border border-amber-400/40' : 'bg-amber-100 text-red-900 border border-amber-300'
                }`}>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{badge}</span>
                </span>
              )}
              {title && (
                <h2 className={`text-2xl sm:text-4xl font-black font-cinzel ${isDark ? 'text-white' : 'text-red-950'}`}>
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-amber-200' : 'text-amber-800'}`}>
                  {subtitle}
                </p>
              )}
              {content && (
                <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${isDark ? 'text-stone-200' : 'text-stone-600'}`}>
                  {content}
                </p>
              )}
              <div className="pt-2">
                <SectionActionButton text={buttonText} link={section.buttonLink} darkBg={isDark} />
              </div>
            </div>

            {section.imageUrl && (
              <div className="w-full md:w-80 h-52 rounded-2xl overflow-hidden shadow-lg border-2 border-amber-400/60 shrink-0">
                <img src={section.imageUrl} alt={title || 'Section visual'} className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // 2. CARDS GRID LAYOUT
  if (layout === 'cards') {
    return (
      <section className={`py-12 px-4 sm:px-6 lg:px-8 ${
        isDark
          ? 'bg-gradient-to-b from-red-950 to-amber-950 text-white border-y border-amber-500/30'
          : isCream
            ? 'bg-amber-50/50 border-y border-amber-200'
            : ''
      }`}>
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            {badge && (
              <span className={`text-xs font-extrabold uppercase tracking-widest ${isDark ? 'text-amber-300' : 'text-red-900'}`}>
                {badge}
              </span>
            )}
            {title && (
              <h2 className={`text-2xl sm:text-3xl font-bold font-cinzel ${isDark ? 'text-white' : 'text-stone-900'}`}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={`text-xs sm:text-sm ${isDark ? 'text-stone-200' : 'text-stone-600'}`}>
                {subtitle}
              </p>
            )}
          </div>

          {content && (
            <p className={`text-xs sm:text-sm max-w-3xl mx-auto text-center whitespace-pre-line leading-relaxed ${isDark ? 'text-stone-200' : 'text-stone-600'}`}>
              {content}
            </p>
          )}

          {cards.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.map((card, idx) => {
                const cardTitle = lang === 'gu' ? (card.titleGu || card.titleEn) : (card.titleEn || card.titleGu);
                const cardDesc = lang === 'gu' ? (card.descGu || card.descEn) : (card.descEn || card.descGu);
                return (
                  <div
                    key={card.id || idx}
                    className={`rounded-2xl overflow-hidden shadow-lg border transition-all flex flex-col justify-between ${
                      isDark
                        ? 'bg-red-900/60 border-amber-400/30 text-white'
                        : 'bg-white/95 border-amber-200 hover:border-amber-400 text-stone-900'
                    }`}
                  >
                    {card.imageUrl && (
                      <div className="h-40 w-full overflow-hidden">
                        <img src={card.imageUrl} alt={cardTitle || 'Card'} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="p-5 space-y-2 flex-1">
                      {card.tag && (
                        <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isDark ? 'bg-amber-400 text-red-950' : 'bg-red-50 text-red-900 border border-red-200'
                        }`}>
                          {card.tag}
                        </span>
                      )}
                      {cardTitle && (
                        <h3 className={`text-base font-bold ${isDark ? 'text-amber-200' : 'text-stone-900'}`}>
                          {cardTitle}
                        </h3>
                      )}
                      {cardDesc && (
                        <p className={`text-xs leading-relaxed whitespace-pre-line ${isDark ? 'text-stone-200' : 'text-stone-600'}`}>
                          {cardDesc}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {buttonText && section.buttonLink && (
            <div className="text-center pt-2">
              <SectionActionButton text={buttonText} link={section.buttonLink} darkBg={isDark} />
            </div>
          )}
        </div>
      </section>
    );
  }

  // 3. NOTICE / GUIDELINES BOX LAYOUT
  if (layout === 'notice') {
    const lines = (content || '').split('\n').filter(l => l.trim().length > 0);
    return (
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-amber-400/60 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-200 pb-4">
            <div className="space-y-1">
              {badge && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-red-900 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
                  <FileText className="w-3.5 h-3.5" />
                  <span>{badge}</span>
                </span>
              )}
              {title && (
                <h2 className="text-xl sm:text-2xl font-black text-red-950 font-cinzel">
                  {title}
                </h2>
              )}
              {subtitle && <p className="text-xs text-stone-600">{subtitle}</p>}
            </div>
            <SectionActionButton text={buttonText} link={section.buttonLink} darkBg={false} />
          </div>

          {lines.length > 0 && (
            <div className="space-y-2.5">
              {lines.map((line, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs sm:text-sm text-stone-800 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  // 4. DEFAULT: TEXT + IMAGE FEATURE LAYOUT
  return (
    <section className={`py-12 px-4 sm:px-6 lg:px-8 ${
      isDark
        ? 'bg-red-950 text-white border-y border-amber-500/30'
        : isCream
          ? 'bg-amber-50/60 border-y border-amber-200'
          : ''
    }`}>
      <div className="max-w-6xl mx-auto">
        <div className={`grid grid-cols-1 ${section.imageUrl ? 'md:grid-cols-12' : ''} gap-8 items-center`}>
          <div className={`${section.imageUrl ? 'md:col-span-7' : ''} space-y-4`}>
            {badge && (
              <span className={`text-xs font-extrabold uppercase tracking-widest block ${isDark ? 'text-amber-300' : 'text-red-900'}`}>
                {badge}
              </span>
            )}
            {title && (
              <h2 className={`text-2xl sm:text-3xl font-bold font-cinzel ${isDark ? 'text-white' : 'text-stone-900'}`}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={`text-sm font-semibold ${isDark ? 'text-amber-200' : 'text-amber-800'}`}>
                {subtitle}
              </p>
            )}
            {content && (
              <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line p-4 rounded-2xl border-l-4 ${
                isDark
                  ? 'bg-red-900/50 border-amber-400 text-stone-200'
                  : 'bg-white/90 border-red-700 text-stone-700 shadow-sm'
              }`}>
                {content}
              </p>
            )}
            <div className="pt-1">
              <SectionActionButton text={buttonText} link={section.buttonLink} darkBg={isDark} />
            </div>
          </div>

          {section.imageUrl && (
            <div className="md:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-xl border-2 border-amber-400/60 bg-white">
                <img src={section.imageUrl} alt={title || 'Feature image'} className="w-full h-64 sm:h-72 object-cover" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Renders all enabled custom sections assigned to a specific inner page.
 */
export function PageCustomSections({ page }) {
  const { siteSections } = useData();
  const customSections = (siteSections || []).filter(
    (s) => s.kind === 'custom' && s.page === page && s.enabled !== false
  );

  if (customSections.length === 0) return null;

  return (
    <div className="space-y-4">
      {customSections.map((section) => (
        <CustomSectionBlock key={section.id} section={section} />
      ))}
    </div>
  );
}

