import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { Heart, MapPin, Phone, Mail, Shield, Crown, Globe } from 'lucide-react';

export default function Footer() {
  const { lang, setLanguage, t } = useLanguage();
  const { websiteSettings } = useData();

  return (
    <footer className="mt-auto bg-gradient-to-b from-red-950 to-[#1a0505] text-stone-300 border-t-2 border-amber-500/50 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-red-900/60">
          {/* Col 1: Samaj Logo & Intro */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={websiteSettings?.logoUrl || '/logo.png'}
                alt="Shree Kashi Vishwanath Mahadev Logo"
                className="w-14 h-14 rounded-full border-2 border-amber-400 object-cover shadow-md shrink-0 bg-white"
              />
              <div>
                <span className="text-[10px] text-amber-400 uppercase tracking-widest font-bold block font-gujarati">
                  {lang === 'gu'
                    ? (websiteSettings?.headerMottoGu || t.headerMottoGuj)
                    : (websiteSettings?.headerMottoEn || websiteSettings?.headerMottoGu || t.headerMottoGuj)}
                </span>
                <span className="text-[10px] text-stone-400 block font-mono">
                  {lang === 'gu' ? `સ્થાપના: ${websiteSettings?.estdYear || '2012'}` : `ESTD ${websiteSettings?.estdYear || '2012'}`}
                </span>
                <h3 className="text-sm font-bold text-white leading-tight font-cinzel">
                  {lang === 'gu'
                    ? (websiteSettings?.samajNameGuj || t.samajName)
                    : (websiteSettings?.samajNameEn || t.samajName)}
                </h3>
              </div>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed font-sans">
              {lang === 'gu'
                ? (websiteSettings?.footerAboutGu || "અમદાવાદમાં વસતા ધોળકા પંથકના અજવાળિયા કાછીયા પટેલ જ્ઞાતિજનોને એક સૂત્રે બાંધી સામાજિક, શૈક્ષણિક અને આરોગ્ય ક્ષેત્રે સહયોગી બનતી ગૌરવવંતી સંસ્થા.")
                : (websiteSettings?.footerAboutEn || "Dedicated to uniting the Ajvaliya Kachhiya Patel community from Dholka region residing in Ahmedabad through education, healthcare, brotherhood, and cultural prosperity.")}
            </p>
            <div className="inline-flex items-center gap-2 bg-red-900/80 border border-amber-400/40 px-3 py-1 rounded-full text-xs text-amber-200">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>{websiteSettings?.regNumber || t.regNumber}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider border-b border-amber-500/30 pb-1.5">
              {t.footerLinks}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t.navHome}
                </Link>
              </li>
              <li>
                <Link to="/vasti-patrak" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t.navVastiPatrak} (Vasti Patrak)
                </Link>
              </li>
              <li>
                <Link to="/committee" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t.navCommittee} (Leadership)
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t.navEvents}
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t.navNews}
                </Link>
              </li>
              <li>
                <Link to="/donations" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-500">›</span> {t.navDonations} (80G Tax Exempted)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Traditional Native 12 Villages */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider border-b border-amber-500/30 pb-1.5">
              Native Villages (મૂળ વતન)
            </h4>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {(websiteSettings?.nativeVillagesList && websiteSettings.nativeVillagesList.length > 0
                ? websiteSettings.nativeVillagesList.map(v => `${v.en} (${v.gu})`)
                : [
                    "Dholka (ધોળકા)",
                    "Koth (કોઠ)",
                    "Chaloda (ચલોડા)",
                    "Bavla (બાવળા)",
                    "Saroda (સરોડા)",
                    "Gangad (ગાંગડ)",
                    "Rajoda (રાજોડા)",
                    "Pisawada (પીસાવડા)",
                    "Rupgadh (રૂપગઢ)",
                    "Rupal (રૂપાલ)",
                    "Ganeshpura (ગણેશપુરા)",
                    "Vataman (વાટેમાન)"
                  ]
              ).map((v) => (
                <span
                  key={v}
                  className="bg-red-900/60 text-amber-200 px-2 py-0.5 rounded border border-amber-500/20"
                >
                  {v}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-stone-400 pt-1">
              Families from these historical villages settled across Ahmedabad are warmly invited to register.
            </p>
          </div>

          {/* Col 4: Contact & Office */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider border-b border-amber-500/30 pb-1.5">
              {t.footerContact}
            </h4>
            <div className="space-y-2.5 text-xs text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  {lang === 'gu'
                    ? (websiteSettings?.contactAddressGu || websiteSettings?.contactAddressEn || "વાસણા / પાલડી ઝોન, અમદાવાદ, ગુજરાત - ૩૮૦૦૦૭")
                    : (websiteSettings?.contactAddressEn || websiteSettings?.contactAddress || "Vasna / Paldi Zone, Ahmedabad, Gujarat, India - 380007")}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono">{websiteSettings?.contactPhone || "+91 98250 12345 / 98791 23456"}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono">{websiteSettings?.contactEmail || "dholkasamaj.ahmedabad@gmail.com"}</span>
              </div>
            </div>

            {/* Quick Language switch buttons in footer */}
            <div className="pt-2">
              <span className="text-[11px] text-stone-400 block mb-1">Display Language:</span>
              <div className="inline-flex gap-2 text-xs">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2.5 py-1 rounded ${
                    lang === 'en' ? 'bg-amber-400 text-red-950 font-bold' : 'bg-red-900 text-stone-300'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage('gu')}
                  className={`px-2.5 py-1 rounded font-gujarati ${
                    lang === 'gu' ? 'bg-amber-400 text-red-950 font-bold' : 'bg-red-900 text-stone-300'
                  }`}
                >
                  ગુજરાતી
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-stone-400">
          <div>
            © {new Date().getFullYear()} {t.samajName}, Ahmedabad. {t.footerRights}.
          </div>
          <div className="flex items-center gap-4 text-[11px] font-mono">
            <span>{t.footerEstd}</span>
            <span>•</span>
            <span className="text-amber-400 font-bold">॥ ૐ નમઃ શિવાય ॥</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
