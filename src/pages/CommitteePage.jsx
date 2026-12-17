import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Phone, MapPin, Shield, Star, Users, CheckCircle2, Crown, Mail, Settings } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { PageCustomSections } from '../components/CustomSectionRenderer';

export default function CommitteePage() {
  const { lang, t } = useLanguage();
  const { committeeMembers } = useData();
  const { isAdmin } = useAuth();

  // Filter only active members for public display
  const activeMembers = committeeMembers.filter(m => m.status === 'active');

  const mainCommittee = activeMembers.filter(m => m.section === 'Main Committee' || m.role.toLowerCase().includes('pramukh') || m.role.toLowerCase().includes('mantri') || m.role.toLowerCase().includes('treasurer'));
  const executiveMembers = activeMembers.filter(m => !mainCommittee.some(mc => mc.id === m.id));

  return (
    <div className="flex-1 bg-mandala py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Banner */}
        <div className="glass-panel-dark text-amber-200 p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-amber-400/50 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-red-950 via-red-900 to-amber-950">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-red-900/80 px-3 py-1 rounded-full text-xs font-bold text-amber-300 border border-amber-400/40">
              <Crown className="w-4 h-4 text-amber-300" />
              <span>{t.committeeDynamicCount}: {activeMembers.length} {t.roleCommittee}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-cinzel">
              {t.committeeTitle}
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 font-sans max-w-2xl">
              {t.committeeSubtitle}
            </p>
          </div>

          {isAdmin && (
            <Link
              to="/admin"
              className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm shadow-xl flex items-center gap-2 cursor-pointer border border-white transition-transform hover:scale-105 shrink-0"
            >
              <Settings className="w-4 h-4 text-red-950" />
              <span>{t.committeeManageBtn}</span>
            </Link>
          )}
        </div>

        {/* SECTION 1: MAIN COMMITTEE (CORE OFFICE BEARERS) */}
        {mainCommittee.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-3 border-b-2 border-amber-500 pb-2">
              <Shield className="w-6 h-6 text-red-900" />
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-cinzel">
                  {lang === 'gu' ? 'મુખ્ય હોદ્દેદારો' : 'Core Office Bearers'}
                </h2>
                <span className="text-xs text-stone-500 font-sans">
                  {lang === 'gu' ? 'કારોબારી સમિતિના મુખ્ય પદાધિકારીઓ' : 'Executive leadership guiding community administration'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mainCommittee.map((member) => (
                <div
                  key={member.id}
                  className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border-2 border-stone-200 hover:border-amber-400 transition-all flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Top Role Badge */}
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-red-800 to-red-950 text-amber-300 text-[11px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-amber-400/40">
                    {lang === 'gu' && member.roleGuj ? member.roleGuj : member.role}
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex items-center gap-4">
                      <img
                        src={member.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80"}
                        alt={member.name}
                        className="w-18 h-18 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-amber-400 shadow-md group-hover:scale-105 transition-transform"
                      />
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-stone-900 group-hover:text-red-900 transition-colors">
                          {member.name}
                        </h3>
                        {member.nameGuj && (
                          <span className="text-xs text-stone-600 font-gujarati block font-semibold">
                            {member.nameGuj}
                          </span>
                        )}
                        <div className="inline-flex items-center gap-1 text-xs text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 mt-1">
                          <MapPin className="w-3 h-3 text-amber-600" />
                          <span>{t.committeeNative}: {member.nativePlace} {member.nativePlaceGuj ? `(${member.nativePlaceGuj})` : ''}</span>
                        </div>
                      </div>
                    </div>

                    {member.bio && (
                      <p className="text-xs text-stone-600 italic bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                        "{member.bio}"
                      </p>
                    )}
                  </div>

                  <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="text-[11px] font-semibold text-red-900 font-mono">
                      {member.phone}
                    </span>
                    <a
                      href={`tel:${member.phone.replace(/[^0-9+]/g, '')}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-800 hover:bg-red-900 text-amber-200 font-bold shadow-sm transition-all"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{t.committeeContact}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 2: EXECUTIVE COMMITTEE MEMBERS */}
        {executiveMembers.length > 0 && (
          <section className="space-y-4 pt-4">
            <div className="flex items-center gap-3 border-b-2 border-amber-500 pb-2">
              <Users className="w-6 h-6 text-red-900" />
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-cinzel">
                  {lang === 'gu' ? 'કારોબારી સભ્યો' : 'Executive Committee Members'}
                </h2>
                <span className="text-xs text-stone-500 font-sans">
                  {lang === 'gu' ? 'વિવિધ ઝોન અને સમિતિઓના સંયોજકો' : 'Zone and initiative coordinators driving community service'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {executiveMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border-2 border-stone-200 hover:border-amber-400 transition-all flex flex-col justify-between group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 bg-red-900/90 text-amber-200 text-[10px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-amber-400/30">
                    {lang === 'gu' && member.roleGuj ? member.roleGuj : member.role}
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex items-center gap-4">
                      <img
                        src={member.photo || "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80"}
                        alt={member.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-amber-400 shadow-md group-hover:scale-105 transition-transform"
                      />
                      <div>
                        <h3 className="text-base font-bold text-stone-900 group-hover:text-red-900 transition-colors">
                          {member.name}
                        </h3>
                        {member.nameGuj && (
                          <span className="text-xs text-stone-600 font-gujarati block">
                            {member.nameGuj}
                          </span>
                        )}
                        <div className="inline-flex items-center gap-1 text-[11px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 mt-1">
                          <MapPin className="w-3 h-3 text-amber-600" />
                          <span>{member.nativePlace} {member.nativePlaceGuj ? `(${member.nativePlaceGuj})` : ''}</span>
                        </div>
                      </div>
                    </div>

                    {member.bio && (
                      <p className="text-xs text-stone-600 italic bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                        "{member.bio}"
                      </p>
                    )}
                  </div>

                  <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="text-[11px] font-semibold text-red-900 font-mono">
                      {member.phone}
                    </span>
                    <a
                      href={`tel:${member.phone.replace(/[^0-9+]/g, '')}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-800 hover:bg-red-900 text-amber-200 font-bold shadow-sm transition-all"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{t.committeeContact}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeMembers.length === 0 && (
          <div className="text-center py-16 bg-white/80 rounded-3xl border border-stone-200 space-y-3">
            <Users className="w-12 h-12 text-stone-300 mx-auto" />
            <h3 className="text-base font-bold text-stone-700">
              {t.committeeNoMembers}
            </h3>
          </div>
        )}
      </div>

      {/* Admin Custom Sections for Committee Page */}
      <PageCustomSections page="committee" />
    </div>
  );
}
