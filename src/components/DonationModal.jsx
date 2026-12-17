import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, 
  HeartHandshake, 
  QrCode, 
  Copy, 
  Check, 
  Building2, 
  GraduationCap, 
  Stethoscope, 
  Download, 
  ShieldCheck, 
  Receipt 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { nativeVillages } from '../data/mockData';

export default function DonationModal({ isOpen, onClose, preselectedFund = "Building Fund" }) {
  const { lang } = useLanguage();
  const { addDonation, donationSettings, officialSamajDonationDetails } = useData();
  const activeDonation = { ...officialSamajDonationDetails, ...(donationSettings || {}) };

  const [fundCategory, setFundCategory] = useState(preselectedFund);
  const [amount, setAmount] = useState(5100);
  const [customAmount, setCustomAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const [nativePlace, setNativePlace] = useState('Dholka');
  const [phone, setPhone] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [receiptResult, setReceiptResult] = useState(null);
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const quickAmounts = [1100, 2100, 5100, 11000, 25000, 51000, 111000];

  const upiId = activeDonation.upiId || "samaj.dholka@sbi";
  const effectiveAmount = customAmount ? Number(customAmount) : amount;

  const copyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    const cleanName = (donorName || '').trim();
    const cleanPhone = (phone || '').replace(/[^0-9]/g, '').slice(-10);
    const cleanPan = (panNumber || '').trim().toUpperCase();

    if (cleanName.length < 2) {
      setFormError(lang === 'gu' ? 'કૃપા કરીને દાતાશ્રીનું પૂરું નામ દાખલ કરો.' : 'Please enter donor full name (at least 2 characters).');
      return;
    }
    if (!/^\d{10}$/.test(cleanPhone)) {
      setFormError(lang === 'gu' ? 'કૃપા કરીને માન્ય ૧૦-અંકનો મોબાઈલ નંબર દાખલ કરો.' : 'Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!effectiveAmount || isNaN(effectiveAmount) || effectiveAmount < 1) {
      setFormError(lang === 'gu' ? 'કૃપા કરીને માન્ય દાનની રકમ (₹1 થી વધુ) દાખલ કરો.' : 'Please enter a valid donation amount (₹1 or more).');
      return;
    }
    if (cleanPan && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(cleanPan)) {
      setFormError(lang === 'gu' ? 'માન્ય PAN નંબર દાખલ કરો (દા.ત. ABCDE1234F).' : 'Please enter a valid 10-character PAN number (e.g. ABCDE1234F).');
      return;
    }

    const fundGujMap = {
      "Medical Fund": "આરોગ્ય સહાય નિધિ",
      "Education Scholarship": "શિક્ષણ સહાય નિધિ",
      "Building Fund": "સમાજ ભવન નિધિ"
    };

    const newDonation = addDonation({
      donorName,
      donorNameGuj: donorName,
      nativePlace,
      amount: effectiveAmount,
      fundCategory,
      fundCategoryGuj: fundGujMap[fundCategory] || fundCategory,
      panNumber: panNumber || "NOT-PROVIDED",
      utrNumber: utrNumber || `UPI-TXN-${Date.now().toString().slice(-6)}`,
      paymentMode: "UPI / Online"
    });

    setReceiptResult(newDonation);

    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#d4af37', '#064e3b', '#b45309', '#10b981']
      });
    } catch (err) {
      console.log(err);
    }
  };

  const resetAndClose = () => {
    setReceiptResult(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border-2 border-amber-400 my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-amber-200 p-5 flex items-center justify-between border-b border-amber-500/30">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-800 rounded-xl text-amber-300 border border-amber-400/30">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                Pavitra Daan Sahay • પવિત્ર દાન સહાય
              </span>
              <h2 className="text-base sm:text-lg font-bold text-amber-200">
                {lang === 'gu' ? 'દાન સહાય નિધિમાં સહયોગ' : 'Contribute to Samaj Funds'}
              </h2>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-emerald-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!receiptResult ? (
          <form onSubmit={handleDonateSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            {formError && (
              <div className="p-3 bg-red-50 border border-red-300 text-red-800 rounded-xl text-xs font-semibold">
                {formError}
              </div>
            )}
            {/* Fund Selection */}
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-2">
                Select Fund Purpose / દાનનો હેતુ *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setFundCategory("Medical Fund")}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    fundCategory === "Medical Fund"
                      ? 'border-emerald-700 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-600'
                      : 'border-stone-200 hover:border-emerald-300'
                  }`}
                >
                  <Stethoscope className="w-5 h-5 text-emerald-700 mb-1" />
                  <strong className="text-xs block">Medical Fund</strong>
                  <span className="text-[10px] text-stone-500 font-gujarati">આરોગ્ય સહાય</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFundCategory("Education Scholarship")}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    fundCategory === "Education Scholarship"
                      ? 'border-amber-600 bg-amber-50 text-amber-950 ring-2 ring-amber-500'
                      : 'border-stone-200 hover:border-amber-300'
                  }`}
                >
                  <GraduationCap className="w-5 h-5 text-amber-600 mb-1" />
                  <strong className="text-xs block">Education Fund</strong>
                  <span className="text-[10px] text-stone-500 font-gujarati">શિક્ષણ સ્કોલરશીપ</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFundCategory("Building Fund")}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    fundCategory === "Building Fund"
                      ? 'border-emerald-800 bg-emerald-900 text-amber-200 ring-2 ring-amber-400'
                      : 'border-stone-200 hover:border-emerald-300'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-amber-400 mb-1" />
                  <strong className="text-xs block">Building Fund</strong>
                  <span className="text-[10px] text-amber-300 font-gujarati">સમાજ ભવન નિધિ</span>
                </button>
              </div>
            </div>

            {/* Quick Amount Selection */}
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1.5">
                Donation Amount / રકમ (INR ₹) *
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {quickAmounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setAmount(amt);
                      setCustomAmount('');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      amount === amt && !customAmount
                        ? 'bg-emerald-800 text-amber-300 border border-amber-400 shadow-sm'
                        : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200'
                    }`}
                  >
                    ₹{amt.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
              <input
                type="number"
                placeholder="Or enter custom amount in ₹"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm font-semibold focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            {/* UPI QR Code Container */}
            <div className="bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-4 rounded-xl border border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-col items-center">
                {activeDonation.qrImageUrl ? (
                  <div className="w-32 h-32 bg-white p-1.5 rounded-xl shadow border border-emerald-500/60 flex items-center justify-center overflow-hidden">
                    <img src={activeDonation.qrImageUrl} alt="Official QR" className="w-full h-full object-contain rounded-lg" />
                  </div>
                ) : (
                  <div className="w-32 h-32 bg-white p-2 rounded-xl shadow border border-amber-400/50 flex flex-col items-center justify-center relative">
                    <div className="grid grid-cols-6 gap-1 w-full h-full p-1 opacity-90">
                      {Array.from({ length: 36 }).map((_, i) => (
                        <div
                          key={i}
                          className={`rounded-xs ${
                            (i % 2 === 0 || i % 7 === 0 || i < 6 || i > 29) ? 'bg-emerald-950' : 'bg-transparent'
                          }`}
                        ></div>
                      ))}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="bg-amber-400 text-emerald-950 text-[9px] font-black px-1.5 py-0.5 rounded shadow">
                        UPI PAY
                      </span>
                    </div>
                  </div>
                )}
                <span className="text-[10px] text-stone-500 mt-1 font-mono">Scan via GPay / PhonePe / Paytm</span>
              </div>

              <div className="flex-1 space-y-2 text-center sm:text-left">
                <div className="text-xs text-stone-600">Official Samaj Virtual Payment Address:</div>
                <div className="flex items-center gap-1.5 justify-center sm:justify-start">
                  <code className="text-xs font-mono font-bold bg-white px-2.5 py-1 rounded border border-stone-300 text-emerald-950">
                    {upiId}
                  </code>
                  <button
                    type="button"
                    onClick={copyUpiId}
                    className="p-1.5 bg-stone-100 hover:bg-stone-200 rounded text-stone-700 cursor-pointer"
                    title="Copy UPI ID"
                  >
                    {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-[11px] text-amber-800 font-medium">
                  Amount: <strong className="text-sm font-bold text-emerald-900">₹{effectiveAmount.toLocaleString('en-IN')}</strong>
                </p>
                <div className="text-[11px] text-stone-500">
                  Beneficiary: Dholka Ajvaliya Kachhiya Patel Mitra Mandal
                </div>
              </div>
            </div>

            {/* Donor Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                  Donor Full Name / દાતાશ્રીનું પૂરું નામ *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kalpeshbhai J. Patel"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                  Native Place / મૂળ વતન *
                </label>
                <select
                  value={nativePlace}
                  onChange={(e) => setNativePlace(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm bg-white"
                >
                  {nativeVillages.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                  Mobile Number / મોબાઈલ નંબર *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98250 12345"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                  PAN Number (For 80G Tax Exemption)
                </label>
                <input
                  type="text"
                  placeholder="ABCDE1234F"
                  value={panNumber}
                  onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm uppercase font-mono focus:ring-2 focus:ring-emerald-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                UPI Reference / UTR Number (Transferred after scanning QR)
              </label>
              <input
                type="text"
                placeholder="12-digit UPI Transaction ID or Bank Ref"
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm font-mono focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-800 via-emerald-900 to-emerald-950 text-amber-300 font-extrabold text-sm rounded-xl shadow-lg border border-amber-400 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2 mt-4"
            >
              <HeartHandshake className="w-5 h-5 text-amber-300" />
              <span>Confirm Donation & Generate 80G Receipt</span>
            </button>
          </form>
        ) : (
          /* Printable 80G Receipt View */
          <div className="p-6 text-center space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="p-4 bg-emerald-50 rounded-2xl border-2 border-emerald-600 text-left space-y-3 relative shadow-inner">
              <div className="flex justify-between items-start border-b border-emerald-200 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">
                    OFFICIAL DONATION RECEIPT (SEC 80G)
                  </span>
                  <h3 className="text-base font-extrabold text-emerald-950">
                    Dholka Ajvaliya Kachhiya Patel Mitra Mandal
                  </h3>
                  <p className="text-[11px] text-stone-600 font-gujarati">
                    અમદાવાદ • રજી. નં: F/1234/AHMEDABAD • 80G Exemption Available
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-stone-500 block">RECEIPT NO</span>
                  <span className="text-xs font-mono font-bold text-emerald-900 bg-white px-2 py-0.5 rounded border border-emerald-300">
                    {receiptResult.receiptNo}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-stone-500 block">Donor Name:</span>
                  <strong className="text-stone-900">{receiptResult.donorName}</strong>
                </div>
                <div>
                  <span className="text-stone-500 block">Native Place:</span>
                  <strong className="text-stone-900">{receiptResult.nativePlace}</strong>
                </div>
                <div>
                  <span className="text-stone-500 block">Contribution To:</span>
                  <strong className="text-emerald-800">{receiptResult.fundCategory}</strong>
                </div>
                <div>
                  <span className="text-stone-500 block">Date of Donation:</span>
                  <strong className="text-stone-900">{receiptResult.date}</strong>
                </div>
              </div>

              <div className="bg-white p-3 rounded-xl border border-emerald-200 flex justify-between items-center">
                <div>
                  <span className="text-[11px] text-stone-500 block">Total Amount Received:</span>
                  <span className="text-xl font-extrabold text-emerald-900">
                    ₹{Number(receiptResult.amount).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-md">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Online
                  </span>
                </div>
              </div>

              <div className="text-[10px] text-stone-500 border-t border-emerald-200 pt-2 flex justify-between">
                <span>UTR: {receiptResult.utrNumber}</span>
                <span>PAN: {receiptResult.panNumber}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 px-4 bg-emerald-800 hover:bg-emerald-900 text-amber-200 font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 border border-amber-400/40 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download / Print 80G Receipt</span>
              </button>
              <button
                onClick={resetAndClose}
                className="py-3 px-5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs sm:text-sm rounded-xl cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
