import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, CheckCircle2, Ticket, Users, MapPin, Phone, UserCheck, Calendar, Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { megaEvent, nativeVillages } from '../data/mockData';

export default function EventRegistrationModal({ isOpen, onClose, event = null }) {
  const { lang, t } = useLanguage();
  const { registerForSnehMilan, feeConfig } = useData();
  const activeEvent = event || megaEvent;
  const regPrice = Number(activeEvent.regularPassPrice ?? feeConfig?.regularPassPrice ?? 0);
  const guestPrice = Number(activeEvent.guestPassPrice ?? feeConfig?.guestPassPrice ?? 0);

  const [formData, setFormData] = useState({
    headName: '',
    nativePlace: 'Dholka',
    phone: '',
    address: '',
    regularPasses: 2,
    guestPasses: 0,
    adultsCount: 2,
    childrenCount: 0,
    seniorAssistance: false,
    remarks: ''
  });

  const [passData, setPassData] = useState(null);
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    const cleanName = (formData.headName || '').trim();
    const cleanPhone = (formData.phone || '').replace(/[^0-9]/g, '').slice(-10);
    if (cleanName.length < 2) {
      setFormError(lang === 'gu' ? 'કૃપા કરીને પૂરું નામ દાખલ કરો (ઓછામાં ઓછા ૨ અક્ષર).' : 'Please enter a valid full name (at least 2 characters).');
      return;
    }
    if (!/^\d{10}$/.test(cleanPhone)) {
      setFormError(lang === 'gu' ? 'કૃપા કરીને માન્ય ૧૦-અંકનો મોબાઈલ નંબર દાખલ કરો.' : 'Please enter a valid 10-digit mobile number.');
      return;
    }
    if (Number(formData.adultsCount) < 1 || Number(formData.adultsCount) > 20) {
      setFormError('Adults count must be between 1 and 20.');
      return;
    }

    const reg = registerForSnehMilan({
      ...formData,
      eventName: activeEvent.title,
      eventDate: activeEvent.dateString
    });

    setPassData(reg);

    // Fire celebratory confetti!
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#064e3b', '#d4af37', '#f59e0b', '#10b981']
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleResetAndClose = () => {
    setPassData(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-amber-400 my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-amber-200 p-5 flex items-center justify-between border-b border-amber-500/30">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-800 rounded-xl text-amber-300 border border-amber-400/30">
              <Ticket className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                {lang === 'gu' ? 'ઇવેન્ટ નોંધણી' : 'Event Registration Pass'}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-amber-200">
                {lang === 'gu' ? (activeEvent.titleGuj || activeEvent.title) : activeEvent.title}
              </h2>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-emerald-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {!passData ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {formError && (
              <div className="p-3 bg-red-50 border border-red-300 text-red-800 rounded-xl text-xs font-semibold">
                {formError}
              </div>
            )}
            <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <Calendar className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" />
              <div>
                <strong>{activeEvent.dateString} ({activeEvent.dayString}) • {activeEvent.timeString}</strong>
                <p className="text-stone-600 font-gujarati text-[11px] mt-0.5">
                  સ્થળ: {activeEvent.venueGuj || activeEvent.venue}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                Head of Family Full Name / કુટુંબના વડાનું નામ *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Kalpeshbhai J. Patel"
                value={formData.headName}
                onChange={(e) => setFormData({ ...formData, headName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-700 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                  Native Place / મૂળ વતન *
                </label>
                <select
                  value={formData.nativePlace}
                  onChange={(e) => setFormData({ ...formData, nativePlace: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-700 text-sm bg-white"
                >
                  {nativeVillages.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                  Mobile Number / મોબાઈલ નંબર *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98250 12345"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-700 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                Current Ahmedabad Area / સોસાયટી - વિસ્તાર
              </label>
              <input
                type="text"
                placeholder="e.g. Vasna, Paldi, Prahladnagar, Satellite"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-700 text-sm"
              />
            </div>

            {/* Regular & Guest Pass Selection */}
            <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {lang === 'gu' ? `રેગ્યુલર પાસ (₹${regPrice}/પાસ)` : `Regular Passes (₹${regPrice}/pass)`}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={formData.regularPasses}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10) || 1;
                      setFormData({ ...formData, regularPasses: val, adultsCount: val });
                    }}
                    className="w-full px-3 py-1.5 rounded-lg border border-stone-300 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {lang === 'gu' ? `ગેસ્ટ પાસ (₹${guestPrice}/પાસ)` : `Guest Passes (₹${guestPrice}/pass)`}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={formData.guestPasses}
                    onChange={(e) => setFormData({ ...formData, guestPasses: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3 py-1.5 rounded-lg border border-stone-300 text-sm font-semibold"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-stone-200 font-bold text-emerald-900">
                <span>{lang === 'gu' ? 'કુલ પાસ રકમ:' : 'Total Pass Amount:'}</span>
                <span className="font-mono text-sm">
                  ₹{((formData.regularPasses * regPrice) + (formData.guestPasses * guestPrice)).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-800 to-emerald-950 text-amber-300 font-extrabold text-sm rounded-xl shadow-lg hover:shadow-emerald-900/40 border border-amber-400 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2 mt-4"
            >
              <Ticket className="w-4 h-4 text-amber-300" />
              <span>{lang === 'gu' ? 'કન્ફર્મ કરો અને ડિજિટલ પાસ મેળવો' : 'Confirm Registration & Get Digital Pass'}</span>
            </button>
          </form>
        ) : (
          /* Digital Entry Pass View */
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-600">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">
                Registration Successful!
              </span>
              <h3 className="text-xl font-extrabold text-stone-900 mt-1">
                {lang === 'gu' ? 'આપનું રજીસ્ટ્રેશન કન્ફર્મ થયું છે!' : 'Your Entry Pass is Ready!'}
              </h3>
              <p className="text-xs text-stone-600 font-gujarati mt-1">
                ૧૫મા સ્નેહ મિલન સમારંભમાં આપનું સહપરિવાર સ્વાગત છે.
              </p>
            </div>

            {/* Pass Card with Gold borders */}
            <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 text-amber-100 p-5 rounded-2xl border-2 border-amber-400 shadow-xl text-left relative overflow-hidden">
              <div className="flex justify-between items-start border-b border-amber-500/40 pb-3">
                <div>
                  <span className="text-[10px] text-amber-400 font-mono">DIGITAL ENTRY PASS</span>
                  <div className="text-base font-bold text-amber-200">{passData.headName}</div>
                  <div className="text-xs text-amber-100/80">Native: {passData.nativePlace}</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-stone-300 block">PASS CODE</span>
                  <span className="text-base font-mono font-bold text-amber-300 bg-emerald-900 px-2 py-0.5 rounded border border-amber-400/50">
                    {passData.passCode || passData.passId || passData.id}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs py-3 border-b border-amber-500/30">
                <div>
                  <span className="text-stone-300 text-[10px] block">TOTAL ATTENDING</span>
                  <strong className="text-amber-200">
                    {(passData.adultsCount || 0) + (passData.childrenCount || 0)} Members
                  </strong>
                </div>
                <div>
                  <span className="text-stone-300 text-[10px] block">DATE & TIME</span>
                  <strong className="text-amber-200">27/12/2026 • 4:00 PM</strong>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-stone-300 flex items-center justify-between">
                <span>Venue: Vasna Municipality Party Plot</span>
                <span className="text-amber-300 font-bold">Mahaprasad Included ✓</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 px-4 bg-emerald-800 hover:bg-emerald-900 text-amber-200 font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 border border-amber-400/40 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'gu' ? 'પ્રિન્ટ / પાસ સાચવો' : 'Print / Save Pass'}</span>
              </button>
              <a
                href={`mailto:?subject=${encodeURIComponent(`Event Entry Pass: ${activeEvent.title}`)}&body=${encodeURIComponent(`Pass Code: ${passData.passCode || passData.passId}\nName: ${passData.headName}\nRegular Passes: ${passData.regularPasses ?? 1}\nGuest Passes: ${passData.guestPasses ?? 0}\nDate: ${activeEvent.dateString} ${activeEvent.timeString}\nVenue: ${activeEvent.venue}`)}`}
                className="py-3 px-4 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{lang === 'gu' ? 'ઈમેલ પાસ' : 'Email Pass'}</span>
              </a>
              <button
                onClick={handleResetAndClose}
                className="py-3 px-5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs sm:text-sm rounded-xl cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
