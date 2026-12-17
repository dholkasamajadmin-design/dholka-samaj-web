import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, X, ExternalLink, Navigation, PhoneCall, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';

export default function FloatingActionHub() {
  const { lang, t } = useLanguage();
  const { events, committeeMembers, websiteSettings } = useData();
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);

  const upcomingEvents = (events || []).filter(e => e.status === 'upcoming' && e.isPublished !== false);
  const featuredEvent = upcomingEvents[0] || (events || [])[0] || {};
  const activeOfficials = (committeeMembers || []).filter(m => m.status === 'active').slice(0, 5);
  const whatsappClean = (websiteSettings?.whatsappNumber || '9825012345').replace(/[^0-9]/g, '');

  const openWhatsApp = () => {
    const text = encodeURIComponent(
      lang === 'gu'
        ? `જય શ્રી કૃષ્ણ! ${websiteSettings?.samajNameGuj || 'ધોળકા અજવાળિયા કછિયા પટેલ મિત્ર મંડળ'} વિષે માહિતી માટે સંપર્ક કરું છું.`
        : `Jay Shree Krishna! I would like to inquire about ${websiteSettings?.samajNameEn || 'Dholka Ajvaliya Kachhiya Patel Mitra Mandal, Ahmedabad'}.`
    );
    window.open(`https://wa.me/91${whatsappClean.slice(-10)}?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Sticky Floating Action Bar for Mobile & Desktop */}
      <aside aria-label="Quick Actions" className="fixed bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
        <div className="flex flex-col gap-2.5 pointer-events-auto items-end">
          {/* Location Button */}
          <button
            onClick={() => setShowLocationModal(true)}
            aria-label="View Venue Location"
            className="group relative flex items-center bg-gradient-to-r from-emerald-800 to-emerald-950 text-amber-300 p-3.5 rounded-full shadow-2xl border-2 border-amber-400 hover:scale-110 active:scale-95 transition-all duration-300 hover:shadow-emerald-900/50 cursor-pointer"
            title={t.floatingLocation}
          >
            <MapPin className="w-5 h-5 text-amber-300 group-hover:animate-bounce" />
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold pl-0 group-hover:pl-2 text-amber-200">
              {t.floatingLocation}
            </span>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
          </button>

          {/* Call Hub Button */}
          <button
            onClick={() => setShowCallModal(true)}
            aria-label="Samaj Call Hub"
            className="group relative flex items-center bg-gradient-to-r from-amber-600 to-amber-700 text-white p-3.5 rounded-full shadow-2xl border-2 border-amber-300 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
            title={t.floatingCall}
          >
            <Phone className="w-5 h-5 text-white" />
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold pl-0 group-hover:pl-2 text-white">
              {t.floatingCall}
            </span>
          </button>

          {/* WhatsApp Helpline Button */}
          <button
            onClick={openWhatsApp}
            aria-label="WhatsApp Helpline"
            className="group relative flex items-center bg-[#25D366] hover:bg-[#20ba59] text-white p-3.5 rounded-full shadow-2xl border-2 border-white/80 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
            title={t.floatingWhatsApp}
          >
            <MessageCircle className="w-5 h-5 fill-white text-white" />
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold pl-0 group-hover:pl-2 text-white">
              WhatsApp
            </span>
          </button>
        </div>
      </aside>

      {/* Location Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-amber-400">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-amber-200 p-4 sm:p-5 flex items-center justify-between border-b border-amber-500/30">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-800 rounded-lg text-amber-300 border border-amber-400/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-amber-300">
                    {lang === 'gu'
                      ? (featuredEvent.titleGuj || 'સમાજ મુખ્ય સ્થળ')
                      : (featuredEvent.title || 'Samaj Official Venue')}
                  </h2>
                  <p className="text-xs text-amber-100/80 font-gujarati">
                    {featuredEvent.dateString ? `${featuredEvent.dateString} • ${featuredEvent.timeString || ''}` : 'Ahmedabad, Gujarat'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowLocationModal(false)}
                className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-emerald-800/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4">
              <div className="bg-emerald-50/80 p-4 rounded-xl border border-emerald-200 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Official Venue Address / સ્થળ સરનામું:
                </span>
                <p className="text-sm font-semibold text-stone-900 leading-relaxed font-gujarati">
                  {featuredEvent.venueGuj || websiteSettings?.contactAddressGu || 'વાસણા, અમદાવાદ'}
                </p>
                <p className="text-xs text-stone-600">
                  {featuredEvent.venue || websiteSettings?.contactAddressEn || 'Vasna, Ahmedabad'}
                </p>
              </div>

              {/* Map Preview Simulation */}
              <div className="relative rounded-xl overflow-hidden border border-stone-200 bg-stone-100 h-44 flex flex-col items-center justify-center p-4 text-center">
                <div className="absolute inset-0 bg-[radial-gradient(#064e3b_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="p-3 bg-red-600 text-white rounded-full shadow-lg mb-2 animate-bounce">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <strong className="text-sm text-stone-900">
                    {(featuredEvent.venue || websiteSettings?.contactAddressEn || 'Vasna, Ahmedabad').split(',')[0]}
                  </strong>
                  <span className="text-xs text-stone-500">
                    {websiteSettings?.samajCityEn || 'Ahmedabad, Gujarat'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <a
                  href={websiteSettings?.locationMapUrl || "https://maps.google.com/?q=Vasna+Municipality+Party+Plot+Ahmedabad"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 px-4 bg-emerald-800 hover:bg-emerald-900 text-amber-200 font-bold text-xs sm:text-sm rounded-xl text-center shadow flex items-center justify-center gap-2 border border-amber-400/40"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{lang === 'gu' ? 'ગુગલ મેપ્સમાં દિશા જુઓ' : 'Get Directions in Google Maps'}</span>
                </a>
                <button
                  onClick={() => setShowLocationModal(false)}
                  className="py-3 px-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs sm:text-sm rounded-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call Hub Modal */}
      {showCallModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border-2 border-amber-400">
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 text-amber-100 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-amber-900 rounded-lg text-amber-300">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    {lang === 'gu' ? 'સમાજ સંપર્ક હેલ્પલાઇન' : 'Samaj Call Hub & Directory'}
                  </h2>
                  <p className="text-xs text-amber-200">Dholka Patel Samaj Officials</p>
                </div>
              </div>
              <button
                onClick={() => setShowCallModal(false)}
                className="text-amber-200 hover:text-white p-1 rounded-lg hover:bg-amber-900/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Officials List */}
            <div className="p-5 space-y-3 max-h-[60vh] overflow-y-auto">
              {activeOfficials.map((official) => (
                <div
                  key={official.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-stone-50 border border-stone-200 hover:border-amber-400 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={official.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"}
                      alt={official.name}
                      className="w-10 h-10 rounded-full object-cover border border-amber-400"
                    />
                    <div>
                      <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wide block">
                        {lang === 'gu' && official.roleGuj ? official.roleGuj : official.role}
                      </span>
                      <strong className="text-sm text-stone-900 block">
                        {lang === 'gu' && official.nameGuj ? official.nameGuj : official.name}
                      </strong>
                      <span className="text-xs text-stone-500 font-gujarati">
                        {lang === 'gu' ? `ગામ: ${official.nativePlaceGuj || official.nativePlace}` : `Native: ${official.nativePlace}`}
                      </span>
                    </div>
                  </div>
                  <a
                    href={`tel:${official.phone.replace(/[^0-9+]/g, '')}`}
                    className="p-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full shadow hover:scale-105 active:scale-95 transition-all"
                    title={`Call ${official.name}`}
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              ))}

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-center justify-between">
                <div>
                  <strong>Central Office Helpline (Ahmedabad):</strong>
                  <div className="font-mono text-sm text-emerald-900 font-bold">
                    {websiteSettings?.officeHelpline || websiteSettings?.contactPhone || '+91 79 2658 0000'}
                  </div>
                </div>
                <a
                  href={`tel:${(websiteSettings?.officeHelpline || websiteSettings?.contactPhone || '+917926580000').replace(/[^0-9+]/g, '')}`}
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg"
                >
                  Call Office
                </a>
              </div>
            </div>

            <div className="p-4 bg-stone-50 border-t border-stone-200 text-right">
              <button
                onClick={() => setShowCallModal(false)}
                className="py-2 px-5 bg-stone-200 hover:bg-stone-300 text-stone-800 font-semibold text-xs rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
