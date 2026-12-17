import React, { useState } from 'react';
import { X, UserPlus, Home, Users, Heart, Briefcase, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { nativeVillages, bloodGroups, professions } from '../data/mockData';

export default function AddFamilyModal({ isOpen, onClose }) {
  const { lang } = useLanguage();
  const { addFamily } = useData();

  const [formData, setFormData] = useState({
    headName: '',
    headNameGuj: '',
    nativePlace: 'Dholka',
    nativePlaceGuj: 'ધોળકા',
    membersCount: 4,
    membersBreakdown: { male: 2, female: 2, children: 0 },
    bloodGroup: 'B+',
    profession: professions[0],
    phone: '',
    email: '',
    address: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.headName || !formData.phone || !formData.address) {
      alert("Please fill in required fields (Name, Phone, and Address).");
      return;
    }

    addFamily({
      ...formData,
      membersCount: Number(formData.membersBreakdown.male) + Number(formData.membersBreakdown.female) + Number(formData.membersBreakdown.children)
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border-2 border-amber-400 my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 text-amber-200 p-5 flex items-center justify-between border-b border-amber-500/30">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-800 rounded-xl text-amber-300 border border-amber-400/30">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                Digital Vasti Patrak • ડિજિટલ વસ્તી પત્રક
              </span>
              <h2 className="text-base sm:text-lg font-bold text-amber-200">
                {lang === 'gu' ? 'નવા પરિવારની નોંધણી' : 'Register New Family (Vasti Patrak)'}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-emerald-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Head Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                Head of Family Name (English) *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Kalpeshbhai J. Patel"
                value={formData.headName}
                onChange={(e) => setFormData({ ...formData, headName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-700 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                કુટુંબના વડાનું નામ (ગુજરાતી)
              </label>
              <input
                type="text"
                placeholder="દા.ત. કલ્પેશભાઈ જે. પટેલ"
                value={formData.headNameGuj}
                onChange={(e) => setFormData({ ...formData, headNameGuj: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-700 text-sm font-gujarati"
              />
            </div>
          </div>

          {/* Native Village & Blood Group */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                Native Place / મૂળ વતન *
              </label>
              <select
                value={formData.nativePlace}
                onChange={(e) => setFormData({ ...formData, nativePlace: e.target.value, nativePlaceGuj: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-700 text-sm bg-white"
              >
                {nativeVillages.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                Head's Blood Group / બ્લડ ગ્રુપ *
              </label>
              <select
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-700 text-sm bg-white font-mono"
              >
                {bloodGroups.map((bg) => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Profession */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
              Profession / વ્યવસાય *
            </label>
            <select
              value={formData.profession}
              onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-700 text-sm bg-white"
            >
              {professions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Members Breakdown */}
          <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200">
            <label className="block text-xs font-bold text-stone-800 uppercase tracking-wide mb-2">
              Family Members Count / કુલ સભ્યોની સંખ્યા
            </label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[11px] text-stone-600 block mb-1">Male (પુરુષ)</span>
                <input
                  type="number"
                  min="0"
                  value={formData.membersBreakdown.male}
                  onChange={(e) => setFormData({
                    ...formData,
                    membersBreakdown: { ...formData.membersBreakdown, male: parseInt(e.target.value) || 0 }
                  })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 text-sm font-semibold"
                />
              </div>
              <div>
                <span className="text-[11px] text-stone-600 block mb-1">Female (સ્ત્રી)</span>
                <input
                  type="number"
                  min="0"
                  value={formData.membersBreakdown.female}
                  onChange={(e) => setFormData({
                    ...formData,
                    membersBreakdown: { ...formData.membersBreakdown, female: parseInt(e.target.value) || 0 }
                  })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 text-sm font-semibold"
                />
              </div>
              <div>
                <span className="text-[11px] text-stone-600 block mb-1">Children (બાળકો)</span>
                <input
                  type="number"
                  min="0"
                  value={formData.membersBreakdown.children}
                  onChange={(e) => setFormData({
                    ...formData,
                    membersBreakdown: { ...formData.membersBreakdown, children: parseInt(e.target.value) || 0 }
                  })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 text-sm font-semibold"
                />
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                Phone Number / મોબાઈલ નંબર *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98250 12345"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-700 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                Email Address (વૈકલ્પિક)
              </label>
              <input
                type="email"
                placeholder="patel.family@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-700 text-sm"
              />
            </div>
          </div>

          {/* Ahmedabad Address */}
          <div>
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
              Residential Address in Ahmedabad / રહેઠાણનું સરનામું *
            </label>
            <textarea
              rows="2"
              required
              placeholder="House/Flat No., Society name, Landmark, Area, Pincode"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-emerald-700 text-sm"
            ></textarea>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-3 border-t border-stone-200">
            <button
              type="submit"
              className="flex-1 py-3 px-4 bg-gradient-to-r from-emerald-800 to-emerald-950 text-amber-300 font-bold text-sm rounded-xl shadow-lg border border-amber-400 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4 text-amber-300" />
              <span>Submit Family for Approval</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-sm rounded-xl cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
