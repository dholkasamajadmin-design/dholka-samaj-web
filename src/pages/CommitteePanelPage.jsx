import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Award, 
  CalendarPlus, 
  Newspaper, 
  HeartHandshake, 
  ShieldCheck, 
  Lock, 
  CheckCircle, 
  Clock, 
  Edit3, 
  Trash2, 
  Plus, 
  Search, 
  X, 
  Save, 
  Crown, 
  AlertCircle,
  FileSpreadsheet,
  ToggleLeft,
  ToggleRight,
  UserPlus,
  Eye,
  LogIn
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { nativeVillages, bloodGroups, professions } from '../data/mockData';
import VastiPatrakFormModal from '../components/VastiPatrakFormModal';
import FeesPassesReportsPanel from '../components/FeesPassesReportsPanel';

export default function CommitteePanelPage() {
  const { lang, t } = useLanguage();
  const { 
    households, 
    committeeMembers, 
    news, 
    events, 
    donations,
    approveHouseholdRecord,
    deleteHouseholdRecord,
    addCommittee,
    updateCommittee,
    toggleCommittee,
    deleteCommittee,
    publishNews,
    updateNewsItem,
    deleteNewsItem,
    createEvent,
    updateEventItem,
    deleteEventItem
  } = useData();

  const { currentUser, isAdmin, isCommitteeMember, setShowAuthModal } = useAuth();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'vasti-patrak' | 'committee' | 'news' | 'events' | 'donations'

  // Vasti Patrak states
  const [vpSearch, setVpSearch] = useState('');
  const [vpStatusFilter, setVpStatusFilter] = useState('All');
  const [editingHousehold, setEditingHousehold] = useState(null);
  const [isVpModalOpen, setIsVpModalOpen] = useState(false);

  // Committee form states
  const [isCommitteeModalOpen, setIsCommitteeModalOpen] = useState(false);
  const [editingCommitteeMember, setEditingCommitteeMember] = useState(null);
  const [committeeFormData, setCommitteeFormData] = useState({
    name: '',
    nameGuj: '',
    role: 'Executive Member',
    roleGuj: 'કારોબારી સભ્ય',
    phone: '',
    email: '',
    nativePlace: 'Dholka',
    nativePlaceGuj: 'ધોળકા',
    bio: '',
    photo: '',
    section: 'Executive Committee',
    status: 'active'
  });

  // News form states
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
  const [editingNews, setEditingNews] = useState(null);
  const [newsFormData, setNewsFormData] = useState({
    title: '',
    titleGuj: '',
    category: 'General',
    content: '',
    contentGuj: '',
    publishDate: new Date().toISOString().split('T')[0],
    isPublished: true
  });

  // Events form states
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [eventFormData, setEventFormData] = useState({
    title: '',
    titleGuj: '',
    dateString: '',
    dayString: 'Sunday',
    timeString: '4:00 PM',
    venue: '',
    venueGuj: '',
    description: '',
    category: 'Cultural',
    status: 'upcoming'
  });

  // Access Control Guard
  if (!isCommitteeMember) {
    return (
      <div className="flex-1 bg-mandala py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl border-2 border-amber-400 text-center space-y-5">
          <div className="w-16 h-16 bg-red-100 text-red-900 rounded-2xl flex items-center justify-center mx-auto border border-red-200">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-stone-900 font-cinzel">
              Committee Access Required
            </h2>
            <p className="text-xs text-stone-600 mt-2 leading-relaxed">
              {t.cpUnauthorized}
            </p>
          </div>
          <button
            onClick={() => setShowAuthModal(true)}
            className="w-full py-3 bg-red-900 hover:bg-red-800 text-amber-200 font-bold text-xs rounded-xl shadow-md border border-amber-400 flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogIn className="w-4 h-4 text-amber-300" />
            <span>Login as Committee Member</span>
          </button>
        </div>
      </div>
    );
  }

  // --- Calculations ---
  const pendingVpCount = households.filter(h => h.status === 'Pending').length;
  const approvedVpCount = households.filter(h => h.status === 'Approved').length;
  const totalDonationsAmount = donations.reduce((sum, d) => sum + Number(d.amount), 0);

  // --- Handlers: Committee Member ---
  const handleOpenAddCommittee = () => {
    setEditingCommitteeMember(null);
    setCommitteeFormData({
      name: '',
      nameGuj: '',
      role: 'Executive Member',
      roleGuj: 'કારોબારી સભ્ય',
      phone: '',
      email: '',
      nativePlace: 'Dholka',
      nativePlaceGuj: 'ધોળકા',
      bio: '',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
      section: 'Executive Committee',
      status: 'active'
    });
    setIsCommitteeModalOpen(true);
  };

  const handleOpenEditCommittee = (member) => {
    setEditingCommitteeMember(member);
    setCommitteeFormData({ ...member });
    setIsCommitteeModalOpen(true);
  };

  const handleSaveCommittee = (e) => {
    e.preventDefault();
    if (editingCommitteeMember) {
      updateCommittee(editingCommitteeMember.id, committeeFormData);
    } else {
      addCommittee(committeeFormData);
    }
    setIsCommitteeModalOpen(false);
  };

  // --- Handlers: News ---
  const handleOpenAddNews = () => {
    setEditingNews(null);
    setNewsFormData({
      title: '',
      titleGuj: '',
      category: 'General',
      content: '',
      contentGuj: '',
      publishDate: new Date().toISOString().split('T')[0],
      isPublished: true
    });
    setIsNewsModalOpen(true);
  };

  const handleOpenEditNews = (item) => {
    setEditingNews(item);
    setNewsFormData({ ...item });
    setIsNewsModalOpen(true);
  };

  const handleSaveNews = (e) => {
    e.preventDefault();
    if (editingNews) {
      updateNewsItem(currentUser, editingNews.id, newsFormData);
    } else {
      publishNews(currentUser, newsFormData);
    }
    setIsNewsModalOpen(false);
  };

  // --- Handlers: Events ---
  const handleOpenAddEvent = () => {
    setEditingEvent(null);
    setEventFormData({
      title: '',
      titleGuj: '',
      dateString: '15/12/2026',
      dayString: 'Sunday',
      timeString: '4:00 PM',
      venue: 'Samaj Bhavan, Ahmedabad',
      venueGuj: 'સમાજ ભવન, અમદાવાદ',
      description: '',
      category: 'Cultural',
      status: 'upcoming'
    });
    setIsEventModalOpen(true);
  };

  const handleOpenEditEvent = (evt) => {
    setEditingEvent(evt);
    setEventFormData({ ...evt });
    setIsEventModalOpen(true);
  };

  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (editingEvent) {
      updateEventItem(currentUser, editingEvent.id, eventFormData);
    } else {
      createEvent(currentUser, eventFormData);
    }
    setIsEventModalOpen(false);
  };

  // --- CSV Export Handler for Vasti Patrak ---
  const handleExportCSV = () => {
    const headerRow = "ID,Head Name,Native Place,Phone,Ahmedabad Address,Status,Registered Date,Members Count";
    const rows = households.map(h => 
      `"${h.id}","${h.headName}","${h.nativePlace}","${h.phone}","${(h.address || '').replace(/"/g, '""')}","${h.status}","${h.registeredDate}","${h.membersCount || (h.members || []).length}"`
    );
    const csvContent = [headerRow, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Dholka_Samaj_Vasti_Patrak_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 bg-mandala py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Banner */}
        <div className="glass-panel-dark text-amber-200 p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-amber-400/50 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-red-950 via-red-900 to-amber-950">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-amber-400 text-red-950 px-3 py-1 rounded-full text-xs font-black shadow">
              <Crown className="w-4 h-4 text-red-950" />
              <span>Full Committee Governance Rights</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-cinzel">
              {t.cpTitle}
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 max-w-xl font-sans">
              Welcome, <strong>{currentUser.name}</strong>. Manage community census, dynamic committee roster, news, events, and fund records.
            </p>
          </div>

          <Link
            to="/admin"
            className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm shadow-xl flex items-center gap-2 cursor-pointer border border-white transition-transform hover:scale-105 shrink-0"
          >
            <Crown className="w-4 h-4 text-red-950" />
            <span>{lang === 'gu' ? 'ફુલ સાઇટ એડમિન પેનલ ખોલો (/admin)' : 'Full Site Admin Panel (/admin)'}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-red-950 text-xs font-bold shadow flex items-center gap-1.5 cursor-pointer border border-white"
            >
              <FileSpreadsheet className="w-4 h-4 text-red-950" />
              <span>{t.cpExportExcel}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Navigation Strip */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-2 shadow-lg border border-amber-200 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-red-900 text-amber-200 shadow border border-amber-400'
                : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>{t.cpTabOverview}</span>
          </button>

          <button
            onClick={() => setActiveTab('vasti-patrak')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'vasti-patrak'
                ? 'bg-red-900 text-amber-200 shadow border border-amber-400'
                : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>{t.cpTabVastiPatrak}</span>
            {pendingVpCount > 0 && (
              <span className="bg-amber-400 text-red-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                {pendingVpCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('committee')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'committee'
                ? 'bg-red-900 text-amber-200 shadow border border-amber-400'
                : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>{t.cpTabCommittee} ({committeeMembers.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'news'
                ? 'bg-red-900 text-amber-200 shadow border border-amber-400'
                : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>{t.cpTabNews} ({news.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'events'
                ? 'bg-red-900 text-amber-200 shadow border border-amber-400'
                : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <CalendarPlus className="w-4 h-4" />
            <span>{t.cpTabEvents} ({events.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('fees')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'fees'
                ? 'bg-red-900 text-amber-200 shadow border border-amber-400'
                : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{lang === 'gu' ? 'ફી, પાસ અને રિપોર્ટ્સ' : 'Fees, Passes & Reports'}</span>
          </button>

          <button
            onClick={() => setActiveTab('donations')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'donations'
                ? 'bg-red-900 text-amber-200 shadow border border-amber-400'
                : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <HeartHandshake className="w-4 h-4" />
            <span>{t.cpTabDonations} ({donations.length})</span>
          </button>
        </div>

        {/* TAB 1: OVERVIEW & STATS */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-5 rounded-2xl border-2 border-stone-200 shadow-md">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
                  Total Vasti Patrak Records
                </span>
                <span className="text-3xl font-black text-red-950 font-mono block mt-1">
                  {households.length}
                </span>
                <span className="text-xs text-amber-700 font-bold block mt-1">
                  {pendingVpCount} Pending Approval • {approvedVpCount} Approved
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border-2 border-stone-200 shadow-md">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
                  Dynamic Committee Members
                </span>
                <span className="text-3xl font-black text-red-950 font-mono block mt-1">
                  {committeeMembers.length}
                </span>
                <span className="text-xs text-emerald-700 font-semibold block mt-1">
                  Active Leadership Roster
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border-2 border-stone-200 shadow-md">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
                  Published Bulletins & Events
                </span>
                <span className="text-3xl font-black text-red-950 font-mono block mt-1">
                  {news.length + events.length}
                </span>
                <span className="text-xs text-stone-500 block mt-1">
                  {news.length} News • {events.length} Events
                </span>
              </div>

              <div className="bg-white p-5 rounded-2xl border-2 border-stone-200 shadow-md">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
                  Total Community Funds
                </span>
                <span className="text-3xl font-black text-emerald-900 font-mono block mt-1">
                  ₹{totalDonationsAmount.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-stone-500 block mt-1">
                  {donations.length} Recorded contributions
                </span>
              </div>
            </div>

            {/* Quick Action Shortcuts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div
                onClick={() => setActiveTab('vasti-patrak')}
                className="p-5 rounded-2xl bg-amber-50 border border-amber-300 hover:border-red-700 cursor-pointer transition-all space-y-2 shadow-sm"
              >
                <Users className="w-6 h-6 text-red-900" />
                <h3 className="text-sm font-bold text-stone-900">Review Vasti Patrak Records</h3>
                <p className="text-xs text-stone-600">Review member submissions, verify details, or update family records.</p>
              </div>

              <div
                onClick={() => setActiveTab('committee')}
                className="p-5 rounded-2xl bg-amber-50 border border-amber-300 hover:border-red-700 cursor-pointer transition-all space-y-2 shadow-sm"
              >
                <Award className="w-6 h-6 text-red-900" />
                <h3 className="text-sm font-bold text-stone-900">Manage Committee Members</h3>
                <p className="text-xs text-stone-600">Add new members, edit contact numbers, or deactivate terms dynamically.</p>
              </div>

              <div
                onClick={() => setActiveTab('news')}
                className="p-5 rounded-2xl bg-amber-50 border border-amber-300 hover:border-red-700 cursor-pointer transition-all space-y-2 shadow-sm"
              >
                <Newspaper className="w-6 h-6 text-red-900" />
                <h3 className="text-sm font-bold text-stone-900">Publish Announcements</h3>
                <p className="text-xs text-stone-600">Broadcast circulars, festival notices, and student award alerts.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: VASTI PATRAK MANAGEMENT */}
        {activeTab === 'vasti-patrak' && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-stone-200 space-y-5">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-red-950 font-cinzel">
                  Household Records Directory ({households.length})
                </h2>
                <span className="text-xs text-stone-500">
                  Full administrative permissions to approve, edit, or delete any member's record
                </span>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <input
                  type="text"
                  placeholder="Search by name or phone..."
                  value={vpSearch}
                  onChange={(e) => setVpSearch(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-stone-300 text-xs w-full sm:w-48"
                />

                <select
                  value={vpStatusFilter}
                  onChange={(e) => setVpStatusFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-stone-300 text-xs bg-white"
                >
                  <option value="All">All Statuses</option>
                  <option value="Approved">Approved Only</option>
                  <option value="Pending">Pending Only</option>
                </select>

                <button
                  onClick={() => {
                    setEditingHousehold(null);
                    setIsVpModalOpen(true);
                  }}
                  className="px-3 py-1.5 bg-red-900 text-amber-200 rounded-xl text-xs font-bold shadow flex items-center gap-1 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Household</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-red-950 text-amber-300 border-b border-amber-400 uppercase font-mono text-[11px]">
                  <tr>
                    <th className="py-3 px-3">ID</th>
                    <th className="py-3 px-3">Head Name</th>
                    <th className="py-3 px-3">Native</th>
                    <th className="py-3 px-3">Phone</th>
                    <th className="py-3 px-3">Members</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {households
                    .filter((h) => {
                      const matchSearch = (h.headName || '').toLowerCase().includes(vpSearch.toLowerCase()) || (h.phone || '').includes(vpSearch);
                      const matchStatus = vpStatusFilter === 'All' || h.status === vpStatusFilter;
                      return matchSearch && matchStatus;
                    })
                    .map((h) => (
                      <tr key={h.id} className="hover:bg-amber-50/40">
                        <td className="py-3 px-3 font-mono font-bold text-red-950">{h.id}</td>
                        <td className="py-3 px-3">
                          <strong className="text-stone-900 block">{h.headName}</strong>
                          <span className="text-[10px] text-stone-500 font-sans line-clamp-1">{h.address}</span>
                        </td>
                        <td className="py-3 px-3">{h.nativePlace}</td>
                        <td className="py-3 px-3 font-mono">{h.phone}</td>
                        <td className="py-3 px-3 font-bold text-center">{h.membersCount || (h.members || []).length}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              h.status === 'Approved'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            {h.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            {h.status === 'Pending' && (
                              <button
                                onClick={() => approveHouseholdRecord(currentUser, h.id)}
                                className="px-2 py-1 bg-emerald-700 text-white rounded text-xs font-bold hover:bg-emerald-800 cursor-pointer"
                                title="Approve"
                              >
                                Approve
                              </button>
                            )}
                            <button
                              onClick={() => {
                                setEditingHousehold(h);
                                setIsVpModalOpen(true);
                              }}
                              className="p-1.5 text-stone-600 hover:text-red-900 hover:bg-stone-100 rounded cursor-pointer"
                              title="Edit"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm("Are you sure you want to delete this household record?")) {
                                  deleteHouseholdRecord(currentUser, h.id);
                                }
                              }}
                              className="p-1.5 text-stone-400 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: DYNAMIC COMMITTEE MEMBERS MANAGEMENT */}
        {activeTab === 'committee' && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-stone-200 space-y-5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-red-950 font-cinzel">
                  Dynamic Committee Members Roster ({committeeMembers.length})
                </h2>
                <span className="text-xs text-stone-500">
                  Add, update, or deactivate members. Not limited to 12. Permissions update dynamically.
                </span>
              </div>

              {isAdmin ? (
                <button
                  onClick={handleOpenAddCommittee}
                  className="px-4 py-2 bg-red-900 hover:bg-red-800 text-amber-200 rounded-xl text-xs font-bold shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-amber-300" />
                  <span>{t.cpAddCommitteeBtn}</span>
                </button>
              ) : (
                <span className="px-3 py-1.5 bg-amber-50 text-amber-900 border border-amber-300 rounded-xl text-[11px] font-bold">
                  {lang === 'gu' ? '🔒 ફક્ત એડમિન (/admin) સમિતિ સભ્યો બદલી શકે છે' : '🔒 Only Admin (/admin) can edit Committee Roster'}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {committeeMembers.map((member) => (
                <div
                  key={member.id}
                  className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-3 ${
                    member.status === 'active'
                      ? 'bg-white border-stone-200 hover:border-amber-400'
                      : 'bg-stone-50 border-stone-200 opacity-60'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-red-950">{member.id}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          member.status === 'active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-stone-200 text-stone-600'
                        }`}
                      >
                        {member.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <img
                        src={member.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80"}
                        alt={member.name}
                        className="w-12 h-12 rounded-full object-cover border border-amber-400"
                      />
                      <div>
                        <strong className="text-sm font-bold text-stone-900 block">{member.name}</strong>
                        <span className="text-xs text-red-900 font-semibold block">{member.role}</span>
                        <span className="text-[11px] text-stone-500">Native: {member.nativePlace}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="font-mono text-stone-600 font-semibold">{member.phone}</span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => toggleCommittee(member.id)}
                        className={`px-2 py-1 rounded text-xs font-bold cursor-pointer ${
                          member.status === 'active'
                            ? 'bg-stone-200 hover:bg-stone-300 text-stone-800'
                            : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        }`}
                      >
                        {member.status === 'active' ? t.cpDeactivateMember : t.cpActivateMember}
                      </button>

                      <button
                        onClick={() => handleOpenEditCommittee(member)}
                        className="p-1.5 text-stone-600 hover:text-red-900 hover:bg-stone-100 rounded cursor-pointer"
                        title="Edit"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm("Delete this committee member?")) {
                            deleteCommittee(member.id);
                          }
                        }}
                        className="p-1.5 text-stone-400 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: NEWS MANAGEMENT */}
        {activeTab === 'news' && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-stone-200 space-y-5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-red-950 font-cinzel">
                  News & Announcements Management ({news.length})
                </h2>
                <span className="text-xs text-stone-500">
                  Publish notices, circulars, and updates to the public website
                </span>
              </div>

              <button
                onClick={handleOpenAddNews}
                className="px-4 py-2 bg-red-900 hover:bg-red-800 text-amber-200 rounded-xl text-xs font-bold shadow flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>+ Add Announcement</span>
              </button>
            </div>

            <div className="space-y-3">
              {news.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-stone-200 hover:border-amber-400 bg-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-red-950">{item.id}</span>
                      <span className="bg-red-50 text-red-900 font-bold px-2 py-0.5 rounded text-[10px]">
                        {item.category}
                      </span>
                      <span className="text-stone-400">{item.publishDate}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          item.isPublished ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'
                        }`}
                      >
                        {item.isPublished ? 'PUBLISHED' : 'DRAFT'}
                      </span>
                    </div>
                    <strong className="text-sm font-bold text-stone-900 block">{item.title}</strong>
                    <p className="text-xs text-stone-600 line-clamp-1">{item.content}</p>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <button
                      onClick={() => updateNewsItem(currentUser, item.id, { isPublished: !item.isPublished })}
                      className="px-2.5 py-1 text-xs font-semibold rounded bg-stone-100 hover:bg-stone-200"
                    >
                      {item.isPublished ? "Unpublish" : "Publish"}
                    </button>
                    <button
                      onClick={() => handleOpenEditNews(item)}
                      className="p-1.5 text-stone-600 hover:text-red-900 rounded"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm("Delete this notice?")) {
                          deleteNewsItem(currentUser, item.id);
                        }
                      }}
                      className="p-1.5 text-stone-400 hover:text-red-700 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: EVENTS MANAGEMENT */}
        {activeTab === 'events' && (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-stone-200 space-y-5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-red-950 font-cinzel">
                  Events & Functions Management ({events.length})
                </h2>
                <span className="text-xs text-stone-500">
                  Add, update, and manage community gatherings and mark them completed
                </span>
              </div>

              <button
                onClick={handleOpenAddEvent}
                className="px-4 py-2 bg-red-900 hover:bg-red-800 text-amber-200 rounded-xl text-xs font-bold shadow flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-300" />
                <span>+ Add Event</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {events.map((evt) => (
                <div
                  key={evt.id}
                  className="p-5 rounded-2xl border border-stone-200 bg-white shadow-sm flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-red-950">{evt.id}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          evt.status === 'upcoming' ? 'bg-amber-100 text-amber-900' : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {evt.status.toUpperCase()}
                      </span>
                    </div>
                    <strong className="text-base font-bold text-stone-900 block">{evt.title}</strong>
                    <div className="text-xs text-stone-500">
                      {evt.dateString} • {evt.timeString} • {evt.venue}
                    </div>
                    <p className="text-xs text-stone-600 line-clamp-2">{evt.description}</p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                    <button
                      onClick={() => updateEventItem(currentUser, evt.id, {
                        status: evt.status === 'upcoming' ? 'completed' : 'upcoming'
                      })}
                      className="px-2.5 py-1 text-xs font-semibold rounded bg-stone-100 hover:bg-stone-200"
                    >
                      {evt.status === 'upcoming' ? "Mark Completed" : "Mark Upcoming"}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEditEvent(evt)}
                        className="p-1.5 text-stone-600 hover:text-red-900 rounded"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm("Delete this event?")) {
                            deleteEventItem(currentUser, evt.id);
                          }
                        }}
                        className="p-1.5 text-stone-400 hover:text-red-700 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5B: FEES, PASSES & REPORTS */}
        {activeTab === 'fees' && (
          <FeesPassesReportsPanel />
        )}

        {/* TAB 6: DONATIONS, SHABHAY FEES & PASS REPORTS */}
        {activeTab === 'donations' && (
          <div className="space-y-6">
            <FeesPassesReportsPanel />
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-stone-200 space-y-5">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-red-950 font-cinzel">
                  Community Donations Log ({donations.length})
                </h2>
                <span className="text-xs text-stone-500">
                  Total Contributions Recorded: ₹{totalDonationsAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-red-950 text-amber-300 uppercase font-mono text-[11px]">
                  <tr>
                    <th className="py-3 px-3">Receipt #</th>
                    <th className="py-3 px-3">Donor Name</th>
                    <th className="py-3 px-3">Native</th>
                    <th className="py-3 px-3">Fund Category</th>
                    <th className="py-3 px-3 text-right">Amount (₹)</th>
                    <th className="py-3 px-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {donations.map((d) => (
                    <tr key={d.id} className="hover:bg-amber-50/40">
                      <td className="py-3 px-3 font-mono text-stone-500">{d.receiptNo}</td>
                      <td className="py-3 px-3 font-bold text-stone-900">{d.donorName}</td>
                      <td className="py-3 px-3">{d.nativePlace}</td>
                      <td className="py-3 px-3 text-red-950 font-medium">{d.fundCategory}</td>
                      <td className="py-3 px-3 font-mono font-bold text-right">₹{Number(d.amount).toLocaleString('en-IN')}</td>
                      <td className="py-3 px-3 text-stone-500">{d.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          </div>
        )}
      </div>

      {/* MODAL 1: Edit/Submit Vasti Patrak for any Household */}
      <VastiPatrakFormModal
        isOpen={isVpModalOpen}
        onClose={() => {
          setIsVpModalOpen(false);
          setEditingHousehold(null);
        }}
        initialData={editingHousehold}
      />

      {/* MODAL 2: Add/Edit Committee Member */}
      {isCommitteeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-amber-400">
            <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 text-amber-200 p-5 flex items-center justify-between border-b border-amber-500/40">
              <h3 className="text-base font-bold text-white">
                {editingCommitteeMember ? "Edit Committee Member" : "Add New Committee Member"}
              </h3>
              <button
                onClick={() => setIsCommitteeModalOpen(false)}
                className="text-stone-300 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCommittee} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name (English) *</label>
                  <input
                    type="text"
                    required
                    value={committeeFormData.name}
                    onChange={(e) => setCommitteeFormData({ ...committeeFormData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">નામ (ગુજરાતી)</label>
                  <input
                    type="text"
                    value={committeeFormData.nameGuj}
                    onChange={(e) => setCommitteeFormData({ ...committeeFormData, nameGuj: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-gujarati"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Designation / Role *</label>
                  <input
                    type="text"
                    required
                    value={committeeFormData.role}
                    onChange={(e) => setCommitteeFormData({ ...committeeFormData, role: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">હોદ્દો (ગુજરાતી)</label>
                  <input
                    type="text"
                    value={committeeFormData.roleGuj}
                    onChange={(e) => setCommitteeFormData({ ...committeeFormData, roleGuj: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-gujarati"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Mobile Phone *</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={committeeFormData.phone}
                    onChange={(e) => setCommitteeFormData({ ...committeeFormData, phone: e.target.value.replace(/[^0-9]/g, '') })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Native Place</label>
                  <select
                    value={committeeFormData.nativePlace}
                    onChange={(e) => setCommitteeFormData({ ...committeeFormData, nativePlace: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-white"
                  >
                    {nativeVillages.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Photo URL</label>
                <input
                  type="text"
                  value={committeeFormData.photo}
                  onChange={(e) => setCommitteeFormData({ ...committeeFormData, photo: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Bio / Profile Notes</label>
                <textarea
                  rows={2}
                  value={committeeFormData.bio}
                  onChange={(e) => setCommitteeFormData({ ...committeeFormData, bio: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                ></textarea>
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCommitteeModalOpen(false)}
                  className="px-4 py-2 border rounded-xl text-xs text-stone-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-red-900 text-amber-200 rounded-xl text-xs font-bold shadow"
                >
                  Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Add/Edit News */}
      {isNewsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-amber-400">
            <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 text-amber-200 p-5 flex items-center justify-between border-b border-amber-500/40">
              <h3 className="text-base font-bold text-white">
                {editingNews ? "Edit Announcement" : "Publish New Announcement"}
              </h3>
              <button
                onClick={() => setIsNewsModalOpen(false)}
                className="text-stone-300 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNews} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Title (English) *</label>
                <input
                  type="text"
                  required
                  value={newsFormData.title}
                  onChange={(e) => setNewsFormData({ ...newsFormData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Title (Gujarati)</label>
                <input
                  type="text"
                  value={newsFormData.titleGuj}
                  onChange={(e) => setNewsFormData({ ...newsFormData, titleGuj: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-gujarati"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
                  <select
                    value={newsFormData.category}
                    onChange={(e) => setNewsFormData({ ...newsFormData, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs bg-white"
                  >
                    <option value="General">General</option>
                    <option value="Achievement">Achievement</option>
                    <option value="Notice">Notice</option>
                    <option value="Obituary">Obituary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Publish Date</label>
                  <input
                    type="date"
                    value={newsFormData.publishDate}
                    onChange={(e) => setNewsFormData({ ...newsFormData, publishDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Content (English) *</label>
                <textarea
                  required
                  rows={3}
                  value={newsFormData.content}
                  onChange={(e) => setNewsFormData({ ...newsFormData, content: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Content (Gujarati)</label>
                <textarea
                  rows={3}
                  value={newsFormData.contentGuj}
                  onChange={(e) => setNewsFormData({ ...newsFormData, contentGuj: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-gujarati"
                ></textarea>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="pubCheck"
                  checked={newsFormData.isPublished}
                  onChange={(e) => setNewsFormData({ ...newsFormData, isPublished: e.target.checked })}
                />
                <label htmlFor="pubCheck" className="text-xs font-semibold text-stone-700">
                  Publish to website immediately
                </label>
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewsModalOpen(false)}
                  className="px-4 py-2 border rounded-xl text-xs text-stone-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-red-900 text-amber-200 rounded-xl text-xs font-bold shadow"
                >
                  Save Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: Add/Edit Event */}
      {isEventModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-amber-400">
            <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 text-amber-200 p-5 flex items-center justify-between border-b border-amber-500/40">
              <h3 className="text-base font-bold text-white">
                {editingEvent ? "Edit Event" : "Create New Function"}
              </h3>
              <button
                onClick={() => setIsEventModalOpen(false)}
                className="text-stone-300 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEvent} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  value={eventFormData.title}
                  onChange={(e) => setEventFormData({ ...eventFormData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Date</label>
                  <input
                    type="text"
                    placeholder="DD/MM/YYYY"
                    value={eventFormData.dateString}
                    onChange={(e) => setEventFormData({ ...eventFormData, dateString: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-xl border border-stone-300 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Day</label>
                  <input
                    type="text"
                    value={eventFormData.dayString}
                    onChange={(e) => setEventFormData({ ...eventFormData, dayString: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-xl border border-stone-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Time</label>
                  <input
                    type="text"
                    value={eventFormData.timeString}
                    onChange={(e) => setEventFormData({ ...eventFormData, timeString: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-xl border border-stone-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Venue Address *</label>
                <input
                  type="text"
                  required
                  value={eventFormData.venue}
                  onChange={(e) => setEventFormData({ ...eventFormData, venue: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={eventFormData.description}
                  onChange={(e) => setEventFormData({ ...eventFormData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs"
                ></textarea>
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEventModalOpen(false)}
                  className="px-4 py-2 border rounded-xl text-xs text-stone-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-red-900 text-amber-200 rounded-xl text-xs font-bold shadow"
                >
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
