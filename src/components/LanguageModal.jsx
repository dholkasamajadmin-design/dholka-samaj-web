import React from 'react';
import { X, Check, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageModal() {
  const { lang, setLanguage, showLanguageModal, setShowLanguageModal, t } = useLanguage();

  if (!showLanguageModal) return null;

  const handleSelect = (selected) => {
    setLanguage(selected);
    setShowLanguageModal(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border-2 border-amber-400">
        {/* Header with Logo */}
        <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 text-amber-200 p-5 flex items-center justify-between border-b border-amber-500/40 text-center">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Shree Kashi Vishwanath Mahadev"
              className="w-10 h-10 rounded-full border border-amber-400 shadow object-cover"
            />
            <div className="text-left">
              <span className="text-[10px] text-amber-300 font-bold uppercase tracking-wider block font-gujarati">
                ॥ શ્રી કાશીવિશ્વનાથ મહાદેવ ॥
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-white">
                {t.langModalTitle}
              </h3>
            </div>
          </div>
          <button
            onClick={() => setShowLanguageModal(false)}
            className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-red-900/60 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          <p className="text-xs text-stone-600 text-center">
            {t.langModalSubtitle}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {/* English Option (Default) */}
            <button
              onClick={() => handleSelect('en')}
              className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between relative group ${
                lang === 'en'
                  ? 'border-red-700 bg-red-50 text-red-950 ring-2 ring-amber-400 shadow-md'
                  : 'border-stone-200 hover:border-amber-400 hover:bg-stone-50'
              }`}
            >
              {lang === 'en' && (
                <div className="absolute top-2 right-2 p-1 bg-red-700 text-white rounded-full">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}
              <div>
                <span className="text-2xl mb-1 block">🌐</span>
                <strong className="text-base font-bold block">
                  {t.langEnName}
                </strong>
                <span className="text-xs text-stone-500 mt-1 block">
                  {t.langEnDesc}
                </span>
              </div>
            </button>

            {/* Gujarati Option */}
            <button
              onClick={() => handleSelect('gu')}
              className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between relative group ${
                lang === 'gu'
                  ? 'border-red-700 bg-red-50 text-red-950 ring-2 ring-amber-400 shadow-md'
                  : 'border-stone-200 hover:border-amber-400 hover:bg-stone-50'
              }`}
            >
              {lang === 'gu' && (
                <div className="absolute top-2 right-2 p-1 bg-red-700 text-white rounded-full">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}
              <div>
                <span className="text-2xl mb-1 block">🚩</span>
                <strong className="text-base font-bold font-gujarati block">
                  {t.langGuName}
                </strong>
                <span className="text-xs text-stone-500 font-gujarati mt-1 block">
                  {t.langGuDesc}
                </span>
              </div>
            </button>
          </div>

          <div className="pt-2 text-center">
            <span className="text-[11px] text-stone-400">
              You can toggle between English and Gujarati anytime using the top-right header selector.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
