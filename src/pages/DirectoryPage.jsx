import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  UserPlus, 
  MapPin, 
  Heart, 
  Briefcase, 
  Eye, 
  CheckCircle, 
  X,
  Edit3,
  Trash2,
  LogIn,
  ChevronLeft,
  ChevronRight,
  Home,
  Phone,
  Mail
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { nativeVillages, bloodGroups } from '../data/mockData';
import { canEditHousehold } from '../services/dataService';
import VastiPatrakFormModal from '../components/VastiPatrakFormModal';
import { PageCustomSections } from '../components/CustomSectionRenderer';

export default function DirectoryPage() {
  const { lang, t } = useLanguage();
  const { households, deleteHouseholdRecord, approveHouseholdRecord } = useData();
  const { currentUser, isLoggedIn, isCommitteeMember, setShowAuthModal } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('');
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('');
  const [selectedProfession, setSelectedProfession] = useState('');

  // Pagination state (built for 300-400+ records)
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // View Details Popup Modal state
  const [viewingFamily, setViewingFamily] = useState(null);

  // Form modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [formInitialData, setFormInitialData] = useState(null);

  const cleanedUserPhone = (currentUser?.phone || '').replace(/[^0-9]/g, '').slice(-10);
  const myHousehold = households.find(
    (h) =>
      (currentUser?.familyId && h.id === currentUser.familyId) ||
      (currentUser?.id && h.userId === currentUser.id) ||
      (cleanedUserPhone && h.phone && h.phone.replace(/[^0-9]/g, '').slice(-10) === cleanedUserPhone)
  );

  const isMyRecord = (family) => {
    if (!currentUser) return false;
    if (currentUser.familyId && currentUser.familyId === family.id) return true;
    if (family.userId && family.userId === currentUser.id) return true;
    const cleanFamPhone = (family.phone || '').replace(/[^0-9]/g, '').slice(-10);
    return cleanedUserPhone && cleanedUserPhone === cleanFamPhone;
  };

  // Public visitors & regular members see Approved records (+ their own pending record).
  // Committee & Admin see all records.
  const visibleHouseholds = households.filter((h) => {
    if (isCommitteeMember) return true;
    if (isMyRecord(h)) return true;
    return h.status === 'Approved';
  });

  const filteredHouseholds = visibleHouseholds.filter((family) => {
    const headNameMatch =
      (family.headName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (family.headNameGuj && family.headNameGuj.includes(searchQuery)) ||
      (family.address && family.address.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (family.phone && family.phone.includes(searchQuery));

    const villageMatch = !selectedVillage || family.nativePlace === selectedVillage;
    const bloodMatch = !selectedBloodGroup || family.bloodGroup === selectedBloodGroup;
    const profMatch = !selectedProfession || (family.profession && family.profession.toLowerCase().includes(selectedProfession.toLowerCase()));

    return headNameMatch && villageMatch && bloodMatch && profMatch;
  });

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedVillage, selectedBloodGroup, selectedProfession, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredHouseholds.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedHouseholds = filteredHouseholds.slice(startIndex, startIndex + pageSize);

  const handleOpenNewForm = () => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    setFormInitialData(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditForm = (record) => {
    setFormInitialData(record);
    setIsFormModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t.vastiPatrakDeleteConfirm || "Are you sure you want to remove this record?")) {
      deleteHouseholdRecord(currentUser, id);
      if (viewingFamily?.id === id) setViewingFamily(null);
    }
  };

  return (
    <div className="flex-1 bg-mandala py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Banner */}
        <div className="glass-panel-dark text-amber-200 p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-amber-400/50 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-red-950 via-red-900 to-amber-950">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-red-900/80 px-3 py-1 rounded-full text-xs font-bold text-amber-300 border border-amber-400/40">
              <Users className="w-4 h-4 text-amber-300" />
              <span>Digital Vasti Patrak • વસ્તી પત્રક</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-cinzel">
              {t.vastiPatrakTitle}
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 max-w-xl font-sans">
              {t.vastiPatrakSubtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            {!isLoggedIn ? (
              <button
                onClick={() => setShowAuthModal(true)}
                className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm shadow-xl flex items-center gap-2 cursor-pointer border border-white transition-transform hover:scale-105"
              >
                <LogIn className="w-4 h-4 text-red-950" />
                <span>{t.loginBtn} to Submit</span>
              </button>
            ) : myHousehold ? (
              <button
                onClick={() => handleOpenEditForm(myHousehold)}
                className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm shadow-xl flex items-center gap-2 cursor-pointer border border-white transition-transform hover:scale-105"
              >
                <Edit3 className="w-4 h-4 text-red-950" />
                <span>{t.myVastiPatrakBtn}</span>
              </button>
            ) : (
              <button
                onClick={handleOpenNewForm}
                className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm shadow-xl flex items-center gap-2 cursor-pointer border border-white transition-transform hover:scale-105"
              >
                <UserPlus className="w-4 h-4 text-red-950" />
                <span>{t.vastiPatrakAddBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lg border border-amber-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t.vastiPatrakSearchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-300 text-xs sm:text-sm focus:ring-2 focus:ring-red-700 focus:border-red-700"
              />
            </div>

            <select
              value={selectedVillage}
              onChange={(e) => setSelectedVillage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs sm:text-sm bg-white focus:ring-2 focus:ring-red-700"
            >
              <option value="">{t.vastiPatrakAllVillages || (lang === 'gu' ? 'બધા મૂળ વતન' : 'All Native Villages')}</option>
              {nativeVillages.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>

            <select
              value={selectedBloodGroup}
              onChange={(e) => setSelectedBloodGroup(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs sm:text-sm bg-white focus:ring-2 focus:ring-red-700"
            >
              <option value="">{t.vastiPatrakAllBloodGroups || (lang === 'gu' ? 'બધા બ્લડ ગ્રૂપ' : 'All Blood Groups')}</option>
              {bloodGroups.map((bg) => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>

            <select
              value={selectedProfession}
              onChange={(e) => setSelectedProfession(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs sm:text-sm bg-white focus:ring-2 focus:ring-red-700"
            >
              <option value="">{lang === 'gu' ? 'બધા વ્યવસાય' : 'All Professions'}</option>
              <option value="Business">Business</option>
              <option value="Job">Job / Service</option>
              <option value="Agriculture">Agriculture / Farming</option>
              <option value="Professional">Doctor / CA / Engineer</option>
              <option value="Retired">Retired</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 pt-1">
            <span>
              {lang === 'gu' ? 'કુલ:' : 'Total:'} <strong className="text-red-950 font-mono">{filteredHouseholds.length}</strong> {lang === 'gu' ? 'પરિવારો' : 'families'}
            </span>
            <div className="flex items-center gap-3">
              {(searchQuery || selectedVillage || selectedBloodGroup || selectedProfession) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedVillage('');
                    setSelectedBloodGroup('');
                    setSelectedProfession('');
                  }}
                  className="text-red-800 hover:underline font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="px-2 py-1 rounded-lg border border-stone-300 bg-white text-xs font-mono"
              >
                <option value={10}>10 / page</option>
                <option value={25}>25 / page</option>
                <option value={50}>50 / page</option>
              </select>
            </div>
          </div>
        </div>

        {/* Records Table */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border-2 border-amber-300/70 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-gradient-to-r from-red-950 to-amber-950 text-amber-200 uppercase font-mono text-[11px]">
                <tr>
                  <th className="py-3.5 px-4">ID</th>
                  <th className="py-3.5 px-4">{lang === 'gu' ? 'કુટુંબના વડા અને વિગત' : 'Head of Family & Details'}</th>
                  <th className="py-3.5 px-4">{lang === 'gu' ? 'મૂળ વતન' : 'Native Village'}</th>
                  <th className="py-3.5 px-4">{lang === 'gu' ? 'સભ્યો' : 'Members'}</th>
                  <th className="py-3.5 px-4">{lang === 'gu' ? 'મોબાઈલ' : 'Mobile'}</th>
                  <th className="py-3.5 px-4">{lang === 'gu' ? 'સ્થિતિ' : 'Status'}</th>
                  <th className="py-3.5 px-4 text-right">{lang === 'gu' ? 'કાર્યવાહી' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {paginatedHouseholds.map((family) => {
                  const memberList = family.members || [];
                  const isMine = isMyRecord(family);
                  const allowedToEdit = canEditHousehold(currentUser, family);

                  return (
                    <tr
                      key={family.id}
                      className={`hover:bg-amber-50/60 transition-colors ${isMine ? 'bg-amber-50/40' : ''}`}
                    >
                      <td className="py-3 px-4 font-mono text-xs font-bold text-red-950 whitespace-nowrap">
                        {family.id}
                        {isMine && (
                          <span className="ml-1.5 text-[9px] bg-amber-400 text-red-950 px-1.5 py-0.5 rounded font-black">
                            YOU
                          </span>
                        )}
                      </td>

                      {/* Main Family Member Name + View Details in same column */}
                      <td className="py-3 px-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <strong className="text-stone-900 font-bold block">
                              {family.headName}
                            </strong>
                            {family.headNameGuj && (
                              <span className="text-[11px] text-stone-500 font-gujarati block">
                                {family.headNameGuj}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (!isLoggedIn) {
                                setShowAuthModal(true);
                                return;
                              }
                              setViewingFamily(family);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-900 hover:bg-red-800 text-amber-200 text-[11px] font-bold rounded-lg shadow-sm cursor-pointer shrink-0 w-fit"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>
                              {isLoggedIn
                                ? (lang === 'gu' ? 'વિગત જુઓ' : 'View Details')
                                : (lang === 'gu' ? 'લોગિન કરી જુઓ' : 'Login to View')}
                            </span>
                          </button>
                        </div>
                      </td>

                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-900 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                          <MapPin className="w-3 h-3 text-red-700" />
                          <span>{family.nativePlace}</span>
                        </span>
                      </td>

                      <td className="py-3 px-4 font-mono font-bold text-stone-700 whitespace-nowrap">
                        {memberList.length || family.membersCount || 1}
                      </td>

                      <td className="py-3 px-4 font-mono text-xs text-stone-600 whitespace-nowrap">
                        {isLoggedIn ? (
                          family.phone
                        ) : (
                          <span className="text-[11px] text-stone-400 italic font-sans">
                            {lang === 'gu' ? '🔒 લોગિન જરૂરી' : '🔒 Login to view'}
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            family.status === 'Approved'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-amber-100 text-amber-900 border border-amber-300'
                          }`}
                        >
                          {family.status === 'Approved' ? t.statusApproved : t.statusPending}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          {isCommitteeMember && family.status === 'Pending' && allowedToEdit && (
                            <button
                              onClick={() => approveHouseholdRecord(currentUser, family.id)}
                              className="px-2 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-[11px] cursor-pointer"
                              title="Approve Record"
                            >
                              Approve
                            </button>
                          )}
                          {allowedToEdit && (
                            <button
                              onClick={() => handleOpenEditForm(family)}
                              className="p-1.5 text-stone-600 hover:text-red-900 hover:bg-stone-200 rounded-lg cursor-pointer"
                              title={t.vastiPatrakEditRecord}
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                          )}
                          {isCommitteeMember && allowedToEdit && (
                            <button
                              onClick={() => handleDelete(family.id)}
                              className="p-1.5 text-stone-400 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                              title={t.vastiPatrakDeleteRecord}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredHouseholds.length === 0 && (
            <div className="text-center py-14 space-y-2">
              <Users className="w-10 h-10 text-stone-300 mx-auto" />
              <h3 className="text-sm font-bold text-stone-700">{t.vastiPatrakNoRecords}</h3>
            </div>
          )}

          {/* Pagination Controls */}
          {filteredHouseholds.length > 0 && (
            <div className="p-4 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-stone-600 font-mono">
                {lang === 'gu'
                  ? `કુલ ${filteredHouseholds.length} માંથી ${startIndex + 1}–${Math.min(startIndex + pageSize, filteredHouseholds.length)}`
                  : `Showing ${startIndex + 1}–${Math.min(startIndex + pageSize, filteredHouseholds.length)} of ${filteredHouseholds.length}`}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-100 disabled:opacity-40 flex items-center gap-1 cursor-pointer font-semibold"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'પાછળ' : 'Prev'}</span>
                </button>
                <span className="px-3 py-1.5 font-mono font-bold text-red-950">
                  {lang === 'gu' ? `પાનું ${safePage} / ${totalPages}` : `Page ${safePage} / ${totalPages}`}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-100 disabled:opacity-40 flex items-center gap-1 cursor-pointer font-semibold"
                >
                  <span>{lang === 'gu' ? 'આગળ' : 'Next'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* VIEW DETAILS POPUP MODAL */}
      {viewingFamily && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-amber-400">
            <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 text-amber-200 p-5 flex items-center justify-between sticky top-0 z-10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300">
                  Family Record #{viewingFamily.id}
                </span>
                <h2 className="text-lg sm:text-xl font-black text-white font-cinzel">
                  {viewingFamily.headName} {viewingFamily.headNameGuj ? `(${viewingFamily.headNameGuj})` : ''}
                </h2>
              </div>
              <button
                onClick={() => setViewingFamily(null)}
                className="p-1.5 rounded-xl bg-red-900/70 text-amber-200 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-xs sm:text-sm">
              {/* Head Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-amber-50/60 p-4 rounded-2xl border border-amber-200">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-red-800 shrink-0" />
                  <span><strong>Native Village:</strong> {viewingFamily.nativePlace}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-red-800 shrink-0" />
                  <span className="font-mono"><strong>Mobile:</strong> +91 {viewingFamily.phone}</span>
                </div>
                {viewingFamily.bloodGroup && (
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-700 shrink-0" />
                    <span><strong>Blood Group:</strong> {viewingFamily.bloodGroup}</span>
                  </div>
                )}
                {viewingFamily.profession && (
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-stone-600 shrink-0" />
                    <span><strong>Profession:</strong> {viewingFamily.profession}</span>
                  </div>
                )}
                {viewingFamily.email && (
                  <div className="flex items-center gap-2 sm:col-span-2">
                    <Mail className="w-4 h-4 text-stone-600 shrink-0" />
                    <span><strong>Email:</strong> {viewingFamily.email}</span>
                  </div>
                )}
                {viewingFamily.address && (
                  <div className="flex items-start gap-2 sm:col-span-2">
                    <Home className="w-4 h-4 text-stone-600 shrink-0 mt-0.5" />
                    <span><strong>Address:</strong> {viewingFamily.address}</span>
                  </div>
                )}
              </div>

              {/* All Family Members */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-red-950 uppercase tracking-wider font-cinzel border-b border-amber-200 pb-1.5">
                  {lang === 'gu' ? `કુટુંબના બધા સભ્યો (${(viewingFamily.members || []).length})` : `All Family Members (${(viewingFamily.members || []).length})`}
                </h3>
                {(viewingFamily.members || []).length === 0 ? (
                  <p className="text-xs text-stone-500 italic">No additional family members recorded.</p>
                ) : (
                  <div className="overflow-x-auto border border-stone-200 rounded-xl">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-stone-100 text-stone-700 font-bold">
                        <tr>
                          <th className="py-2 px-3">#</th>
                          <th className="py-2 px-3">Name</th>
                          <th className="py-2 px-3">Relation</th>
                          <th className="py-2 px-3">Age / Gender</th>
                          <th className="py-2 px-3">Blood</th>
                          <th className="py-2 px-3">Education / Work</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {(viewingFamily.members || []).map((m, idx) => (
                          <tr key={idx} className="hover:bg-amber-50/40">
                            <td className="py-2 px-3 font-mono text-stone-500">{idx + 1}</td>
                            <td className="py-2 px-3 font-bold text-stone-900">{m.name}</td>
                            <td className="py-2 px-3 text-stone-700">{m.relation || '-'}</td>
                            <td className="py-2 px-3 text-stone-600">{m.age || '-'} {m.gender ? `• ${m.gender}` : ''}</td>
                            <td className="py-2 px-3 font-bold text-red-800">{m.bloodGroup || '-'}</td>
                            <td className="py-2 px-3 text-stone-600">{[m.education, m.occupation].filter(Boolean).join(' / ') || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-end gap-2">
              {canEditHousehold(currentUser, viewingFamily) && (
                <button
                  type="button"
                  onClick={() => {
                    const target = viewingFamily;
                    setViewingFamily(null);
                    handleOpenEditForm(target);
                  }}
                  className="px-4 py-2 bg-red-900 hover:bg-red-800 text-amber-200 font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'માહિતી / સભ્યો ઉમેરો' : 'Edit / Add Family Members'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setViewingFamily(null)}
                className="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold text-xs rounded-xl cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Custom Sections for Vasti Patrak Page */}
      <PageCustomSections page="vasti-patrak" />

      {/* Vasti Patrak Submission / Edit Modal */}
      <VastiPatrakFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        initialData={formInitialData}
      />
    </div>
  );
}
