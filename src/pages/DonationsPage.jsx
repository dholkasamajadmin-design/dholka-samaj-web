import React, { useState } from 'react';
import { 
  HeartHandshake, 
  Stethoscope, 
  GraduationCap, 
  Building2, 
  QrCode, 
  ShieldCheck, 
  Sparkles, 
  Search, 
  Check, 
  Copy, 
  ArrowRight,
  TrendingUp,
  Receipt,
  Download
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import DonationModal from '../components/DonationModal';
import { PageCustomSections } from '../components/CustomSectionRenderer';

export default function DonationsPage() {
  const { lang, t } = useLanguage();
  const { donations, officialSamajDonationDetails, donationSettings } = useData();

  // Combine dynamic donationSettings with fallback
  const activeDonation = {
    ...officialSamajDonationDetails,
    ...(donationSettings || {})
  };

  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [selectedFundCategory, setSelectedFundCategory] = useState("Building Fund");
  const [honorSearchQuery, setHonorSearchQuery] = useState('');
  const [selectedFundFilter, setSelectedFundFilter] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  const totalDonationsAmount = donations.reduce((sum, item) => sum + Number(item.amount), 0);

  const copyUpi = () => {
    navigator.clipboard.writeText(activeDonation.upiId || 'dholkasamaj@sbi');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const filteredHonorRoll = donations.filter((donor) => {
    const matchesSearch =
      (donor.donorName || '').toLowerCase().includes(honorSearchQuery.toLowerCase()) ||
      (donor.donorNameGuj && donor.donorNameGuj.includes(honorSearchQuery)) ||
      (donor.nativePlace && donor.nativePlace.toLowerCase().includes(honorSearchQuery.toLowerCase()));

    const matchesFund = !selectedFundFilter || donor.fundCategory === selectedFundFilter;

    return matchesSearch && matchesFund;
  });

  const openDonateForFund = (category) => {
    setSelectedFundCategory(category);
    setIsDonateModalOpen(true);
  };

  return (
    <div className="flex-1 bg-mandala py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Banner */}
        <div className="glass-panel-dark text-amber-200 p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-amber-400/50 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-red-950 via-red-900 to-amber-950">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-900 px-3 py-1 rounded-full text-xs font-bold text-amber-300 border border-amber-400/40">
              <HeartHandshake className="w-4 h-4" />
              <span>Samaj Kalyan Nidhi • સમાજ કલ્યાણ નિધિ</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-cinzel">
              {t.donationsTitle}
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 max-w-xl font-sans">
              {t.donationsSubtitle}
            </p>
          </div>

          <div className="text-center md:text-right bg-emerald-900/80 p-5 rounded-2xl border border-amber-400/40 shadow">
            <span className="text-xs uppercase tracking-wider text-amber-300 block font-semibold">
              Total Funds Raised
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono block">
              ₹{totalDonationsAmount.toLocaleString('en-IN')}
            </span>
            <button
              onClick={() => openDonateForFund("Building Fund")}
              className="mt-3 px-5 py-2.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-emerald-950 font-black text-xs sm:text-sm rounded-xl shadow hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white"
            >
              {t.donationDonateNow}
            </button>
          </div>
        </div>

        {/* SECTION 1: OFFICIAL REAL QR CODE & BANK DETAILS (PUBLIC ACCESS - NO LOGIN REQUIRED) */}
        <section className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-amber-400/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Scan QR Container */}
            <div className="lg:col-span-5 flex flex-col items-center text-center p-6 bg-gradient-to-b from-amber-50 via-white to-amber-50/50 rounded-2xl border-2 border-amber-300 shadow-md">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-950 bg-amber-200/80 px-3 py-1 rounded-full mb-3">
                <QrCode className="w-4 h-4 text-red-900" />
                <span>{t.donationQrTitle}</span>
              </div>

              {/* High-Resolution Dynamic / Uploaded QR Code */}
              {activeDonation.qrImageUrl ? (
                <div className="w-56 h-56 bg-white p-2 rounded-2xl shadow-lg border-2 border-emerald-600 flex flex-col items-center justify-center relative overflow-hidden group">
                  <img
                    src={activeDonation.qrImageUrl}
                    alt="Official Samaj Donation QR Code"
                    className="w-full h-full object-contain rounded-xl"
                  />
                  <div className="absolute bottom-1 bg-emerald-900/90 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded shadow">
                    Official Verified QR
                  </div>
                </div>
              ) : (
                <div className="w-56 h-56 bg-white p-3 rounded-2xl shadow-lg border-2 border-red-900/30 flex flex-col items-center justify-center relative">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full text-red-950"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Outer Frame & Finder patterns */}
                    <rect x="5" y="5" width="26" height="26" rx="4" fill="#8B0000" />
                    <rect x="8" y="8" width="20" height="20" rx="2" fill="white" />
                    <rect x="12" y="12" width="12" height="12" rx="1" fill="#8B0000" />

                    <rect x="69" y="5" width="26" height="26" rx="4" fill="#8B0000" />
                    <rect x="72" y="8" width="20" height="20" rx="2" fill="white" />
                    <rect x="76" y="12" width="12" height="12" rx="1" fill="#8B0000" />

                    <rect x="5" y="69" width="26" height="26" rx="4" fill="#8B0000" />
                    <rect x="8" y="72" width="20" height="20" rx="2" fill="white" />
                    <rect x="12" y="76" width="12" height="12" rx="1" fill="#8B0000" />

                    {/* Synthetic Data Pixels */}
                    <rect x="36" y="8" width="5" height="5" />
                    <rect x="46" y="8" width="5" height="5" />
                    <rect x="56" y="8" width="5" height="5" />
                    <rect x="36" y="18" width="5" height="5" />
                    <rect x="46" y="24" width="8" height="5" />
                    <rect x="8" y="36" width="5" height="5" />
                    <rect x="18" y="42" width="8" height="5" />
                    <rect x="36" y="36" width="6" height="6" fill="#D4AF37" />
                    <rect x="46" y="36" width="8" height="8" />
                    <rect x="58" y="36" width="6" height="6" fill="#D4AF37" />
                    <rect x="72" y="36" width="5" height="5" />
                    <rect x="82" y="42" width="6" height="6" />
                    <rect x="36" y="48" width="8" height="8" />
                    <rect x="58" y="48" width="8" height="8" />
                    <rect x="36" y="60" width="6" height="6" fill="#D4AF37" />
                    <rect x="48" y="60" width="8" height="6" />
                    <rect x="68" y="60" width="6" height="6" />
                    <rect x="82" y="68" width="5" height="5" />
                    <rect x="36" y="72" width="5" height="5" />
                    <rect x="46" y="72" width="8" height="8" />
                    <rect x="58" y="72" width="5" height="5" />
                    <rect x="72" y="78" width="8" height="5" />
                    <rect x="36" y="86" width="8" height="5" />
                    <rect x="48" y="86" width="5" height="5" />
                    <rect x="58" y="86" width="8" height="5" />
                    <rect x="72" y="86" width="5" height="5" />
                    <rect x="82" y="86" width="6" height="6" />
                  </svg>

                  {/* Center UPI Badge */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-amber-400 text-red-950 text-[10px] font-black px-2 py-0.5 rounded shadow border border-white">
                      UPI SCAN
                    </div>
                  </div>
                </div>
              )}

              <span className="text-[11px] text-stone-600 mt-2 font-mono font-medium">
                {t.donationQrSubtitle}
              </span>
              <span className="text-[10px] text-emerald-800 font-bold mt-0.5">
                GPay • PhonePe • Paytm • BHIM
              </span>
            </div>

            {/* Right: Bank Details & Instructions */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-red-900 block">
                  Bank Account & NEFT / RTGS Details
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-stone-900 font-cinzel">
                  {activeDonation.beneficiaryName}
                </h3>
                <span className="text-xs text-emerald-800 font-semibold block mt-0.5">
                  ✓ {activeDonation.taxBenefit}
                </span>
              </div>

              {/* Data Table of Bank Information */}
              <div className="bg-stone-50 rounded-2xl border border-stone-200 p-4 space-y-2.5 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1 border-b border-stone-200">
                  <span className="text-stone-500 font-medium">{t.donationUpiId}:</span>
                  <div className="flex items-center gap-2">
                    <code className="font-mono font-bold text-red-950 bg-amber-100/70 px-2.5 py-1 rounded border border-amber-300">
                      {activeDonation.upiId}
                    </code>
                    <button
                      onClick={copyUpi}
                      className="p-1.5 bg-stone-200 hover:bg-stone-300 rounded text-stone-700 cursor-pointer transition-colors"
                      title="Copy UPI ID"
                    >
                      {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1 border-b border-stone-200">
                  <span className="text-stone-500 font-medium">{t.donationBankName}:</span>
                  <strong className="text-stone-900">{activeDonation.bankName} {activeDonation.branch ? `(${activeDonation.branch})` : ''}</strong>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1 border-b border-stone-200">
                  <span className="text-stone-500 font-medium">{t.donationAccNo}:</span>
                  <code className="font-mono font-bold text-stone-900 text-sm tracking-wider">{activeDonation.accountNumber}</code>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1">
                  <span className="text-stone-500 font-medium">{t.donationIfsc}:</span>
                  <code className="font-mono font-bold text-stone-900 tracking-wider">{activeDonation.ifscCode}</code>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950 space-y-1">
                <strong>{lang === 'gu' ? 'દાતાઓ માટે સૂચનાઓ:' : 'Instructions for Donors:'}</strong>
                <p className="text-[11px] text-amber-900 leading-relaxed font-sans">
                  {lang === 'gu'
                    ? (activeDonation.instructionsGu || activeDonation.instructionsEn)
                    : (activeDonation.instructionsEn || activeDonation.instructionsGu)}
                </p>
              </div>

              <button
                onClick={() => openDonateForFund("Building Fund")}
                className="w-full sm:w-auto px-6 py-3 bg-red-900 hover:bg-red-800 text-amber-200 font-bold text-xs sm:text-sm rounded-xl shadow-md border border-amber-400 flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-105"
              >
                <span>{t.donationDonateNow}</span>
                <ArrowRight className="w-4 h-4 text-amber-300" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 2: 3 CORE DESIGNATED SAMID FUNDS */}
        <section className="space-y-4">
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-red-950 font-cinzel">
              Designated Samaj Funds (દાન યોજનાઓ)
            </h2>
            <p className="text-xs text-stone-600 font-sans">
              Choose the specific cause where you wish to dedicate your contribution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. Medical Fund */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border-2 border-stone-200 hover:border-red-600 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-red-100 text-red-700 rounded-xl flex items-center justify-center border border-red-200">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-stone-900">{t.donationFundMedical}</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-sans">
                  {t.donationFundMedicalDesc}
                </p>
              </div>

              <button
                onClick={() => openDonateForFund("Medical Fund")}
                className="w-full py-2.5 px-4 bg-red-900 hover:bg-red-800 text-amber-200 font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Contribute to Medical Fund</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 2. Education Scholarship */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border-2 border-stone-200 hover:border-amber-500 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center border border-amber-200">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-stone-900">{t.donationFundEdu}</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-sans">
                  {t.donationFundEduDesc}
                </p>
              </div>

              <button
                onClick={() => openDonateForFund("Education Scholarship")}
                className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Contribute to Education Fund</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 3. Building Fund */}
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border-2 border-stone-200 hover:border-emerald-700 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center border border-emerald-300">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-stone-900">{t.donationFundBhavan}</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-sans">
                  {t.donationFundBhavanDesc}
                </p>
              </div>

              <button
                onClick={() => openDonateForFund("Building Fund")}
                className="w-full py-2.5 px-4 bg-gradient-to-r from-red-900 to-amber-950 text-amber-300 font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-amber-400/50"
              >
                <span>Contribute to Bhavan Fund</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 3: DONORS HONOR ROLL (DANVEER YADI) */}
        <section className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-amber-400/50 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live Registered Roll</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-red-950 font-cinzel">
                {t.donationHonorRoll}
              </h2>
            </div>

            {/* Filter controls */}
            <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search donor or village..."
                  value={honorSearchQuery}
                  onChange={(e) => setHonorSearchQuery(e.target.value)}
                  className="pl-9 pr-3 py-1.5 rounded-xl border border-stone-300 text-xs w-full sm:w-48 focus:ring-2 focus:ring-red-700"
                />
              </div>

              <select
                value={selectedFundFilter}
                onChange={(e) => setSelectedFundFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-stone-300 text-xs bg-white focus:ring-2 focus:ring-red-700"
              >
                <option value="">All Funds</option>
                <option value="Kayami Data">Kayami Data (Permanent)</option>
                <option value="Event Sponsorship">Event Sponsorship / Dan</option>
                <option value="Medical Fund">Medical Fund</option>
                <option value="Education Scholarship">Education Scholarship</option>
                <option value="Building Fund">Building Fund</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-red-950 text-amber-300 border-b border-amber-400/40 uppercase font-mono text-[11px]">
                <tr>
                  <th className="py-3 px-4">{t.donationReceiptNo}</th>
                  <th className="py-3 px-4">{t.donationDonorName}</th>
                  <th className="py-3 px-4">{t.donationNative}</th>
                  <th className="py-3 px-4">Fund Category</th>
                  <th className="py-3 px-4 text-right">{t.donationAmount}</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredHonorRoll.map((donor, idx) => (
                  <tr key={donor.id || idx} className="hover:bg-amber-50/50 transition-colors">
                    <td className="py-3 px-4 font-mono text-stone-500 text-xs">
                      {donor.receiptNo}
                    </td>
                    <td className="py-3 px-4">
                      <strong className="text-stone-900 block font-semibold">{donor.donorName}</strong>
                      {donor.donorNameGuj && (
                        <span className="text-[11px] text-stone-500 font-gujarati block">
                          {donor.donorNameGuj}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 bg-stone-100 px-2 py-0.5 rounded text-stone-700 text-xs">
                        {donor.nativePlace}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-red-950 font-medium block">
                        {donor.fundCategory}
                      </span>
                      {(donor.eventName || donor.itemOrPurpose) && (
                        <span className="text-[11px] text-amber-800 font-semibold block">
                          {[donor.eventName, donor.itemOrPurpose].filter(Boolean).join(' • ')}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className="font-mono font-black text-red-950 text-sm sm:text-base">
                        ₹{Number(donor.amount).toLocaleString('en-IN')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      {donor.isHonored ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full border border-amber-300">
                          ⭐ Special Honor
                        </span>
                      ) : (
                        <span className="text-[10px] text-emerald-700 font-semibold">
                          Recorded ✓
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Admin Custom Sections for Donations Page */}
      <PageCustomSections page="donations" />

      {/* Donation Contribution & Receipt Modal */}
      <DonationModal
        isOpen={isDonateModalOpen}
        onClose={() => setIsDonateModalOpen(false)}
        preselectedFund={selectedFundCategory}
      />
    </div>
  );
}
