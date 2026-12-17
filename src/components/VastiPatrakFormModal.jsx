import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  UserPlus, 
  Trash2, 
  Plus, 
  Home, 
  Users, 
  Phone, 
  Mail, 
  Briefcase, 
  Heart, 
  AlertCircle,
  MapPin,
  CheckCircle2,
  Sliders,
  ShieldCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

export default function VastiPatrakFormModal({ isOpen, onClose, initialData = null }) {
  const { lang, t } = useLanguage();
  const { saveHouseholdRecord, vpSchema } = useData();
  const { currentUser } = useAuth();

  const [formData, setFormData] = useState({});
  const [members, setMembers] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const headFields = vpSchema?.headFields || [];
  const memberFields = vpSchema?.memberFields || [];
  const maxFamilyMembers = Math.max(vpSchema?.maxFamilyMembers || 10, 10);
  const minFamilyMembers = vpSchema?.minFamilyMembers || 1;

  useEffect(() => {
    if (!isOpen) return;

    if (initialData) {
      // Hydrate from existing record
      const initialHead = {};
      headFields.forEach(f => {
        initialHead[f.name] = initialData[f.name] !== undefined ? initialData[f.name] : (initialData.values?.[f.name] ?? '');
      });
      setFormData(initialHead);
      setMembers(initialData.members || []);
    } else {
      // Initialize fresh form with schema defaults
      const defaultHead = {};
      headFields.forEach(f => {
        if (f.name === 'phone' && currentUser?.phone) {
          defaultHead[f.name] = currentUser.phone;
        } else if (f.name === 'headName' && currentUser?.name) {
          defaultHead[f.name] = currentUser.name;
        } else if (f.name === 'headNameGuj' && currentUser?.nameGuj) {
          defaultHead[f.name] = currentUser.nameGuj;
        } else if (f.type === 'dropdown' && f.options && f.options.length > 0) {
          defaultHead[f.name] = f.options[0];
        } else {
          defaultHead[f.name] = '';
        }
      });
      setFormData(defaultHead);

      // Default member #1 (Self / Head)
      const defaultMember1 = {};
      memberFields.forEach(f => {
        if (f.name === 'name' && currentUser?.name) {
          defaultMember1[f.name] = currentUser.name;
        } else if (f.name === 'relation') {
          defaultMember1[f.name] = 'Self (Head)';
        } else if (f.name === 'gender') {
          defaultMember1[f.name] = 'Male';
        } else if (f.name === 'age') {
          defaultMember1[f.name] = 45;
        } else if (f.type === 'dropdown' && f.options && f.options.length > 0) {
          defaultMember1[f.name] = f.options[0];
        } else {
          defaultMember1[f.name] = '';
        }
      });
      setMembers([defaultMember1]);
    }
    setErrorMsg('');
  }, [initialData, currentUser, isOpen, vpSchema]);

  if (!isOpen) return null;

  // Add Member Handler (STRICTLY ENFORCES ADMIN-CONFIGURED LIMIT)
  const handleAddMember = () => {
    setErrorMsg('');
    if (members.length >= maxFamilyMembers) {
      setErrorMsg(
        lang === 'gu'
          ? `વહીવટી મર્યાદા: એક વસ્તી પત્રકમાં મહત્તમ ${maxFamilyMembers} કુટુંબના સભ્યો ઉમેરી શકાય છે.`
          : `Admin Policy Limit: A maximum of ${maxFamilyMembers} family members are allowed per submission.`
      );
      return;
    }

    const newMember = {};
    memberFields.forEach(f => {
      if (f.name === 'relation') {
        newMember[f.name] = 'Wife';
      } else if (f.name === 'gender') {
        newMember[f.name] = 'Female';
      } else if (f.name === 'age') {
        newMember[f.name] = 40;
      } else if (f.type === 'dropdown' && f.options && f.options.length > 0) {
        newMember[f.name] = f.options[0];
      } else {
        newMember[f.name] = '';
      }
    });

    setMembers([...members, newMember]);
  };

  const handleRemoveMember = (index) => {
    setErrorMsg('');
    if (members.length <= minFamilyMembers) {
      setErrorMsg(`At least ${minFamilyMembers} family member(s) must remain in the household record.`);
      return;
    }
    setMembers(members.filter((_, i) => i !== index));
  };

  const handleHeadFieldChange = (fieldName, val) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: val
    }));
  };

  const handleMemberFieldChange = (memberIndex, fieldName, val) => {
    setMembers(prev => prev.map((m, idx) => {
      if (idx === memberIndex) {
        return { ...m, [fieldName]: val };
      }
      return m;
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Dynamic Validation for Head Fields
    for (const f of headFields) {
      if (f.required) {
        const val = formData[f.name];
        if (val === undefined || val === null || String(val).trim() === '') {
          setErrorMsg(
            lang === 'gu'
              ? `કૃપા કરીને '${f.labelGu || f.labelEn}' વિગત ભરો.`
              : `Please fill in required field: ${f.labelEn}`
          );
          return;
        }
      }
    }

    // Dynamic Validation for Members
    if (members.length > maxFamilyMembers) {
      setErrorMsg(`Maximum allowed family members is ${maxFamilyMembers}. You currently have ${members.length}.`);
      return;
    }
    if (members.length < minFamilyMembers) {
      setErrorMsg(`Please add at least ${minFamilyMembers} family member(s).`);
      return;
    }

    for (let i = 0; i < members.length; i++) {
      const m = members[i];
      for (const f of memberFields) {
        if (f.required) {
          const val = m[f.name];
          if (val === undefined || val === null || String(val).trim() === '') {
            setErrorMsg(
              lang === 'gu'
                ? `સભ્ય #${i + 1} માટે '${f.labelGu || f.labelEn}' વિગત આવશ્યક છે.`
                : `Member #${i + 1}: Required field '${f.labelEn}' is missing.`
            );
            return;
          }
        }
      }
    }

    setIsSubmitting(true);
    const submissionPayload = {
      ...(initialData || {}),
      ...formData,
      members,
      schemaVersion: vpSchema?.version || 1
    };

    const res = saveHouseholdRecord(currentUser, submissionPayload);
    setIsSubmitting(false);

    if (res.success) {
      onClose();
    } else {
      setErrorMsg(res.error || "Submission failed. Please check inputs.");
    }
  };

  // Render a dynamic input based on schema field type
  const renderDynamicInput = (field, value, onChangeHandler, isGujarati) => {
    const fieldType = field.type || 'text';
    const fieldLabel = isGujarati ? (field.labelGu || field.labelEn) : field.labelEn;

    switch (fieldType) {
      case 'textarea':
        return (
          <textarea
            rows={2}
            value={value || ''}
            onChange={(e) => onChangeHandler(field.name, e.target.value)}
            placeholder={field.placeholder || ''}
            className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 focus:border-red-800 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all font-sans"
          />
        );

      case 'dropdown':
        return (
          <select
            value={value || (field.options?.[0] ?? '')}
            onChange={(e) => onChangeHandler(field.name, e.target.value)}
            className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 focus:border-red-800 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all font-sans cursor-pointer"
          >
            {(field.options || []).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );

      case 'radio':
        return (
          <div className="flex items-center gap-3 pt-1">
            {(field.options || []).map((opt) => (
              <label key={opt} className="inline-flex items-center gap-1.5 text-xs text-stone-800 cursor-pointer">
                <input
                  type="radio"
                  name={`${field.name}_radio`}
                  value={opt}
                  checked={value === opt}
                  onChange={(e) => onChangeHandler(field.name, e.target.value)}
                  className="accent-red-800"
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        );

      case 'checkbox':
        return (
          <label className="inline-flex items-center gap-2 text-xs text-stone-800 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={!!value}
              onChange={(e) => onChangeHandler(field.name, e.target.checked)}
              className="accent-red-800 w-4 h-4 rounded"
            />
            <span>{fieldLabel}</span>
          </label>
        );

      case 'number':
        return (
          <input
            type="number"
            value={value !== undefined ? value : ''}
            onChange={(e) => onChangeHandler(field.name, e.target.value ? Number(e.target.value) : '')}
            placeholder={field.placeholder || ''}
            className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 focus:border-red-800 rounded-xl text-xs font-mono text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all"
          />
        );

      case 'date':
        return (
          <input
            type="date"
            value={value || ''}
            onChange={(e) => onChangeHandler(field.name, e.target.value)}
            className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 focus:border-red-800 rounded-xl text-xs font-mono text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all"
          />
        );

      case 'text':
      default:
        return (
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChangeHandler(field.name, e.target.value)}
            placeholder={field.placeholder || ''}
            className={`w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 focus:border-red-800 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all font-sans ${
              field.name.toLowerCase().includes('phone') ? 'font-mono' : ''
            }`}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-white border-2 border-amber-500/70 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 p-6 text-white border-b-2 border-amber-400/40 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-red-500 p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-red-950 rounded-[14px] flex items-center justify-center">
                <Users className="w-6 h-6 text-amber-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-red-900/90 px-2 py-0.5 rounded border border-amber-400/40 font-mono">
                  {lang === 'gu' ? 'ડિજિટલ વસ્તી પત્રક નોંધણી' : 'Digital Census Register'}
                </span>
                <span className="text-[10px] text-amber-200 font-mono">
                  Schema v{vpSchema?.version || 1}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-amber-100 font-cinzel">
                {initialData ? (lang === 'gu' ? 'કુટુંબ વિગતો સુધારો' : 'Edit Household Record') : (lang === 'gu' ? 'નવું વસ્તી પત્રક ફોર્મ' : 'Vasti Patrak Census Form')}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-amber-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          {errorMsg && (
            <div className="p-4 bg-red-50 border border-red-300 rounded-2xl text-red-900 text-xs flex items-start gap-3 shadow-sm">
              <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
              <div className="font-semibold leading-relaxed">{errorMsg}</div>
            </div>
          )}

          {/* Admin Policy Notice */}
          <div className="p-3.5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300/80 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-red-950 font-bold">
              <ShieldCheck className="w-4 h-4 text-red-800" />
              <span>
                {lang === 'gu' ? 'વહીવટી નીતિ અનુસાર પરિવાર સભ્ય મર્યાદા:' : 'Admin Policy Family Member Limit:'}
              </span>
              <span className="bg-red-900 text-amber-200 px-2 py-0.5 rounded font-mono font-black">
                Max {maxFamilyMembers} Members
              </span>
            </div>
            <span className="text-stone-600 font-medium text-[11px]">
              Currently entered: <strong className="text-red-950 font-mono">{members.length} / {maxFamilyMembers}</strong>
            </span>
          </div>

          <form onSubmit={handleSubmit} id="vastiPatrakForm" className="space-y-8">
            {/* SECTION 1: DYNAMIC HEAD OF FAMILY INFORMATION */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b-2 border-amber-500/40 pb-2">
                <Home className="w-5 h-5 text-red-900" />
                <h3 className="text-base sm:text-lg font-black text-red-950 font-cinzel">
                  {lang === 'gu' ? '૧. કુટુંબના વડાની મુખ્ય વિગતો' : '1. Head of Family Information'}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {headFields.map((field) => (
                  <div key={field.id} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
                    <label className="block text-xs font-bold text-stone-800 mb-1.5 font-sans">
                      <span>{lang === 'gu' ? (field.labelGu || field.labelEn) : field.labelEn}</span>
                      {field.required && <span className="text-red-600 font-black ml-1">*</span>}
                    </label>
                    {renderDynamicInput(field, formData[field.name], handleHeadFieldChange, lang === 'gu')}
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 2: PER-MEMBER DYNAMIC DETAILS */}
            <div className="space-y-4 pt-4 border-t-2 border-stone-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b-2 border-amber-500/40 pb-2">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-red-900" />
                  <h3 className="text-base sm:text-lg font-black text-red-950 font-cinzel">
                    {lang === 'gu' ? '૨. કુટુંબના સભ્યોની વિગતો' : '2. Family Members Information'}
                  </h3>
                </div>

                {/* Add Member Button with Dynamic Limit Enforcement */}
                <button
                  type="button"
                  onClick={handleAddMember}
                  disabled={members.length >= maxFamilyMembers}
                  className="px-4 py-2 bg-gradient-to-r from-red-900 to-amber-900 text-amber-200 hover:text-white font-bold text-xs rounded-xl shadow flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed border border-amber-400/40 transition-all hover:scale-105 active:scale-95"
                  title={members.length >= maxFamilyMembers ? `Maximum limit of ${maxFamilyMembers} members reached` : 'Add another family member'}
                >
                  <Plus className="w-4 h-4 text-amber-300" />
                  <span>
                    {lang === 'gu' ? `+ સભ્ય ઉમેરો (${members.length}/${maxFamilyMembers})` : `+ Add Member (${members.length}/${maxFamilyMembers})`}
                  </span>
                </button>
              </div>

              {/* Members cards list */}
              <div className="space-y-4">
                {members.map((member, index) => (
                  <div 
                    key={index} 
                    className="p-5 bg-gradient-to-b from-stone-50 to-amber-50/30 border border-stone-200 rounded-2xl shadow-sm space-y-4 relative"
                  >
                    <div className="flex items-center justify-between border-b border-stone-200/80 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-full bg-red-900 text-amber-200 font-mono font-bold text-xs flex items-center justify-center shadow">
                          #{index + 1}
                        </span>
                        <span className="font-bold text-stone-900 text-sm">
                          {member.name || (index === 0 ? "Head of Family" : `Family Member #${index + 1}`)}
                        </span>
                        <span className="text-[11px] text-amber-800 bg-amber-100 px-2 py-0.5 rounded font-medium">
                          {member.relation || (index === 0 ? "Self (Head)" : "Member")}
                        </span>
                      </div>

                      {members.length > minFamilyMembers && index !== 0 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveMember(index)}
                          className="text-red-700 hover:text-red-900 text-xs font-semibold flex items-center gap-1 p-1 rounded-lg hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {memberFields.map((field) => (
                        <div key={field.id} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
                          <label className="block text-[11px] font-bold text-stone-700 mb-1">
                            <span>{lang === 'gu' ? (field.labelGu || field.labelEn) : field.labelEn}</span>
                            {field.required && <span className="text-red-600 font-black ml-0.5">*</span>}
                          </label>
                          {renderDynamicInput(
                            field, 
                            member[field.name], 
                            (fName, val) => handleMemberFieldChange(index, fName, val), 
                            lang === 'gu'
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="bg-stone-50 border-t border-stone-200 p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-stone-500 font-medium text-center sm:text-left">
            {lang === 'gu' 
              ? 'તમામ વિગતો સમાજના અધિકૃત ડેટાબેઝમાં સુરક્ષિત સચવાય છે.' 
              : 'All records are verified and securely persisted in the community database.'}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 sm:flex-none px-5 py-2.5 bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold text-xs rounded-xl cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="vastiPatrakForm"
              disabled={isSubmitting}
              className="flex-1 sm:flex-none px-6 py-2.5 bg-gradient-to-r from-red-900 to-amber-900 hover:from-red-800 hover:to-amber-800 text-amber-200 font-black text-xs sm:text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer border border-amber-400/40 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
            >
              <Save className="w-4 h-4 text-amber-300" />
              <span>{isSubmitting ? "Saving to Database..." : (initialData ? "Update Record" : "Submit Vasti Patrak")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
