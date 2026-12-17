import React, { useState } from 'react';
import {
  IndianRupee,
  Ticket,
  Award,
  CheckCircle,
  Clock,
  Plus,
  Trash2,
  Save,
  Sparkles,
  Download
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { nativeVillages } from '../data/mockData';

export default function FeesPassesReportsPanel() {
  const { lang } = useLanguage();
  const isGu = lang === 'gu';
  const {
    feeConfig,
    updateFeeConfig,
    shabhayFees,
    addShabhayFee,
    removeShabhayFee,
    eventRegistrations,
    registerForSnehMilan,
    donations,
    addDonation,
    removeDonation,
    events,
    showToast
  } = useData();
  const { currentUser } = useAuth();

  const [pricingForm, setPricingForm] = useState({
    shabhayFeeAmount: feeConfig?.shabhayFeeAmount ?? 500,
    shabhayFeeYear: feeConfig?.shabhayFeeYear ?? '2026',
    regularPassPrice: feeConfig?.regularPassPrice ?? 100,
    guestPassPrice: feeConfig?.guestPassPrice ?? 200
  });

  const [feeForm, setFeeForm] = useState({
    memberName: '',
    nativePlace: 'Dholka',
    phone: '',
    amount: feeConfig?.shabhayFeeAmount ?? 500,
    paidDate: new Date().toISOString().split('T')[0],
    onTime: true,
    remarks: ''
  });

  const [passForm, setPassForm] = useState({
    headName: '',
    phone: '',
    email: '',
    eventName: events?.[0]?.title || '15th Sneh Milan Samarambh 2026',
    regularPasses: 1,
    guestPasses: 0,
    regularPassFrom: '',
    regularPassTo: '',
    guestPassFrom: '',
    guestPassTo: ''
  });
  const [passError, setPassError] = useState('');
  const [danForm, setDanForm] = useState({
    donorName: '',
    nativePlace: 'Dholka',
    donationType: 'Kayami Data',
    eventName: '',
    itemOrPurpose: 'Jamnavar',
    amount: 11000
  });

  // One-click CSV Report Downloader
  const downloadCsv = (filename, headers, rows) => {
    const csv = [headers.join(','), ...rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };
  const totalFeeCollected = (shabhayFees || []).reduce((s, f) => s + Number(f.amount || 0), 0);
  const onTimeCount = (shabhayFees || []).filter((f) => f.onTime !== false).length;
  const lateCount = (shabhayFees || []).filter((f) => f.onTime === false).length;

  // Event Pass Report Totals
  const totalRegularPasses = (eventRegistrations || []).reduce((s, r) => s + Number(r.regularPasses || 0), 0);
  const totalGuestPasses = (eventRegistrations || []).reduce((s, r) => s + Number(r.guestPasses || 0), 0);
  const totalPassRevenue = (eventRegistrations || []).reduce((s, r) => s + Number(r.totalPassAmount || 0), 0);

  return (
    <div className="space-y-6 text-stone-100">
      {/* 1. CONFIGURE SHABHAY FEE & PASS PRICING */}
      <div className="bg-stone-800/90 border border-amber-500/40 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700 pb-3">
          <div className="flex items-center gap-2">
            <IndianRupee className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-black text-white font-cinzel">
              {isGu ? 'સભ્ય ફી અને ઇવેન્ટ પાસના દર (એડમિન / સમિતિ)' : 'Shabhay Fee & Event Pass Pricing (Admin / Committee)'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => updateFeeConfig(currentUser, pricingForm)}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isGu ? 'દર સાચવો' : 'Save Pricing'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block text-stone-300 mb-1 font-bold">{isGu ? 'વાર્ષિક સભ્ય ફી (₹)' : 'Annual Shabhay Fee (₹)'}</label>
            <input
              type="number"
              min="0"
              value={pricingForm.shabhayFeeAmount}
              onChange={(e) => setPricingForm({ ...pricingForm, shabhayFeeAmount: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-amber-300 font-mono font-bold"
            />
          </div>
          <div>
            <label className="block text-stone-300 mb-1 font-bold">{isGu ? 'ફી વર્ષ' : 'Fee Year'}</label>
            <input
              type="text"
              value={pricingForm.shabhayFeeYear}
              onChange={(e) => setPricingForm({ ...pricingForm, shabhayFeeYear: e.target.value })}
              className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-white font-mono"
            />
          </div>
          <div>
            <label className="block text-stone-300 mb-1 font-bold">{isGu ? 'રેગ્યુલર પાસ દર (₹)' : 'Regular Pass Price (₹)'}</label>
            <input
              type="number"
              min="0"
              value={pricingForm.regularPassPrice}
              onChange={(e) => setPricingForm({ ...pricingForm, regularPassPrice: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-amber-300 font-mono font-bold"
            />
          </div>
          <div>
            <label className="block text-stone-300 mb-1 font-bold">{isGu ? 'ગેસ્ટ પાસ દર (₹)' : 'Guest Pass Price (₹)'}</label>
            <input
              type="number"
              min="0"
              value={pricingForm.guestPassPrice}
              onChange={(e) => setPricingForm({ ...pricingForm, guestPassPrice: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-amber-300 font-mono font-bold"
            />
          </div>
        </div>
      </div>

      {/* 2. SHABHAY FEE ON-TIME REPORT & RECORDING */}
      <div className="bg-stone-800/90 border border-stone-700 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700 pb-3">
          <div>
            <h3 className="text-base font-black text-white font-cinzel">
              {isGu ? 'સભ્ય ફી વસૂલાત અને સમયસર રિપોર્ટ' : 'Shabhay Fee Collection & On-Time Report'}
            </h3>
            <p className="text-xs text-stone-400">
              {isGu ? 'કુલ વસૂલાત:' : 'Total Collected:'} <strong className="text-emerald-400 font-mono">₹{totalFeeCollected.toLocaleString('en-IN')}</strong> • {isGu ? 'સમયસર:' : 'On Time:'} <strong className="text-amber-300">{onTimeCount}</strong> • {isGu ? 'મોડું:' : 'Late:'} <strong className="text-red-400">{lateCount}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => downloadCsv(
              'Shabhay_Fee_Report',
              ['ID', 'Member Name', 'Village', 'Year', 'Amount', 'Paid Date', 'Status'],
              (shabhayFees || []).map(f => [f.id, f.memberName, f.nativePlace, f.year, f.amount, f.paidDate, f.status])
            )}
            className="px-3 py-1.5 bg-emerald-900 hover:bg-emerald-800 text-emerald-200 font-bold text-xs rounded-xl border border-emerald-500/40 flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isGu ? 'ફી રિપોર્ટ ડાઉનલોડ' : 'Download Fee Report'}</span>
          </button>
        </div>

        {/* Record Shabhay Fee Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!feeForm.memberName.trim()) return;
            addShabhayFee(currentUser, feeForm);
            setFeeForm({ ...feeForm, memberName: '', phone: '', remarks: '' });
          }}
          className="grid grid-cols-1 sm:grid-cols-6 gap-2.5 bg-stone-900/80 p-3 rounded-xl border border-stone-700 text-xs"
        >
          <input
            type="text"
            required
            placeholder="Member / Family Name *"
            value={feeForm.memberName}
            onChange={(e) => setFeeForm({ ...feeForm, memberName: e.target.value })}
            className="sm:col-span-2 px-3 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white"
          />
          <select
            value={feeForm.nativePlace}
            onChange={(e) => setFeeForm({ ...feeForm, nativePlace: e.target.value })}
            className="px-2 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white"
          >
            {nativeVillages.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
          <input
            type="number"
            min="0"
            value={feeForm.amount}
            onChange={(e) => setFeeForm({ ...feeForm, amount: Number(e.target.value) })}
            className="px-3 py-2 bg-stone-800 border border-stone-700 rounded-lg text-amber-300 font-mono"
          />
          <select
            value={feeForm.onTime ? 'true' : 'false'}
            onChange={(e) => setFeeForm({ ...feeForm, onTime: e.target.value === 'true' })}
            className="px-2 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white"
          >
            <option value="true">Paid On Time ✓</option>
            <option value="false">Late Payment</option>
          </select>
          <button
            type="submit"
            className="px-3 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg cursor-pointer flex items-center justify-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Record Fee</span>
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-stone-300">
            <thead className="bg-stone-900 text-amber-300 uppercase font-mono text-[10px]">
              <tr>
                <th className="py-2.5 px-3">Member Name</th>
                <th className="py-2.5 px-3">Village</th>
                <th className="py-2.5 px-3">Year</th>
                <th className="py-2.5 px-3">Amount</th>
                <th className="py-2.5 px-3">Paid Date</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-700/60">
              {(shabhayFees || []).map((f) => (
                <tr key={f.id} className="hover:bg-stone-700/30">
                  <td className="py-2.5 px-3 font-bold text-white">{f.memberName}</td>
                  <td className="py-2.5 px-3">{f.nativePlace}</td>
                  <td className="py-2.5 px-3 font-mono">{f.year}</td>
                  <td className="py-2.5 px-3 font-mono font-bold text-emerald-400">₹{Number(f.amount).toLocaleString('en-IN')}</td>
                  <td className="py-2.5 px-3 font-mono">{f.paidDate}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                      f.onTime !== false ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-red-950 text-red-300 border border-red-500/40'
                    }`}>
                      {f.onTime !== false ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      <span>{f.status || (f.onTime !== false ? 'Paid On Time' : 'Late')}</span>
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => removeShabhayFee(currentUser, f.id)}
                      className="p-1 text-red-400 hover:text-red-200 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. EVENT PASSES REPORT (REGULAR & GUEST + OFFLINE PASS RANGE) */}
      <div className="bg-stone-800/90 border border-stone-700 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-700 pb-3">
          <div className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-black text-white font-cinzel">
              {isGu ? 'ઓફલાઇન અને ડિજિટલ ઇવેન્ટ પાસ રજિસ્ટ્રી' : 'Offline & Digital Event Pass Registry (One Pass Per Person)'}
            </h3>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="text-xs text-stone-300 font-mono">
              {isGu ? 'રેગ્યુલર:' : 'Regular:'} <strong className="text-amber-300">{totalRegularPasses}</strong> • {isGu ? 'ગેસ્ટ:' : 'Guest:'} <strong className="text-amber-300">{totalGuestPasses}</strong> • {isGu ? 'આવક:' : 'Revenue:'} <strong className="text-emerald-400">₹{totalPassRevenue.toLocaleString('en-IN')}</strong>
            </div>
            <button
              type="button"
              onClick={() => downloadCsv(
                'Event_Pass_Report',
                ['Pass Numbers', 'Pass ID', 'Name', 'Mobile', 'Event', 'Regular Passes', 'Guest Passes', 'Total Fee'],
                (eventRegistrations || []).map(r => [r.passCode || r.passId, r.passId, r.headName, r.phone, r.eventName, r.regularPasses ?? 1, r.guestPasses ?? 0, r.totalPassAmount ?? 0])
              )}
              className="px-3 py-1.5 bg-emerald-900 hover:bg-emerald-800 text-emerald-200 font-bold text-xs rounded-xl border border-emerald-500/40 flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isGu ? 'પાસ રિપોર્ટ ડાઉનલોડ' : 'Download Pass Report'}</span>
            </button>
          </div>
        </div>

        {/* Committee / Admin Offline Pass Entry Form */}
        {passError && (
          <div className="p-2.5 bg-red-950 border border-red-500/50 text-red-200 rounded-xl text-xs">
            {passError}
          </div>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPassError('');
            try {
              registerForSnehMilan({
                ...passForm,
                issuedBy: currentUser?.email || currentUser?.name || 'Committee'
              });
              setPassForm({
                ...passForm,
                headName: '',
                phone: '',
                email: '',
                regularPassFrom: '',
                regularPassTo: '',
                guestPassFrom: '',
                guestPassTo: ''
              });
            } catch (err) {
              setPassError(err.message);
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-8 gap-2 bg-stone-900/80 p-3 rounded-xl border border-stone-700 text-xs"
        >
          <input
            type="text"
            required
            placeholder="Member Name *"
            value={passForm.headName}
            onChange={(e) => setPassForm({ ...passForm, headName: e.target.value })}
            className="sm:col-span-2 px-2.5 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white"
          />
          <input
            type="text"
            required
            maxLength={10}
            placeholder="Mobile (10-digit) *"
            value={passForm.phone}
            onChange={(e) => setPassForm({ ...passForm, phone: e.target.value.replace(/[^0-9]/g, '') })}
            className="px-2.5 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white font-mono"
          />
          <select
            value={passForm.eventName}
            onChange={(e) => setPassForm({ ...passForm, eventName: e.target.value })}
            className="px-2 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white"
          >
            {(events || []).map((ev) => <option key={ev.id} value={ev.title}>{ev.title}</option>)}
          </select>
          <input
            type="number"
            min="0"
            placeholder="Reg #"
            title="Regular Passes"
            value={passForm.regularPasses}
            onChange={(e) => setPassForm({ ...passForm, regularPasses: parseInt(e.target.value, 10) || 0 })}
            className="px-2 py-2 bg-stone-800 border border-stone-700 rounded-lg text-amber-300 font-mono"
          />
          <input
            type="number"
            min="0"
            placeholder="Guest #"
            title="Guest Passes"
            value={passForm.guestPasses}
            onChange={(e) => setPassForm({ ...passForm, guestPasses: parseInt(e.target.value, 10) || 0 })}
            className="px-2 py-2 bg-stone-800 border border-stone-700 rounded-lg text-amber-300 font-mono"
          />
          <div className="flex items-center gap-1" title="Regular Pass Number Range">
            <input
              type="number"
              min="1"
              placeholder="Reg From"
              value={passForm.regularPassFrom}
              onChange={(e) => setPassForm({ ...passForm, regularPassFrom: e.target.value })}
              className="w-1/2 px-1.5 py-2 bg-stone-800 border border-amber-500/40 rounded-lg text-amber-200 font-mono"
            />
            <input
              type="number"
              min="1"
              placeholder="Reg To"
              value={passForm.regularPassTo}
              onChange={(e) => setPassForm({ ...passForm, regularPassTo: e.target.value })}
              className="w-1/2 px-1.5 py-2 bg-stone-800 border border-amber-500/40 rounded-lg text-amber-200 font-mono"
            />
          </div>
          <div className="flex items-center gap-1" title="Guest Pass Number Range">
            <input
              type="number"
              min="1"
              placeholder="Gst From"
              value={passForm.guestPassFrom}
              onChange={(e) => setPassForm({ ...passForm, guestPassFrom: e.target.value })}
              className="w-1/2 px-1.5 py-2 bg-stone-800 border border-emerald-500/40 rounded-lg text-emerald-200 font-mono"
            />
            <input
              type="number"
              min="1"
              placeholder="Gst To"
              value={passForm.guestPassTo}
              onChange={(e) => setPassForm({ ...passForm, guestPassTo: e.target.value })}
              className="w-1/2 px-1.5 py-2 bg-stone-800 border border-emerald-500/40 rounded-lg text-emerald-200 font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-3 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg cursor-pointer flex items-center justify-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Issue Pass</span>
          </button>
        </form>

        {(eventRegistrations || []).length === 0 ? (
          <p className="text-xs text-stone-400 italic py-4 text-center">No event passes registered yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-stone-300">
              <thead className="bg-stone-900 text-amber-300 uppercase font-mono text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Regular Pass #</th>
                  <th className="py-2.5 px-3">Guest Pass #</th>
                  <th className="py-2.5 px-3">Name &amp; Mobile</th>
                  <th className="py-2.5 px-3">Event</th>
                  <th className="py-2.5 px-3">Counts</th>
                  <th className="py-2.5 px-3 text-right">Total Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-700/60">
                {eventRegistrations.map((r) => (
                  <tr key={r.id} className="hover:bg-stone-700/30">
                    <td className="py-2.5 px-3 font-mono font-bold text-amber-300">
                      {r.regularPassRange || r.passCode || r.passId}
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold text-emerald-300">
                      {r.guestPassRange || '-'}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="font-bold text-white block">{r.headName}</span>
                      {r.phone && <span className="text-[10px] font-mono text-stone-400">+91 {r.phone}</span>}
                    </td>
                    <td className="py-2.5 px-3">{r.eventName}</td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      Reg: {r.regularPasses ?? r.adultsCount ?? 1} • Gst: {r.guestPasses ?? 0}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-400">₹{Number(r.totalPassAmount || 0).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 4. KAYAMI DATA & EVENT SPONSORSHIPS (E.G. JAMNAVAR ₹11,000) */}
      <div className="bg-stone-800/90 border border-stone-700 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-700 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-black text-white font-cinzel">
              {isGu ? 'કાયમી દાતા અને ઇવેન્ટ દાન (જાહેરમાં દેખાશે)' : 'Kayami Data & Event Sponsorships (Publicly Visible)'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => downloadCsv(
              'Kayami_Data_Dan_Report',
              ['Receipt No', 'Donor Name', 'Type', 'Event', 'Purpose', 'Amount', 'Date'],
              (donations || []).map(d => [d.receiptNo, d.donorName, d.fundCategory, d.eventName || '', d.itemOrPurpose || '', d.amount, d.date])
            )}
            className="px-3 py-1.5 bg-emerald-900 hover:bg-emerald-800 text-emerald-200 font-bold text-xs rounded-xl border border-emerald-500/40 flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isGu ? 'દાન રિપોર્ટ ડાઉનલોડ' : 'Download Dan Report'}</span>
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!danForm.donorName.trim()) return;
            addDonation({
              donorName: danForm.donorName,
              nativePlace: danForm.nativePlace,
              fundCategory: danForm.donationType,
              eventName: danForm.eventName,
              itemOrPurpose: danForm.itemOrPurpose,
              amount: Number(danForm.amount)
            });
            setDanForm({ ...danForm, donorName: '', itemOrPurpose: '' });
          }}
          className="grid grid-cols-1 sm:grid-cols-6 gap-2.5 bg-stone-900/80 p-3 rounded-xl border border-stone-700 text-xs"
        >
          <input
            type="text"
            required
            placeholder="Donor Name *"
            value={danForm.donorName}
            onChange={(e) => setDanForm({ ...danForm, donorName: e.target.value })}
            className="px-3 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white"
          />
          <select
            value={danForm.donationType}
            onChange={(e) => setDanForm({ ...danForm, donationType: e.target.value })}
            className="px-2 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white"
          >
            <option value="Kayami Data">Kayami Data (Permanent)</option>
            <option value="Event Sponsorship">Event Sponsorship / Dan</option>
          </select>
          <select
            value={danForm.eventName}
            onChange={(e) => setDanForm({ ...danForm, eventName: e.target.value })}
            className="px-2 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white"
          >
            <option value="">General / No Event</option>
            {(events || []).map((ev) => <option key={ev.id} value={ev.title}>{ev.title}</option>)}
          </select>
          <input
            type="text"
            placeholder="Purpose (e.g. Jamnavar)"
            value={danForm.itemOrPurpose}
            onChange={(e) => setDanForm({ ...danForm, itemOrPurpose: e.target.value })}
            className="px-3 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white"
          />
          <input
            type="number"
            min="1"
            required
            placeholder="Amount (₹)"
            value={danForm.amount}
            onChange={(e) => setDanForm({ ...danForm, amount: Number(e.target.value) })}
            className="px-3 py-2 bg-stone-800 border border-stone-700 rounded-lg text-amber-300 font-mono"
          />
          <button
            type="submit"
            className="px-3 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg cursor-pointer flex items-center justify-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Dan</span>
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-stone-300">
            <thead className="bg-stone-900 text-amber-300 uppercase font-mono text-[10px]">
              <tr>
                <th className="py-2.5 px-3">Donor Name</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Event / Purpose</th>
                <th className="py-2.5 px-3 text-right">Amount</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-700/60">
              {(donations || []).slice(0, 15).map((d) => (
                <tr key={d.id} className="hover:bg-stone-700/30">
                  <td className="py-2.5 px-3 font-bold text-white">{d.donorName}</td>
                  <td className="py-2.5 px-3">{d.fundCategory}</td>
                  <td className="py-2.5 px-3">{[d.eventName, d.itemOrPurpose].filter(Boolean).join(' • ') || '-'}</td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-400">₹{Number(d.amount).toLocaleString('en-IN')}</td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => removeDonation(currentUser, d.id)}
                      className="p-1 text-red-400 hover:text-red-200 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
