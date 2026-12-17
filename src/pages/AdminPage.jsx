import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Award, 
  CalendarPlus, 
  Newspaper, 
  QrCode, 
  Settings, 
  FileText, 
  Image as ImageIcon, 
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
  EyeOff,
  LogIn, 
  Upload, 
  Mail, 
  KeyRound, 
  RefreshCw, 
  ExternalLink, 
  Check, 
  Copy, 
  Sliders, 
  History, 
  HeartHandshake,
  Download,
  Layers,
  ArrowUp,
  ArrowDown,
  UserCheck,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { nativeVillages, bloodGroups, professions } from '../data/mockData';
import FeesPassesReportsPanel from '../components/FeesPassesReportsPanel';

export default function AdminPage() {
  const { lang, t } = useLanguage();
  const { 
    committeeMembers, 
    households, 
    news, 
    events, 
    donations,
    vpSchema,
    updateVpSchema,
    donationSettings,
    updateDonationConfig,
    websiteSettings,
    updateWebsiteConfig,
    siteSections,
    updateSiteSections,
    saveSingleSection,
    removeSiteSection,
    mediaItems,
    uploadMedia,
    deleteMedia,
    auditLogs,
    adminConfig,
    changeAdminEmail,
    updateSingleAdminProfile,
    addCommittee,
    updateCommittee,
    toggleCommittee,
    deleteCommittee,
    publishNews,
    updateNewsItem,
    deleteNewsItem,
    createEvent,
    updateEventItem,
    deleteEventItem,
    saveHouseholdRecord,
    approveHouseholdRecord,
    deleteHouseholdRecord,
    showToast
  } = useData();

  const { currentUser, isAdmin, sendAdminEmailOtp, verifyAdminEmailOtp, logout } = useAuth();

  // Active Admin Module Tab
  // 'overview' | 'committee' | 'events' | 'news' | 'media' | 'schema' | 'submissions' | 'donations' | 'settings'
  const [activeTab, setActiveTab] = useState('overview');

  // Admin Login gate states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginOtp, setLoginOtp] = useState('');
  const [loginStep, setLoginStep] = useState('INPUT'); // 'INPUT' | 'VERIFY'
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [devOtpNotice, setDevOtpNotice] = useState(null);
  const [cooldown, setCooldown] = useState(0);

  // Committee modal states
  const [isCommitteeModalOpen, setIsCommitteeModalOpen] = useState(false);
  const [editingCommittee, setEditingCommittee] = useState(null);
  const [committeeForm, setCommitteeForm] = useState({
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
  const [committeeSearch, setCommitteeSearch] = useState('');

  // Events modal states
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [eventForm, setEventForm] = useState({
    title: '',
    titleGuj: '',
    dateString: '',
    dayString: 'Sunday',
    timeString: '4:00 PM',
    venue: '',
    venueGuj: '',
    description: '',
    category: 'Cultural',
    bannerUrl: '',
    status: 'upcoming',
    isPublished: true,
    requiresPass: true
  });

  // News modal states
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
  const [editingNews, setEditingNews] = useState(null);
  const [newsForm, setNewsForm] = useState({
    title: '',
    titleGuj: '',
    category: 'General',
    content: '',
    contentGuj: '',
    publishDate: new Date().toISOString().split('T')[0],
    imageUrl: '',
    isPublished: true,
    showOnHome: true
  });

  // Media upload modal states
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [mediaForm, setMediaForm] = useState({
    title: '',
    category: 'gallery',
    url: ''
  });
  const [mediaPreview, setMediaPreview] = useState(null);

  // Vasti Patrak Schema Builder state
  const [schemaEdit, setSchemaEdit] = useState(JSON.parse(JSON.stringify(vpSchema || {})));
  const [isSchemaPreviewOpen, setIsSchemaPreviewOpen] = useState(false);
  const [isAddFieldModalOpen, setIsAddFieldModalOpen] = useState(false);
  const [fieldTarget, setFieldTarget] = useState('head'); // 'head' | 'member'
  const [newFieldForm, setNewFieldForm] = useState({
    name: '',
    labelEn: '',
    labelGu: '',
    type: 'text',
    required: false,
    optionsString: '',
    placeholder: ''
  });

  // Vasti Patrak Submissions states
  const [submissionSearch, setSubmissionSearch] = useState('');
  const [submissionStatusFilter, setSubmissionStatusFilter] = useState('All');
  const [inspectingHousehold, setInspectingHousehold] = useState(null);

  // Donation Settings form state
  const [donationForm, setDonationForm] = useState(JSON.parse(JSON.stringify(donationSettings || {})));
  const [qrPreview, setQrPreview] = useState(donationSettings?.qrImageUrl || '');

  // Website Settings form state
  const [websiteForm, setWebsiteForm] = useState(JSON.parse(JSON.stringify(websiteSettings || {})));
  const [adminProfileForm, setAdminProfileForm] = useState({
    adminName: adminConfig?.adminName || 'Samaj Administrator',
    adminNameGuj: adminConfig?.adminNameGuj || 'સમાજ સંચાલક (એડમિન)',
    adminRoleTitle: adminConfig?.adminRoleTitle || 'Site Administrator',
    adminEmail: adminConfig?.adminEmail || 'dholkasamaj.admin@gmail.com',
    backupAdminEmail: adminConfig?.backupAdminEmail || 'pateldevangi0316@gmail.com'
  });

  // Dynamic Site Sections Builder state
  const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);
  const [sectionForm, setSectionForm] = useState({
    id: null,
    kind: 'custom',
    page: 'home',
    enabled: true,
    layout: 'text-image',
    theme: 'light',
    badgeEn: '',
    badgeGu: '',
    titleEn: '',
    titleGu: '',
    subtitleEn: '',
    subtitleGu: '',
    contentEn: '',
    contentGu: '',
    imageUrl: '',
    buttonTextEn: '',
    buttonTextGu: '',
    buttonLink: '',
    maxItems: 4,
    cards: []
  });
  const [newVillageForm, setNewVillageForm] = useState({ en: '', gu: '' });

  // Sync forms when context data reloads
  useEffect(() => {
    if (websiteSettings) {
      setWebsiteForm(JSON.parse(JSON.stringify(websiteSettings)));
    }
  }, [websiteSettings]);

  useEffect(() => {
    if (adminConfig) {
      setAdminProfileForm({
        adminName: adminConfig.adminName || 'Samaj Administrator',
        adminNameGuj: adminConfig.adminNameGuj || 'સમાજ સંચાલક (એડમિન)',
        adminRoleTitle: adminConfig.adminRoleTitle || 'Site Administrator',
        adminEmail: adminConfig.adminEmail || 'dholkasamaj.admin@gmail.com',
        backupAdminEmail: adminConfig.backupAdminEmail || 'pateldevangi0316@gmail.com'
      });
    }
  }, [adminConfig]);

  // ==========================================
  // AUTHENTICATION GATE (IF NOT ADMIN)
  // ==========================================

  const handleAdminRequestOtp = (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    const res = sendAdminEmailOtp(loginEmail);
    setLoginLoading(false);

    if (res.success) {
      setLoginStep('VERIFY');
      setCooldown(60);
      setDevOtpNotice(res.otpCode);
      setLoginOtp(res.otpCode || '');
    } else {
      setLoginError(res.message);
    }
  };

  const handleAdminVerifyOtp = (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    const res = verifyAdminEmailOtp(loginEmail, loginOtp);
    setLoginLoading(false);

    if (!res.success) {
      setLoginError(res.message);
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-stone-900 border-2 border-amber-500/60 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="text-center space-y-3 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 via-red-600 to-amber-500 p-0.5 mx-auto shadow-xl flex items-center justify-center">
              <div className="w-full h-full bg-stone-900 rounded-[14px] flex items-center justify-center">
                <Lock className="w-8 h-8 text-amber-400" />
              </div>
            </div>
            <span className="text-[11px] uppercase tracking-widest font-bold text-amber-400 block font-mono">
              Centralized Administrator Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white font-cinzel">
              Admin Authentication
            </h1>
            <p className="text-xs text-stone-400 font-sans leading-relaxed">
              Login strictly requires the registered Samaj Administrator email address. No phone number or SMS is utilized.
            </p>
          </div>

          {loginError && (
            <div className="mb-6 p-4 bg-red-950/80 border border-red-500/60 rounded-xl text-red-200 text-xs flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div className="leading-relaxed font-sans">{loginError}</div>
            </div>
          )}

          {loginStep === 'INPUT' ? (
            <form onSubmit={handleAdminRequestOtp} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">
                  Administrator Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Enter authorized administrator email"
                    className="w-full pl-11 pr-4 py-3 bg-stone-800/90 border border-stone-700 focus:border-amber-400 rounded-xl text-sm font-medium text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-all font-mono"
                    required
                  />
                </div>
                <span className="text-[11px] text-stone-400 block mt-2">
                  Enter the email assigned to your site&apos;s designated single administrator.
                </span>
              </div>

              <div className="p-3 bg-stone-800/60 border border-stone-700/60 rounded-xl text-xs text-stone-300 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Security Enforcement</span>
                </div>
                <p className="text-[11px] text-stone-400">
                  Unregistered emails are rejected by backend security policies. Public self-registration is strictly disallowed.
                </p>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-black text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer border border-amber-300 disabled:opacity-50"
              >
                <span>{loginLoading ? "Processing..." : "Send Email OTP"}</span>
                <Clock className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleAdminVerifyOtp} className="space-y-5">
              <div className="p-3.5 bg-amber-950/40 border border-amber-500/40 rounded-xl text-xs space-y-1">
                <div className="flex items-center justify-between text-amber-300 font-bold">
                  <span>6-Digit Verification Code Sent</span>
                  <span className="bg-red-900/90 px-2 py-0.5 rounded text-[10px] text-red-200">5-Min Expiry</span>
                </div>
                <p className="text-[11px] text-stone-300">
                  Destination: <strong className="text-white font-mono">{loginEmail}</strong>
                </p>
              </div>

              {devOtpNotice && (
                <div className="p-3 bg-stone-800/80 border border-amber-400/40 rounded-xl text-xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-amber-400 block">
                    Development Email Delivery Telemetry
                  </span>
                  <p className="text-[11px] text-stone-300">
                    Generated OTP Code: <strong className="text-amber-300 font-mono text-sm tracking-widest">{devOtpNotice}</strong>
                  </p>
                  <p className="text-[10px] text-stone-400">
                    SMTP environment variables (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS) can be set in production.
                  </p>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-2">
                  Enter 6-Digit OTP
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    maxLength={6}
                    value={loginOtp}
                    onChange={(e) => setLoginOtp(e.target.value.replace(/[^0-9]/g, ''))}
                    placeholder="Enter 6-digit OTP"
                    className="w-full pl-11 pr-4 py-3 bg-stone-800 border border-stone-700 focus:border-amber-400 rounded-xl text-center text-lg font-mono font-black tracking-widest text-white focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                    autoFocus
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setLoginStep('INPUT');
                    setLoginError('');
                  }}
                  className="text-stone-400 hover:text-white underline cursor-pointer"
                >
                  Change Email
                </button>
                <button
                  type="button"
                  onClick={handleAdminRequestOtp}
                  disabled={cooldown > 0}
                  className="text-amber-400 hover:text-amber-300 font-semibold cursor-pointer disabled:text-stone-500"
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend Code"}
                </button>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-black text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer border border-emerald-400 disabled:opacity-50"
              >
                <CheckCircle className="w-4 h-4" />
                <span>{loginLoading ? "Verifying..." : "Verify & Unlock Admin Panel"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ==========================================
  // ADMIN DASHBOARD MAIN PANEL
  // ==========================================

  // Overview stats
  const activeCommitteeCount = committeeMembers.filter(m => m.status === 'active').length;
  const pendingSubmissionsCount = households.filter(h => h.status === 'Pending').length;
  const approvedSubmissionsCount = households.filter(h => h.status === 'Approved').length;
  const totalFunds = donations.reduce((sum, d) => sum + Number(d.amount), 0);

  // File Upload helper (FileReader to Base64)
  const handleFileUpload = (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'].includes(file.type)) {
      showToast("Invalid file format. Please upload JPG, PNG, WebP or SVG.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast("File size exceeds 2 MB limit. Please select a smaller image.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      callback(event.target.result, file.name, (file.size / 1024).toFixed(1) + " KB");
    };
    reader.readAsDataURL(file);
  };

  // CSV Exporter for Vasti Patrak Submissions
  const exportSubmissionsCsv = () => {
    const headers = ["ID", "Head Name", "Head Name (Guj)", "Native Village", "Phone", "Email", "Address", "Blood Group", "Profession", "Status", "Registered Date", "Total Members"];
    const rows = households.map(h => [
      h.id,
      `"${h.headName || ''}"`,
      `"${h.headNameGuj || ''}"`,
      `"${h.nativePlace || ''}"`,
      `"${h.phone || ''}"`,
      `"${h.email || ''}"`,
      `"${(h.address || '').replace(/"/g, '""')}"`,
      h.bloodGroup || '',
      `"${h.profession || ''}"`,
      h.status || 'Pending',
      h.registeredDate || '',
      (h.members || []).length
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Dholka_Samaj_Vasti_Patrak_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Vasti Patrak submissions exported to CSV!");
  };

  return (
    <div className="flex-1 bg-stone-900 text-stone-100 min-h-screen py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-red-950 via-stone-900 to-amber-950 p-6 rounded-3xl border-2 border-amber-500/50 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 to-red-600 p-0.5 shadow-xl flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-stone-900 rounded-[14px] flex items-center justify-center">
                <Crown className="w-7 h-7 text-amber-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 bg-red-900/80 px-2 py-0.5 rounded border border-amber-500/30 font-mono">
                  Super Administrator Portal
                </span>
                <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Live Database Connected
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-white font-cinzel">
                Centralized Samaj Control Panel
              </h1>
              <span className="text-xs text-stone-300 font-sans">
                Logged in as: <strong className="text-amber-300 font-mono">{currentUser.email}</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSchemaPreviewOpen(true)}
              className="px-4 py-2.5 bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold text-xs rounded-xl border border-stone-700 flex items-center gap-1.5 cursor-pointer shadow transition-all"
            >
              <Eye className="w-4 h-4 text-amber-400" />
              <span>Preview Form</span>
            </button>
            <button
              onClick={logout}
              className="px-4 py-2.5 bg-red-950 hover:bg-red-900 text-red-200 font-bold text-xs rounded-xl border border-red-800 flex items-center gap-1.5 cursor-pointer shadow transition-all"
            >
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-stone-800/80 backdrop-blur-md p-1.5 rounded-2xl border border-stone-700/80 shadow-md flex items-center gap-1 overflow-x-auto scrollbar-none">
          {[
            { id: 'overview', label: lang === 'gu' ? 'ડેશબોર્ડ' : 'Dashboard', icon: LayoutDashboard },
            { id: 'sections', label: lang === 'gu' ? `પેજ વિભાગો (${(siteSections || []).length})` : `Page Sections (${(siteSections || []).length})`, icon: Layers },
            { id: 'committee', label: lang === 'gu' ? `સમિતિ (${committeeMembers.length})` : `Committee (${committeeMembers.length})`, icon: Award },
            { id: 'events', label: lang === 'gu' ? `ઇવેન્ટ્સ (${events.length})` : `Events (${events.length})`, icon: CalendarPlus },
            { id: 'news', label: lang === 'gu' ? `સમાચાર (${news.length})` : `News (${news.length})`, icon: Newspaper },
            { id: 'media', label: lang === 'gu' ? `મીડિયા (${mediaItems.length})` : `Media (${mediaItems.length})`, icon: ImageIcon },
            { id: 'schema', label: lang === 'gu' ? `ફોર્મ બિલ્ડર (v${vpSchema?.version || 1})` : `Form Builder (v${vpSchema?.version || 1})`, icon: Sliders },
            { id: 'submissions', label: lang === 'gu' ? `વસ્તી પત્રક (${households.length})` : `Vasti Patrak (${households.length})`, icon: FileText },
            { id: 'fees', label: lang === 'gu' ? 'ફી, પાસ અને રિપોર્ટ્સ' : 'Fees & Reports', icon: FileSpreadsheet },
            { id: 'donations', label: lang === 'gu' ? 'દાન અને QR' : 'Donations & QR', icon: QrCode },
            { id: 'settings', label: lang === 'gu' ? 'સાઇટ અને એડમિન સેટઅપ' : 'Site & Admin Setup', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  active 
                    ? 'bg-gradient-to-r from-red-900 to-amber-900 text-amber-200 shadow-lg border border-amber-500/50' 
                    : 'text-stone-300 hover:text-white hover:bg-stone-700/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-amber-400' : 'text-stone-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: DASHBOARD OVERVIEW & AUDIT LOGS */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              <div className="bg-stone-800/90 border border-stone-700/80 p-4 rounded-2xl shadow">
                <span className="text-[10px] uppercase font-bold text-stone-400 block font-mono">Households</span>
                <span className="text-2xl font-black text-amber-300 font-mono block mt-1">{households.length}</span>
                <span className="text-[10px] text-emerald-400 font-semibold">{approvedSubmissionsCount} Approved • {pendingSubmissionsCount} Pending</span>
              </div>
              <div className="bg-stone-800/90 border border-stone-700/80 p-4 rounded-2xl shadow">
                <span className="text-[10px] uppercase font-bold text-stone-400 block font-mono">Committee</span>
                <span className="text-2xl font-black text-amber-300 font-mono block mt-1">{committeeMembers.length}</span>
                <span className="text-[10px] text-emerald-400 font-semibold">{activeCommitteeCount} Active</span>
              </div>
              <div className="bg-stone-800/90 border border-stone-700/80 p-4 rounded-2xl shadow">
                <span className="text-[10px] uppercase font-bold text-stone-400 block font-mono">Events</span>
                <span className="text-2xl font-black text-amber-300 font-mono block mt-1">{events.length}</span>
                <span className="text-[10px] text-amber-200 font-semibold">{events.filter(e => e.status === 'upcoming').length} Upcoming</span>
              </div>
              <div className="bg-stone-800/90 border border-stone-700/80 p-4 rounded-2xl shadow">
                <span className="text-[10px] uppercase font-bold text-stone-400 block font-mono">Announcements</span>
                <span className="text-2xl font-black text-amber-300 font-mono block mt-1">{news.length}</span>
                <span className="text-[10px] text-emerald-400 font-semibold">{news.filter(n => n.isPublished).length} Published</span>
              </div>
              <div className="bg-stone-800/90 border border-stone-700/80 p-4 rounded-2xl shadow">
                <span className="text-[10px] uppercase font-bold text-stone-400 block font-mono">Funds Raised</span>
                <span className="text-2xl font-black text-emerald-400 font-mono block mt-1">₹{(totalFunds / 100000).toFixed(1)}L</span>
                <span className="text-[10px] text-stone-300 font-semibold">{donations.length} Contributions</span>
              </div>
              <div className="bg-stone-800/90 border border-stone-700/80 p-4 rounded-2xl shadow">
                <span className="text-[10px] uppercase font-bold text-stone-400 block font-mono">Schema Version</span>
                <span className="text-2xl font-black text-amber-400 font-mono block mt-1">v{vpSchema?.version || 1}</span>
                <span className="text-[10px] text-stone-300 font-semibold">Max Members: {vpSchema?.maxFamilyMembers || 6}</span>
              </div>
            </div>

          </div>
        )}

        {/* TAB 1B: PAGE SECTIONS & CUSTOM CONTENT BUILDER */}
        {activeTab === 'sections' && (
          <div className="space-y-6">
            {/* Top Action Bar */}
            <div className="bg-stone-800/90 border border-stone-700/80 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-black text-white font-cinzel">
                    Website Sections & Custom Content Builder
                  </h3>
                </div>
                <p className="text-xs text-stone-400 mt-1">
                  Show/hide built-in sections, reorder homepage flow, edit section texts, or add your own custom sections to any page.
                </p>
              </div>
              <button
                onClick={() => {
                  setSectionForm({
                    id: null,
                    kind: 'custom',
                    page: 'home',
                    enabled: true,
                    layout: 'text-image',
                    theme: 'light',
                    badgeEn: '',
                    badgeGu: '',
                    titleEn: '',
                    titleGu: '',
                    subtitleEn: '',
                    subtitleGu: '',
                    contentEn: '',
                    contentGu: '',
                    imageUrl: '',
                    buttonTextEn: '',
                    buttonTextGu: '',
                    buttonLink: '',
                    maxItems: 4,
                    cards: []
                  });
                  setIsSectionModalOpen(true);
                }}
                className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-stone-950 font-black text-xs rounded-xl shadow flex items-center gap-2 cursor-pointer border border-amber-300 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Custom Section</span>
              </button>
            </div>

            {/* Home Page Sections Order & Visibility */}
            <div className="bg-stone-800/90 border border-stone-700/80 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-stone-700 pb-3">
                <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider font-mono">
                  Home Page Sections (Active Order & Visibility)
                </h4>
                <span className="text-[11px] text-stone-400">
                  Changes reflect immediately on the public Home page
                </span>
              </div>

              <div className="space-y-2.5">
                {(() => {
                  const homeSections = [...(siteSections || [])]
                    .filter(s => (s.page || 'home') === 'home')
                    .sort((a, b) => (a.order || 999) - (b.order || 999));

                  const moveHomeSection = (index, direction) => {
                    const targetIndex = index + direction;
                    if (targetIndex < 0 || targetIndex >= homeSections.length) return;
                    const reordered = [...homeSections];
                    const [moved] = reordered.splice(index, 1);
                    reordered.splice(targetIndex, 0, moved);
                    const updatedHome = reordered.map((s, idx) => ({ ...s, order: idx + 1 }));
                    const otherSections = (siteSections || []).filter(s => (s.page || 'home') !== 'home');
                    updateSiteSections(currentUser, [...updatedHome, ...otherSections]);
                  };

                  return homeSections.map((sec, idx) => (
                    <div
                      key={sec.id}
                      className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                        sec.enabled !== false
                          ? 'bg-stone-900/90 border-stone-700'
                          : 'bg-stone-950/60 border-stone-800 opacity-65'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col gap-1">
                          <button
                            type="button"
                            onClick={() => moveHomeSection(idx, -1)}
                            disabled={idx === 0}
                            className="p-1 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded disabled:opacity-30 cursor-pointer"
                            title="Move Up"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveHomeSection(idx, 1)}
                            disabled={idx === homeSections.length - 1}
                            className="p-1 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded disabled:opacity-30 cursor-pointer"
                            title="Move Down"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono bg-stone-800 text-amber-300 px-2 py-0.5 rounded">
                              #{idx + 1}
                            </span>
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                              sec.kind === 'custom'
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                                : 'bg-stone-800 text-stone-300 border border-stone-700'
                            }`}>
                              {sec.kind === 'custom' ? `Custom • ${sec.layout || 'text-image'}` : 'Built-in Section'}
                            </span>
                            <strong className="text-sm text-white">
                              {sec.titleEn || sec.name}
                            </strong>
                            {(sec.titleGu || sec.nameGuj) && (
                              <span className="text-xs text-stone-400 font-gujarati">
                                ({sec.titleGu || sec.nameGuj})
                              </span>
                            )}
                          </div>
                          {sec.subtitleEn && (
                            <p className="text-[11px] text-stone-400 mt-1 line-clamp-1">{sec.subtitleEn}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (siteSections || []).map(item =>
                              item.id === sec.id ? { ...item, enabled: item.enabled === false } : item
                            );
                            updateSiteSections(currentUser, updated);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 cursor-pointer border ${
                            sec.enabled !== false
                              ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50'
                              : 'bg-stone-800 text-stone-400 border-stone-700'
                          }`}
                        >
                          {sec.enabled !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          <span>{sec.enabled !== false ? 'Visible' : 'Hidden'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const prefill = {
                              layout: 'text-image',
                              theme: 'light',
                              cards: [],
                              maxItems: 4,
                              ...sec
                            };
                            if (sec.id === 'hero') {
                              prefill.contentEn = sec.contentEn || websiteSettings?.heroSubtitleEn || '';
                              prefill.contentGu = sec.contentGu || websiteSettings?.heroSubtitleGu || '';
                            } else if (sec.id === 'about') {
                              prefill.contentEn = sec.contentEn || websiteSettings?.aboutText1En || '';
                              prefill.contentGu = sec.contentGu || websiteSettings?.aboutText1Gu || '';
                              prefill.content2En = sec.content2En || websiteSettings?.aboutText2En || '';
                              prefill.content2Gu = sec.content2Gu || websiteSettings?.aboutText2Gu || '';
                              prefill.pillars = Array.isArray(websiteSettings?.pillars) ? websiteSettings.pillars : [];
                            }
                            setSectionForm(prefill);
                            setIsSectionModalOpen(true);
                          }}
                          className="p-2 bg-stone-800 hover:bg-stone-700 text-amber-300 rounded-xl cursor-pointer border border-stone-700"
                          title="Edit Section Content"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>

                        {sec.kind === 'custom' && (
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Delete custom section '${sec.titleEn || sec.id}'?`)) {
                                removeSiteSection(currentUser, sec.id);
                              }
                            }}
                            className="p-2 bg-red-950/70 hover:bg-red-900 text-red-300 rounded-xl cursor-pointer border border-red-800/60"
                            title="Delete Custom Section"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ));
                })()}
              </div>
            </div>

            {/* Inner Pages Custom Sections */}
            <div className="bg-stone-800/90 border border-stone-700/80 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-stone-700 pb-3">
                <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider font-mono">
                  Custom Sections on Other Pages (Committee, Events, News, Donations, Vasti Patrak)
                </h4>
              </div>

              {((siteSections || []).filter(s => s.kind === 'custom' && s.page !== 'home')).length === 0 ? (
                <div className="text-center py-8 bg-stone-900/60 rounded-2xl border border-dashed border-stone-700 text-xs text-stone-400">
                  No custom sections added to inner pages yet. Click <strong>"Add Custom Section"</strong> above and choose any target page!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(siteSections || [])
                    .filter(s => s.kind === 'custom' && s.page !== 'home')
                    .map((sec) => (
                      <div key={sec.id} className="p-4 bg-stone-900 border border-stone-700 rounded-2xl flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono">
                              Page: /{sec.page}
                            </span>
                            <span className="text-[10px] text-stone-400 font-mono">{sec.layout}</span>
                          </div>
                          <h5 className="text-sm font-bold text-white">{sec.titleEn || 'Untitled Section'}</h5>
                          <p className="text-[11px] text-stone-400 line-clamp-2 mt-1">{sec.contentEn || sec.subtitleEn}</p>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-800">
                          <button
                            onClick={() => {
                              const updated = (siteSections || []).map(item =>
                                item.id === sec.id ? { ...item, enabled: item.enabled === false } : item
                              );
                              updateSiteSections(currentUser, updated);
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                              sec.enabled !== false ? 'bg-emerald-950 text-emerald-300' : 'bg-stone-800 text-stone-400'
                            }`}
                          >
                            {sec.enabled !== false ? 'Visible' : 'Hidden'}
                          </button>
                          <button
                            onClick={() => {
                              setSectionForm({ layout: 'text-image', theme: 'light', cards: [], ...sec });
                              setIsSectionModalOpen(true);
                            }}
                            className="p-1.5 text-amber-300 hover:bg-stone-800 rounded-lg cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete section '${sec.titleEn}'?`)) {
                                removeSiteSection(currentUser, sec.id);
                              }
                            }}
                            className="p-1.5 text-red-400 hover:bg-red-950 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: COMMITTEE MEMBERS MANAGEMENT */}
        {activeTab === 'committee' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-stone-800/90 p-4 rounded-2xl border border-stone-700/80">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-3 text-stone-400" />
                <input
                  type="text"
                  placeholder="Search committee member..."
                  value={committeeSearch}
                  onChange={(e) => setCommitteeSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white placeholder-stone-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                onClick={() => {
                  setEditingCommittee(null);
                  setCommitteeForm({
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
                  setIsCommitteeModalOpen(true);
                }}
                className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-xs rounded-xl shadow flex items-center gap-2 cursor-pointer hover:from-amber-400 hover:to-amber-500 border border-amber-300"
              >
                <Plus className="w-4 h-4" />
                <span>Add Committee Member</span>
              </button>
            </div>

            {/* Committee Members Table */}
            <div className="bg-stone-800/90 border border-stone-700/80 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-300">
                  <thead className="bg-stone-900/90 text-amber-300 uppercase tracking-wider font-mono text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Member Name</th>
                      <th className="py-3 px-4">Designation</th>
                      <th className="py-3 px-4">Contact</th>
                      <th className="py-3 px-4">Native</th>
                      <th className="py-3 px-4">Status & Access</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-700/60">
                    {committeeMembers
                      .filter(m => 
                        m.name.toLowerCase().includes(committeeSearch.toLowerCase()) ||
                        m.role.toLowerCase().includes(committeeSearch.toLowerCase()) ||
                        m.phone.includes(committeeSearch)
                      )
                      .map((member) => (
                        <tr key={member.id} className="hover:bg-stone-700/30 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img 
                                src={member.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"} 
                                alt={member.name}
                                className="w-9 h-9 rounded-full object-cover border border-amber-500/40"
                              />
                              <div>
                                <span className="font-bold text-white block">{member.name}</span>
                                <span className="text-[11px] text-amber-300/80 font-gujarati">{member.nameGuj}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-semibold text-stone-200 block">{member.role}</span>
                            <span className="text-[10px] text-stone-400 font-gujarati">{member.roleGuj}</span>
                          </td>
                          <td className="py-3 px-4 font-mono text-stone-300">
                            <div>+91 {member.phone}</div>
                            {member.email && <div className="text-[10px] text-stone-400">{member.email}</div>}
                          </td>
                          <td className="py-3 px-4">
                            <span>{member.nativePlace}</span>
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => toggleCommittee(member.id)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                                member.status === 'active' 
                                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50' 
                                  : 'bg-red-950 text-red-300 border border-red-500/50'
                              }`}
                              title={member.status === 'active' ? "Click to deactivate (revokes committee access)" : "Click to activate committee access"}
                            >
                              <span className={`w-2 h-2 rounded-full ${member.status === 'active' ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
                              <span>{member.status === 'active' ? 'Active Access' : 'Deactivated'}</span>
                            </button>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => {
                                  setEditingCommittee(member);
                                  setCommitteeForm(member);
                                  setIsCommitteeModalOpen(true);
                                }}
                                className="p-1.5 text-amber-300 hover:text-white hover:bg-stone-700 rounded-lg cursor-pointer"
                                title="Edit Member"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Are you sure you want to remove ${member.name} from the committee? This will permanently revoke their committee privileges.`)) {
                                    deleteCommittee(member.id);
                                  }
                                }}
                                className="p-1.5 text-red-400 hover:text-red-200 hover:bg-red-950 rounded-lg cursor-pointer"
                                title="Delete Member"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: EVENTS & FUNCTIONS MANAGEMENT */}
        {activeTab === 'events' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-stone-800/90 p-4 rounded-2xl border border-stone-700/80">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                Community Events & Functions Registry
              </span>
              <button
                onClick={() => {
                  setEditingEvent(null);
                  setEventForm({
                    title: '',
                    titleGuj: '',
                    dateString: '27/12/2026',
                    dayString: 'Sunday',
                    timeString: '4:00 PM',
                    venue: 'Vasna Municipality Party Plot, B/H G.B. Shah College, New Vasna, Ahmedabad',
                    venueGuj: 'વાસણા મ્યુનિસિપલ પાર્ટી પ્લોટ, જી.બી. શાહ કોલેજ પાછળ, ન્યૂ વાસણા, અમદાવાદ',
                    description: '',
                    category: 'Cultural',
                    bannerUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
                    status: 'upcoming',
                    isPublished: true,
                    requiresPass: true
                  });
                  setIsEventModalOpen(true);
                }}
                className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-xs rounded-xl shadow flex items-center gap-2 cursor-pointer hover:from-amber-400 border border-amber-300"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Event</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {events.map((evt) => (
                <div key={evt.id} className="bg-stone-800/90 border border-stone-700/80 rounded-2xl overflow-hidden shadow-lg flex flex-col">
                  <div className="h-40 bg-stone-900 relative">
                    <img 
                      src={evt.bannerUrl || "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800"} 
                      alt={evt.title}
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute top-2 right-2 flex items-center gap-1.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        evt.status === 'upcoming' ? 'bg-amber-400 text-stone-950' : 'bg-stone-700 text-stone-300'
                      }`}>
                        {evt.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        evt.isPublished ? 'bg-emerald-900 text-emerald-200' : 'bg-red-900 text-red-200'
                      }`}>
                        {evt.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block font-mono">
                        {evt.dateString} • {evt.timeString}
                      </span>
                      <h4 className="text-base font-bold text-white mt-1 leading-tight">{evt.title}</h4>
                      <p className="text-[11px] text-stone-400 mt-1 line-clamp-2">{evt.description}</p>
                    </div>

                    <div className="pt-3 border-t border-stone-700 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-stone-300 font-medium truncate">📍 {evt.venue.split(',')[0]}</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => {
                              setEditingEvent(evt);
                              setEventForm({ requiresPass: true, ...evt });
                              setIsEventModalOpen(true);
                            }}
                            className="p-1.5 text-amber-300 hover:text-white hover:bg-stone-700 rounded-lg cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete event '${evt.title}'?`)) {
                                deleteEventItem(currentUser, evt.id);
                              }
                            }}
                            className="p-1.5 text-red-400 hover:text-red-200 hover:bg-red-950 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Admin-only Register Pass Mandatory Toggle */}
                      <button
                        type="button"
                        onClick={() => updateEventItem(currentUser, evt.id, { requiresPass: evt.requiresPass === false })}
                        className={`w-full py-1.5 px-3 rounded-xl text-[11px] font-bold flex items-center justify-between cursor-pointer border transition-colors ${
                          evt.requiresPass !== false
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 hover:bg-amber-500/30'
                            : 'bg-stone-900 text-stone-400 border-stone-700 hover:text-white'
                        }`}
                      >
                        <span>
                          {evt.requiresPass !== false ? '🎟️ Register Pass: ON (Mandatory)' : '🔓 Register Pass: OFF (Open Entry)'}
                        </span>
                        {evt.requiresPass !== false ? <ToggleRight className="w-4 h-4 text-amber-400" /> : <ToggleLeft className="w-4 h-4 text-stone-500" />}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: NEWS & ANNOUNCEMENTS */}
        {activeTab === 'news' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-stone-800/90 p-4 rounded-2xl border border-stone-700/80">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                News & Community Announcements
              </span>
              <button
                onClick={() => {
                  setEditingNews(null);
                  setNewsForm({
                    title: '',
                    titleGuj: '',
                    category: 'General',
                    content: '',
                    contentGuj: '',
                    publishDate: new Date().toISOString().split('T')[0],
                    imageUrl: '',
                    isPublished: true,
                    showOnHome: true
                  });
                  setIsNewsModalOpen(true);
                }}
                className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-xs rounded-xl shadow flex items-center gap-2 cursor-pointer hover:from-amber-400 border border-amber-300"
              >
                <Plus className="w-4 h-4" />
                <span>Post New Announcement</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {news.map((item) => (
                <div key={item.id} className="bg-stone-800/90 border border-stone-700/80 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/30">
                        {item.category}
                      </span>
                      <span className="text-stone-400">{item.publishDate}</span>
                    </div>
                    <h4 className="text-base font-bold text-white leading-snug">{item.title}</h4>
                    <p className="text-xs text-stone-300 line-clamp-3 leading-relaxed">{item.content}</p>
                  </div>

                  <div className="pt-3 border-t border-stone-700 flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      item.isPublished ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-stone-700 text-stone-400'
                    }`}>
                      {item.isPublished ? 'Published' : 'Hidden'}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setEditingNews(item);
                          setNewsForm(item);
                          setIsNewsModalOpen(true);
                        }}
                        className="p-1.5 text-amber-300 hover:text-white hover:bg-stone-700 rounded-lg cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete news item '${item.title}'?`)) {
                            deleteNewsItem(currentUser, item.id);
                          }
                        }}
                        className="p-1.5 text-red-400 hover:text-red-200 hover:bg-red-950 rounded-lg cursor-pointer"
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

        {/* TAB 5: MEDIA & GALLERY MANAGEMENT */}
        {activeTab === 'media' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-stone-800/90 p-4 rounded-2xl border border-stone-700/80">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                Community Image Store & Gallery
              </span>
              <button
                onClick={() => {
                  setMediaForm({ title: '', category: 'gallery', url: '' });
                  setMediaPreview(null);
                  setIsMediaModalOpen(true);
                }}
                className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-xs rounded-xl shadow flex items-center gap-2 cursor-pointer hover:from-amber-400 border border-amber-300"
              >
                <Upload className="w-4 h-4" />
                <span>Upload New Image</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {mediaItems.map((media) => (
                <div key={media.id} className="bg-stone-800/90 border border-stone-700/80 rounded-2xl overflow-hidden shadow-lg group">
                  <div className="h-44 bg-stone-950 relative overflow-hidden">
                    <img 
                      src={media.url} 
                      alt={media.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 left-2 bg-black/70 text-amber-300 text-[10px] font-mono px-2 py-0.5 rounded border border-amber-500/30">
                      {media.category}
                    </span>
                  </div>
                  <div className="p-3 space-y-2">
                    <span className="text-xs font-bold text-white block truncate">{media.title}</span>
                    <div className="flex items-center justify-between text-[10px] text-stone-400 pt-1 border-t border-stone-700 font-mono">
                      <span>{media.size || '350 KB'}</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(media.url);
                            showToast("Image link copied to clipboard!");
                          }}
                          className="p-1 text-stone-400 hover:text-amber-300 cursor-pointer"
                          title="Copy Image URL"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Remove image '${media.title}'?`)) {
                              deleteMedia(currentUser, media.id);
                            }
                          }}
                          className="p-1 text-red-400 hover:text-red-200 cursor-pointer"
                          title="Delete Image"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: VASTI PATRAK FORM BUILDER & VERSIONING */}
        {activeTab === 'schema' && (
          <div className="space-y-6">
            <div className="bg-stone-800/90 border border-stone-700/80 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-700 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-amber-400" />
                    <h3 className="text-lg font-black text-white font-cinzel">
                      Dynamic Vasti Patrak Form Schema Configurator
                    </h3>
                  </div>
                  <p className="text-xs text-stone-400 mt-1">
                    Control form fields, validation requirements, bilingual labels, and family member limits.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsSchemaPreviewOpen(true)}
                    className="px-3.5 py-2 bg-stone-700 hover:bg-stone-600 text-stone-100 font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shadow"
                  >
                    <Eye className="w-4 h-4 text-amber-300" />
                    <span>Preview Form</span>
                  </button>

                  <button
                    onClick={() => {
                      updateVpSchema(currentUser, schemaEdit);
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 text-white font-black text-xs rounded-xl shadow flex items-center gap-1.5 cursor-pointer border border-emerald-400"
                  >
                    <Save className="w-4 h-4" />
                    <span>Publish Schema (v{(schemaEdit.version || 1) + 1})</span>
                  </button>
                </div>
              </div>

              {/* Family Member Limit Constraints */}
              <div className="bg-stone-900/90 border border-amber-500/30 p-5 rounded-2xl space-y-3">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block font-mono">
                  Family Member Submission Limits
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-stone-300 mb-1">
                      Minimum Family Members per Submission
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={schemaEdit.minFamilyMembers || 1}
                      onChange={(e) => setSchemaEdit({ ...schemaEdit, minFamilyMembers: parseInt(e.target.value, 10) || 1 })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-stone-300 mb-1">
                      Maximum Family Members per Submission (Dynamic Constraint)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={schemaEdit.maxFamilyMembers || 6}
                      onChange={(e) => setSchemaEdit({ ...schemaEdit, maxFamilyMembers: parseInt(e.target.value, 10) || 6 })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-amber-400 font-bold text-amber-300"
                    />
                    <span className="text-[10px] text-stone-400 mt-1 block">
                      Currently set to {schemaEdit.maxFamilyMembers || 6}. Members will not be able to enter more than this configured count.
                    </span>
                  </div>
                </div>
              </div>

              {/* Head of Family Fields */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-amber-200 uppercase tracking-wider font-mono">
                    Head of Family (Main Record) Fields ({schemaEdit.headFields?.length || 0})
                  </h4>
                  <button
                    onClick={() => {
                      setFieldTarget('head');
                      setNewFieldForm({ name: '', labelEn: '', labelGu: '', type: 'text', required: false, optionsString: '', placeholder: '' });
                      setIsAddFieldModalOpen(true);
                    }}
                    className="px-3 py-1.5 bg-stone-700 hover:bg-stone-600 text-amber-300 font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Head Field</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {(schemaEdit.headFields || []).map((f, idx) => (
                    <div key={f.id || idx} className="p-3 bg-stone-900 border border-stone-700/80 rounded-xl flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded bg-stone-800 text-stone-400 font-mono flex items-center justify-center font-bold text-[10px]">
                          {idx + 1}
                        </span>
                        <div>
                          <span className="font-bold text-white">{f.labelEn}</span>
                          <span className="text-stone-400 ml-2 font-gujarati">({f.labelGu})</span>
                          <div className="text-[10px] text-stone-500 font-mono mt-0.5">
                            Key: {f.name} • Type: {f.type} • {f.required ? "Required" : "Optional"}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const updated = schemaEdit.headFields.map((item, i) => i === idx ? { ...item, required: !item.required } : item);
                            setSchemaEdit({ ...schemaEdit, headFields: updated });
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                            f.required ? 'bg-amber-400 text-stone-950' : 'bg-stone-800 text-stone-400 border border-stone-700'
                          }`}
                        >
                          {f.required ? 'Mandatory' : 'Optional'}
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Remove field '${f.labelEn}'?`)) {
                              const updated = schemaEdit.headFields.filter((_, i) => i !== idx);
                              setSchemaEdit({ ...schemaEdit, headFields: updated });
                            }
                          }}
                          className="p-1 text-red-400 hover:text-red-200 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Family Member Fields */}
              <div className="space-y-3 pt-4 border-t border-stone-700">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-amber-200 uppercase tracking-wider font-mono">
                    Per-Family Member Fields ({schemaEdit.memberFields?.length || 0})
                  </h4>
                  <button
                    onClick={() => {
                      setFieldTarget('member');
                      setNewFieldForm({ name: '', labelEn: '', labelGu: '', type: 'text', required: false, optionsString: '', placeholder: '' });
                      setIsAddFieldModalOpen(true);
                    }}
                    className="px-3 py-1.5 bg-stone-700 hover:bg-stone-600 text-amber-300 font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Member Field</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {(schemaEdit.memberFields || []).map((f, idx) => (
                    <div key={f.id || idx} className="p-3 bg-stone-900 border border-stone-700/80 rounded-xl flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded bg-stone-800 text-stone-400 font-mono flex items-center justify-center font-bold text-[10px]">
                          {idx + 1}
                        </span>
                        <div>
                          <span className="font-bold text-white">{f.labelEn}</span>
                          <span className="text-stone-400 ml-2 font-gujarati">({f.labelGu})</span>
                          <div className="text-[10px] text-stone-500 font-mono mt-0.5">
                            Key: {f.name} • Type: {f.type} • {f.required ? "Required" : "Optional"}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const updated = schemaEdit.memberFields.map((item, i) => i === idx ? { ...item, required: !item.required } : item);
                            setSchemaEdit({ ...schemaEdit, memberFields: updated });
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                            f.required ? 'bg-amber-400 text-stone-950' : 'bg-stone-800 text-stone-400 border border-stone-700'
                          }`}
                        >
                          {f.required ? 'Mandatory' : 'Optional'}
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Remove field '${f.labelEn}'?`)) {
                              const updated = schemaEdit.memberFields.filter((_, i) => i !== idx);
                              setSchemaEdit({ ...schemaEdit, memberFields: updated });
                            }
                          }}
                          className="p-1 text-red-400 hover:text-red-200 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: VASTI PATRAK SUBMISSIONS */}
        {activeTab === 'submissions' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-stone-800/90 p-4 rounded-2xl border border-stone-700/80">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-stone-400" />
                  <input
                    type="text"
                    placeholder="Search by head name, phone, ID..."
                    value={submissionSearch}
                    onChange={(e) => setSubmissionSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white placeholder-stone-500 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <select
                  value={submissionStatusFilter}
                  onChange={(e) => setSubmissionStatusFilter(e.target.value)}
                  className="bg-stone-900 border border-stone-700 text-stone-200 text-xs rounded-xl px-3 py-2 cursor-pointer focus:outline-none focus:border-amber-400"
                >
                  <option value="All">All Submissions</option>
                  <option value="Approved">Approved Only</option>
                  <option value="Pending">Pending Review</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={exportSubmissionsCsv}
                  className="px-3.5 py-2 bg-emerald-900/90 hover:bg-emerald-800 text-emerald-200 font-bold text-xs rounded-xl border border-emerald-500/50 flex items-center gap-1.5 cursor-pointer shadow"
                >
                  <Download className="w-4 h-4" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Submissions Table */}
            <div className="bg-stone-800/90 border border-stone-700/80 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-300">
                  <thead className="bg-stone-900/90 text-amber-300 uppercase tracking-wider font-mono text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Submission ID</th>
                      <th className="py-3 px-4">Head of Family</th>
                      <th className="py-3 px-4">Native Place</th>
                      <th className="py-3 px-4">Contact Phone</th>
                      <th className="py-3 px-4">Family Members</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-700/60">
                    {households
                      .filter(h => {
                        const matchesSearch = 
                          (h.headName || '').toLowerCase().includes(submissionSearch.toLowerCase()) ||
                          (h.phone || '').includes(submissionSearch) ||
                          (h.id || '').toLowerCase().includes(submissionSearch.toLowerCase());
                        const matchesStatus = submissionStatusFilter === 'All' || h.status === submissionStatusFilter;
                        return matchesSearch && matchesStatus;
                      })
                      .map((h) => (
                        <tr key={h.id} className="hover:bg-stone-700/30 transition-colors">
                          <td className="py-3 px-4 font-mono font-bold text-amber-300">
                            {h.id}
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-bold text-white block">{h.headName}</span>
                            <span className="text-[11px] text-stone-400 font-gujarati">{h.headNameGuj}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span>{h.nativePlace}</span>
                          </td>
                          <td className="py-3 px-4 font-mono text-stone-300">
                            +91 {h.phone}
                          </td>
                          <td className="py-3 px-4 font-bold text-amber-400 font-mono">
                            {(h.members || []).length} Members
                          </td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              h.status === 'Approved' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50' : 'bg-amber-950 text-amber-300 border border-amber-500/50'
                            }`}>
                              {h.status === 'Approved' ? '✓ Approved' : '⏳ Pending'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {h.status !== 'Approved' && (
                                <button
                                  onClick={() => approveHouseholdRecord(currentUser, h.id)}
                                  className="px-2 py-1 bg-emerald-900 hover:bg-emerald-800 text-emerald-200 text-[11px] font-bold rounded-lg cursor-pointer"
                                >
                                  Approve
                                </button>
                              )}
                              <button
                                onClick={() => setInspectingHousehold(h)}
                                className="p-1.5 text-stone-300 hover:text-white hover:bg-stone-700 rounded-lg cursor-pointer"
                                title="View Details"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Delete submission ${h.id} for ${h.headName}?`)) {
                                    deleteHouseholdRecord(currentUser, h.id);
                                  }
                                }}
                                className="p-1.5 text-red-400 hover:text-red-200 hover:bg-red-950 rounded-lg cursor-pointer"
                                title="Delete Record"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7B: SHABHAY FEES, PASSES & KAYAMI DAN REPORTS */}
        {activeTab === 'fees' && (
          <FeesPassesReportsPanel />
        )}

        {/* TAB 8: DONATION & QR SETTINGS */}
        {activeTab === 'donations' && (
          <div className="space-y-6">
            <div className="bg-stone-800/90 border border-stone-700/80 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-stone-700 pb-4">
                <div>
                  <h3 className="text-lg font-black text-white font-cinzel">
                    Dynamic Donation & Real QR Code Manager
                  </h3>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Upload community QR code image and update official banking and UPI instructions.
                  </p>
                </div>
                <button
                  onClick={() => updateDonationConfig(currentUser, donationForm)}
                  className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 text-white font-black text-xs rounded-xl shadow flex items-center gap-1.5 cursor-pointer border border-emerald-400"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Donation Settings</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* QR Code Upload container */}
                <div className="lg:col-span-5 bg-stone-900/90 border border-stone-700 rounded-2xl p-6 flex flex-col items-center text-center space-y-4">
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider font-mono">
                    Official Donation QR Code Image
                  </span>

                  <div className="w-56 h-56 bg-white p-3 rounded-2xl shadow-inner border-2 border-amber-400 flex items-center justify-center relative overflow-hidden">
                    {qrPreview || donationForm.qrImageUrl ? (
                      <img 
                        src={qrPreview || donationForm.qrImageUrl} 
                        alt="Community Donation QR" 
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-stone-400 space-y-2 p-4">
                        <QrCode className="w-16 h-16 text-stone-300" />
                        <span className="text-[11px] text-center font-sans">No real QR uploaded. Click below to upload image.</span>
                      </div>
                    )}
                  </div>

                  <label className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold text-xs rounded-xl border border-stone-600 cursor-pointer flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    <span>Upload Real QR Code Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, (dataUrl) => {
                        setQrPreview(dataUrl);
                        setDonationForm({ ...donationForm, qrImageUrl: dataUrl });
                      })}
                      className="hidden"
                    />
                  </label>
                  <span className="text-[10px] text-stone-400">
                    Supports JPG, PNG, WebP up to 2MB. This image will appear on the public donations page.
                  </span>
                </div>

                {/* Bank Details Inputs */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1">Beneficiary Name (English)</label>
                      <input
                        type="text"
                        value={donationForm.beneficiaryName || ''}
                        onChange={(e) => setDonationForm({ ...donationForm, beneficiaryName: e.target.value })}
                        className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1">Beneficiary Name (Gujarati)</label>
                      <input
                        type="text"
                        value={donationForm.beneficiaryNameGuj || ''}
                        onChange={(e) => setDonationForm({ ...donationForm, beneficiaryNameGuj: e.target.value })}
                        className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-gujarati"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1">UPI VPA / ID</label>
                      <input
                        type="text"
                        value={donationForm.upiId || ''}
                        onChange={(e) => setDonationForm({ ...donationForm, upiId: e.target.value })}
                        className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs font-mono text-amber-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1">Bank Name</label>
                      <input
                        type="text"
                        value={donationForm.bankName || ''}
                        onChange={(e) => setDonationForm({ ...donationForm, bankName: e.target.value })}
                        className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1">Account Number</label>
                      <input
                        type="text"
                        value={donationForm.accountNumber || ''}
                        onChange={(e) => setDonationForm({ ...donationForm, accountNumber: e.target.value })}
                        className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs font-mono text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1">IFSC Code</label>
                      <input
                        type="text"
                        value={donationForm.ifscCode || ''}
                        onChange={(e) => setDonationForm({ ...donationForm, ifscCode: e.target.value })}
                        className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs font-mono text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Donation Instructions (English)</label>
                    <textarea
                      rows={2}
                      value={donationForm.instructionsEn || ''}
                      onChange={(e) => setDonationForm({ ...donationForm, instructionsEn: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Donation Instructions (Gujarati)</label>
                    <textarea
                      rows={2}
                      value={donationForm.instructionsGu || ''}
                      onChange={(e) => setDonationForm({ ...donationForm, instructionsGu: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-gujarati"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: WEBSITE CONTENT, BRANDING & SINGLE ADMIN SETUP */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            {/* SINGLE SITE ADMINISTRATOR CARD */}
            <div className="bg-stone-800/90 border-2 border-amber-500/40 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-amber-500/20 text-amber-300 rounded-xl border border-amber-400/40">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-white font-cinzel">
                      Single Site Administrator (1 Dedicated Admin Person)
                    </h3>
                    <p className="text-xs text-stone-400">
                      Only this single designated person can log in to the Admin Panel via Email OTP and control the entire website.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm(`Save single site administrator profile for ${adminProfileForm.adminName} (${adminProfileForm.adminEmail})?`)) {
                      updateSingleAdminProfile(currentUser, adminProfileForm);
                    }
                  }}
                  className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs rounded-xl shadow flex items-center gap-1.5 cursor-pointer border border-amber-300 shrink-0"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Admin Person</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-300 mb-1">Admin Full Name (English)</label>
                  <input
                    type="text"
                    value={adminProfileForm.adminName || ''}
                    onChange={(e) => setAdminProfileForm({ ...adminProfileForm, adminName: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-300 mb-1">Admin Name (Gujarati)</label>
                  <input
                    type="text"
                    value={adminProfileForm.adminNameGuj || ''}
                    onChange={(e) => setAdminProfileForm({ ...adminProfileForm, adminNameGuj: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white font-gujarati"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-300 mb-1">Admin Designation</label>
                  <input
                    type="text"
                    value={adminProfileForm.adminRoleTitle || ''}
                    onChange={(e) => setAdminProfileForm({ ...adminProfileForm, adminRoleTitle: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-amber-300 mb-1">Primary Admin Email *</label>
                  <input
                    type="email"
                    value={adminProfileForm.adminEmail || ''}
                    onChange={(e) => setAdminProfileForm({ ...adminProfileForm, adminEmail: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-900 border border-amber-500/40 rounded-xl text-xs font-mono text-amber-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-emerald-300 mb-1">Backup Admin Email</label>
                  <input
                    type="email"
                    value={adminProfileForm.backupAdminEmail || ''}
                    onChange={(e) => setAdminProfileForm({ ...adminProfileForm, backupAdminEmail: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-900 border border-emerald-500/40 rounded-xl text-xs font-mono text-emerald-200"
                  />
                </div>
              </div>
            </div>

            {/* WEBSITE BRANDING, CONTENT, PILLARS & FOOTER SETTINGS */}
            <div className="bg-stone-800/90 border border-stone-700/80 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-700 pb-4">
                <div>
                  <h3 className="text-lg font-black text-white font-cinzel">
                    Complete Website Content, Logo, Pillars & Contact Setup
                  </h3>
                  <p className="text-xs text-stone-400 mt-0.5">
                    Customize every text, logo, pillar card, native village tag, footer text, and helpline across the entire website.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => updateWebsiteConfig(currentUser, websiteForm)}
                  className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 text-white font-black text-xs rounded-xl shadow flex items-center gap-1.5 cursor-pointer border border-emerald-400 shrink-0"
                >
                  <Save className="w-4 h-4" />
                  <span>Save All Website Settings</span>
                </button>
              </div>

              {/* Brand Identity & Logo Upload */}
              <div className="p-4 bg-stone-900/80 border border-stone-700 rounded-2xl space-y-4">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block font-mono">
                  1. Logo, Samaj Name & Header Identity
                </span>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src={websiteForm.logoUrl || '/logo.png'}
                    alt="Current Samaj Logo"
                    className="w-16 h-16 rounded-full object-cover border-2 border-amber-400 bg-white shrink-0"
                  />
                  <div className="flex-1 w-full space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl cursor-pointer inline-flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Custom Logo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, (dataUrl) => setWebsiteForm({ ...websiteForm, logoUrl: dataUrl }))}
                          className="hidden"
                        />
                      </label>
                      {websiteForm.logoUrl && (
                        <button
                          type="button"
                          onClick={() => setWebsiteForm({ ...websiteForm, logoUrl: '' })}
                          className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs rounded-xl cursor-pointer"
                        >
                          Restore Default Logo
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Samaj Name (English)</label>
                    <input
                      type="text"
                      value={websiteForm.samajNameEn || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, samajNameEn: e.target.value, heroTitleEn: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Samaj Name (Gujarati)</label>
                    <input
                      type="text"
                      value={websiteForm.samajNameGuj || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, samajNameGuj: e.target.value, heroTitleGu: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white font-gujarati"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Motto / Slogan (English)</label>
                    <input
                      type="text"
                      value={websiteForm.sloganEn || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, sloganEn: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Motto / Slogan (Gujarati)</label>
                    <input
                      type="text"
                      value={websiteForm.sloganGu || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, sloganGu: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white font-gujarati"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Top Ribbon Blessing / Motto</label>
                    <input
                      type="text"
                      value={websiteForm.headerMottoGu || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, headerMottoGu: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white font-gujarati"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Registration Number & Est. Year</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={websiteForm.regNumber || ''}
                        onChange={(e) => setWebsiteForm({ ...websiteForm, regNumber: e.target.value })}
                        placeholder="Reg. No."
                        className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs font-mono text-white"
                      />
                      <input
                        type="text"
                        value={websiteForm.estdYear || ''}
                        onChange={(e) => setWebsiteForm({ ...websiteForm, estdYear: e.target.value })}
                        placeholder="2012"
                        className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs font-mono text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Hero Pitch & About Samaj */}
              <div className="p-4 bg-stone-900/80 border border-stone-700 rounded-2xl space-y-4">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block font-mono">
                  2. Hero Subtitle & About Samaj Content
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Hero Subtitle (English)</label>
                    <textarea
                      rows={3}
                      value={websiteForm.heroSubtitleEn || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, heroSubtitleEn: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white leading-relaxed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Hero Subtitle (Gujarati)</label>
                    <textarea
                      rows={3}
                      value={websiteForm.heroSubtitleGu || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, heroSubtitleGu: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white font-gujarati leading-relaxed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">About Paragraph 1 (English)</label>
                    <textarea
                      rows={2}
                      value={websiteForm.aboutText1En || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, aboutText1En: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">About Paragraph 1 (Gujarati)</label>
                    <textarea
                      rows={2}
                      value={websiteForm.aboutText1Gu || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, aboutText1Gu: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white font-gujarati"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">About Paragraph 2 / Mission (English)</label>
                    <textarea
                      rows={2}
                      value={websiteForm.aboutText2En || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, aboutText2En: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">About Paragraph 2 / Mission (Gujarati)</label>
                    <textarea
                      rows={2}
                      value={websiteForm.aboutText2Gu || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, aboutText2Gu: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white font-gujarati"
                    />
                  </div>
                </div>

                {/* Editable Pillars */}
                <div className="pt-3 border-t border-stone-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-200">Samaj Key Pillars (Cards shown in About section)</span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...(websiteForm.pillars || []), {
                          id: `pil-${Date.now()}`,
                          icon: 'Sparkles',
                          titleEn: 'New Initiative',
                          titleGu: 'નવી પહેલ',
                          descEn: 'Description here',
                          descGu: 'વિગત અહીં લખો'
                        }];
                        setWebsiteForm({ ...websiteForm, pillars: next });
                      }}
                      className="px-2.5 py-1 bg-stone-700 hover:bg-stone-600 text-amber-300 text-[11px] font-bold rounded-lg flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Pillar</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {(websiteForm.pillars || []).map((pil, idx) => (
                      <div key={pil.id || idx} className="p-3 bg-stone-800/80 border border-stone-700 rounded-xl space-y-2 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <select
                            value={pil.icon || 'Activity'}
                            onChange={(e) => {
                              const next = websiteForm.pillars.map((p, i) => i === idx ? { ...p, icon: e.target.value } : p);
                              setWebsiteForm({ ...websiteForm, pillars: next });
                            }}
                            className="px-2 py-1 bg-stone-900 border border-stone-700 rounded text-[11px] text-amber-300"
                          >
                            <option value="Activity">Medical Icon</option>
                            <option value="BookOpen">Education Icon</option>
                            <option value="Building2">Building Icon</option>
                            <option value="Users">Community Icon</option>
                            <option value="Sparkles">Star Icon</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => {
                              const next = websiteForm.pillars.filter((_, i) => i !== idx);
                              setWebsiteForm({ ...websiteForm, pillars: next });
                            }}
                            className="text-red-400 hover:text-red-200 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="Title (EN)"
                            value={pil.titleEn || ''}
                            onChange={(e) => {
                              const next = websiteForm.pillars.map((p, i) => i === idx ? { ...p, titleEn: e.target.value } : p);
                              setWebsiteForm({ ...websiteForm, pillars: next });
                            }}
                            className="px-2 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-white"
                          />
                          <input
                            type="text"
                            placeholder="Title (GU)"
                            value={pil.titleGu || ''}
                            onChange={(e) => {
                              const next = websiteForm.pillars.map((p, i) => i === idx ? { ...p, titleGu: e.target.value } : p);
                              setWebsiteForm({ ...websiteForm, pillars: next });
                            }}
                            className="px-2 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-white font-gujarati"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="Desc (EN)"
                            value={pil.descEn || ''}
                            onChange={(e) => {
                              const next = websiteForm.pillars.map((p, i) => i === idx ? { ...p, descEn: e.target.value } : p);
                              setWebsiteForm({ ...websiteForm, pillars: next });
                            }}
                            className="px-2 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-300 text-[11px]"
                          />
                          <input
                            type="text"
                            placeholder="Desc (GU)"
                            value={pil.descGu || ''}
                            onChange={(e) => {
                              const next = websiteForm.pillars.map((p, i) => i === idx ? { ...p, descGu: e.target.value } : p);
                              setWebsiteForm({ ...websiteForm, pillars: next });
                            }}
                            className="px-2 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-300 font-gujarati text-[11px]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Public Contact, Helpline & Native Villages Footer */}
              <div className="p-4 bg-stone-900/80 border border-stone-700 rounded-2xl space-y-4">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block font-mono">
                  3. Footer, Native Villages & Public Contact Details
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Helpline Mobile</label>
                    <input
                      type="text"
                      value={websiteForm.contactPhone || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, contactPhone: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Office Helpline</label>
                    <input
                      type="text"
                      value={websiteForm.officeHelpline || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, officeHelpline: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Official Email</label>
                    <input
                      type="email"
                      value={websiteForm.contactEmail || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, contactEmail: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">WhatsApp Number</label>
                    <input
                      type="text"
                      value={websiteForm.whatsappNumber || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, whatsappNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs font-mono text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Address (English)</label>
                    <input
                      type="text"
                      value={websiteForm.contactAddressEn || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, contactAddressEn: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1">Address (Gujarati)</label>
                    <input
                      type="text"
                      value={websiteForm.contactAddressGu || ''}
                      onChange={(e) => setWebsiteForm({ ...websiteForm, contactAddressGu: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white font-gujarati"
                    />
                  </div>
                </div>

                {/* Native Villages Tags */}
                <div className="pt-2 border-t border-stone-800 space-y-2">
                  <label className="block text-xs font-bold text-stone-200">Native Villages Displayed in Footer</label>
                  <div className="flex flex-wrap gap-1.5">
                    {(websiteForm.nativeVillagesList || []).map((v, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1.5 bg-stone-800 border border-stone-700 px-2.5 py-1 rounded-lg text-[11px] text-amber-200">
                        <span>{v.en} ({v.gu})</span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = websiteForm.nativeVillagesList.filter((_, i) => i !== idx);
                            setWebsiteForm({ ...websiteForm, nativeVillagesList: next });
                          }}
                          className="text-red-400 hover:text-red-200 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <input
                      type="text"
                      placeholder="Village (EN)"
                      value={newVillageForm.en}
                      onChange={(e) => setNewVillageForm({ ...newVillageForm, en: e.target.value })}
                      className="px-3 py-1.5 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white"
                    />
                    <input
                      type="text"
                      placeholder="ગામ (GU)"
                      value={newVillageForm.gu}
                      onChange={(e) => setNewVillageForm({ ...newVillageForm, gu: e.target.value })}
                      className="px-3 py-1.5 bg-stone-800 border border-stone-700 rounded-xl text-xs text-white font-gujarati"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newVillageForm.en.trim()) return;
                        const next = [...(websiteForm.nativeVillagesList || []), { en: newVillageForm.en.trim(), gu: newVillageForm.gu.trim() || newVillageForm.en.trim() }];
                        setWebsiteForm({ ...websiteForm, nativeVillagesList: next });
                        setNewVillageForm({ en: '', gu: '' });
                      }}
                      className="px-3 py-1.5 bg-stone-700 hover:bg-stone-600 text-amber-300 font-bold text-xs rounded-xl cursor-pointer"
                    >
                      + Add Village
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ======================================================== */}
      {/* MODAL 1: COMMITTEE MEMBER ADD/EDIT */}
      {/* ======================================================== */}
      {isCommitteeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-stone-900 border-2 border-amber-500/60 rounded-3xl p-6 max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-stone-700 pb-3">
              <h3 className="text-base font-bold text-white font-cinzel">
                {editingCommittee ? 'Edit Committee Member' : 'Add New Committee Member'}
              </h3>
              <button onClick={() => setIsCommitteeModalOpen(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (editingCommittee) {
                updateCommittee(editingCommittee.id, committeeForm);
              } else {
                addCommittee(committeeForm);
              }
              setIsCommitteeModalOpen(false);
            }} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Full Name (English) *</label>
                  <input
                    type="text"
                    required
                    value={committeeForm.name || ''}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, name: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Full Name (Gujarati)</label>
                  <input
                    type="text"
                    value={committeeForm.nameGuj || ''}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, nameGuj: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Role / Designation *</label>
                  <input
                    type="text"
                    required
                    value={committeeForm.role || ''}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, role: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Role (Gujarati)</label>
                  <input
                    type="text"
                    value={committeeForm.roleGuj || ''}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, roleGuj: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Phone Number *</label>
                  <input
                    type="text"
                    required
                    maxLength={10}
                    value={committeeForm.phone || ''}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, phone: e.target.value.replace(/[^0-9]/g, '') })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Native Village</label>
                  <select
                    value={committeeForm.nativePlace || 'Dholka'}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, nativePlace: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  >
                    {nativeVillages.map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Profile Photo URL or Upload</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="https://..."
                    value={committeeForm.photo || ''}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, photo: e.target.value })}
                    className="flex-1 px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                  <label className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-amber-300 rounded-xl border border-stone-600 cursor-pointer text-xs font-bold">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, (dataUrl) => setCommitteeForm({ ...committeeForm, photo: dataUrl }))}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Section</label>
                  <select
                    value={committeeForm.section || 'Executive Committee'}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, section: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  >
                    <option value="Main Committee">Main Committee (Core)</option>
                    <option value="Executive Committee">Executive Committee</option>
                    <option value="Advisory Board">Advisory Board</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Status & Committee Access</label>
                  <select
                    value={committeeForm.status || 'active'}
                    onChange={(e) => setCommitteeForm({ ...committeeForm, status: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  >
                    <option value="active">Active (Access Granted)</option>
                    <option value="inactive">Inactive (Access Revoked)</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-700 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCommitteeModalOpen(false)}
                  className="px-4 py-2 bg-stone-800 text-stone-300 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl cursor-pointer border border-amber-300"
                >
                  Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: EVENT CREATE / EDIT */}
      {/* ======================================================== */}
      {isEventModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-stone-900 border-2 border-amber-500/60 rounded-3xl p-6 max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-stone-700 pb-3">
              <h3 className="text-base font-bold text-white font-cinzel">
                {editingEvent ? 'Edit Event' : 'Create New Event'}
              </h3>
              <button onClick={() => setIsEventModalOpen(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (editingEvent) {
                updateEventItem(currentUser, editingEvent.id, eventForm);
              } else {
                createEvent(currentUser, eventForm);
              }
              setIsEventModalOpen(false);
            }} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-300 mb-1 font-bold">Event Title (English) *</label>
                <input
                  type="text"
                  required
                  value={eventForm.title || ''}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Event Title (Gujarati)</label>
                <input
                  type="text"
                  value={eventForm.titleGuj || ''}
                  onChange={(e) => setEventForm({ ...eventForm, titleGuj: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Date (DD/MM/YYYY) *</label>
                  <input
                    type="text"
                    required
                    value={eventForm.dateString || ''}
                    onChange={(e) => setEventForm({ ...eventForm, dateString: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Time String</label>
                  <input
                    type="text"
                    value={eventForm.timeString || ''}
                    onChange={(e) => setEventForm({ ...eventForm, timeString: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Venue Address</label>
                <input
                  type="text"
                  value={eventForm.venue || ''}
                  onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Banner Image URL or Upload</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={eventForm.bannerUrl || ''}
                    onChange={(e) => setEventForm({ ...eventForm, bannerUrl: e.target.value })}
                    className="flex-1 px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                  <label className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-amber-300 rounded-xl border border-stone-600 cursor-pointer text-xs font-bold">
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, (dataUrl) => setEventForm({ ...eventForm, bannerUrl: dataUrl }))}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Description</label>
                <textarea
                  rows={3}
                  value={eventForm.description || ''}
                  onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Status</label>
                  <select
                    value={eventForm.status || 'upcoming'}
                    onChange={(e) => setEventForm({ ...eventForm, status: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Published</label>
                  <select
                    value={eventForm.isPublished ? 'true' : 'false'}
                    onChange={(e) => setEventForm({ ...eventForm, isPublished: e.target.value === 'true' })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  >
                    <option value="true">Published</option>
                    <option value="false">Unpublished (Draft)</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center justify-between p-3 bg-stone-800/80 border border-amber-500/40 rounded-xl cursor-pointer">
                <div>
                  <span className="font-bold text-amber-300 block">Require Registration Pass (Mandatory)</span>
                  <span className="text-[11px] text-stone-400">Turn ON to require attendees to register &amp; get an Event Pass; turn OFF for open entry.</span>
                </div>
                <input
                  type="checkbox"
                  checked={eventForm.requiresPass !== false}
                  onChange={(e) => setEventForm({ ...eventForm, requiresPass: e.target.checked })}
                  className="w-4 h-4 accent-amber-400"
                />
              </label>

              <div className="pt-3 border-t border-stone-700 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEventModalOpen(false)}
                  className="px-4 py-2 bg-stone-800 text-stone-300 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl cursor-pointer border border-amber-300"
                >
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: NEWS POST / EDIT */}
      {/* ======================================================== */}
      {isNewsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-stone-900 border-2 border-amber-500/60 rounded-3xl p-6 max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-stone-700 pb-3">
              <h3 className="text-base font-bold text-white font-cinzel">
                {editingNews ? 'Edit Announcement' : 'Post Announcement'}
              </h3>
              <button onClick={() => setIsNewsModalOpen(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (editingNews) {
                updateNewsItem(currentUser, editingNews.id, newsForm);
              } else {
                publishNews(currentUser, newsForm);
              }
              setIsNewsModalOpen(false);
            }} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-300 mb-1 font-bold">Title (English) *</label>
                <input
                  type="text"
                  required
                  value={newsForm.title || ''}
                  onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Title (Gujarati)</label>
                <input
                  type="text"
                  value={newsForm.titleGuj || ''}
                  onChange={(e) => setNewsForm({ ...newsForm, titleGuj: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Category</label>
                <input
                  type="text"
                  value={newsForm.category || 'General'}
                  onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Content (English) *</label>
                <textarea
                  rows={4}
                  required
                  value={newsForm.content || ''}
                  onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Content (Gujarati)</label>
                <textarea
                  rows={3}
                  value={newsForm.contentGuj || ''}
                  onChange={(e) => setNewsForm({ ...newsForm, contentGuj: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                />
              </div>

              <div className="pt-3 border-t border-stone-700 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewsModalOpen(false)}
                  className="px-4 py-2 bg-stone-800 text-stone-300 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl cursor-pointer border border-amber-300"
                >
                  Save News
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: MEDIA UPLOAD MODAL */}
      {/* ======================================================== */}
      {isMediaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-stone-900 border-2 border-amber-500/60 rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between border-b border-stone-700 pb-3">
              <h3 className="text-base font-bold text-white font-cinzel">Upload Image to Gallery</h3>
              <button onClick={() => setIsMediaModalOpen(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              uploadMedia(currentUser, mediaForm);
              setIsMediaModalOpen(false);
            }} className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-300 mb-1 font-bold">Image Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Annual Function Cultural Dance"
                  value={mediaForm.title || ''}
                  onChange={(e) => setMediaForm({ ...mediaForm, title: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Category</label>
                <select
                  value={mediaForm.category || 'gallery'}
                  onChange={(e) => setMediaForm({ ...mediaForm, category: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                >
                  <option value="gallery">Community Gallery</option>
                  <option value="banner">Homepage Banner</option>
                  <option value="event">Event Photo</option>
                  <option value="news">News Highlight</option>
                  <option value="committee">Committee Profile</option>
                </select>
              </div>

              <div>
                <label className="block text-stone-300 mb-1 font-bold">Upload Local File or Enter URL</label>
                <div className="p-4 bg-stone-800 border border-dashed border-stone-600 rounded-xl text-center space-y-3">
                  {mediaPreview ? (
                    <div className="h-32 rounded-lg overflow-hidden border border-amber-400">
                      <img src={mediaPreview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <ImageIcon className="w-10 h-10 text-stone-400 mx-auto" />
                  )}

                  <label className="inline-block px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl cursor-pointer border border-amber-300">
                    Choose Local Image File
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, (dataUrl, name, size) => {
                        setMediaPreview(dataUrl);
                        setMediaForm({ ...mediaForm, url: dataUrl, size });
                      })}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-700 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsMediaModalOpen(false)}
                  className="px-4 py-2 bg-stone-800 text-stone-300 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!mediaForm.url}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl cursor-pointer border border-emerald-400 disabled:opacity-40"
                >
                  Save to Media Store
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 5: ADD NEW SCHEMA FIELD MODAL */}
      {/* ======================================================== */}
      {isAddFieldModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-stone-900 border-2 border-amber-500/60 rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between border-b border-stone-700 pb-3">
              <h3 className="text-base font-bold text-white font-cinzel">
                Add Field to {fieldTarget === 'head' ? 'Head of Family' : 'Family Member'}
              </h3>
              <button onClick={() => setIsAddFieldModalOpen(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const newField = {
                id: newFieldForm.name.toLowerCase().replace(/[^a-z0-9]/g, '_'),
                name: newFieldForm.name.toLowerCase().replace(/[^a-z0-9]/g, '_'),
                labelEn: newFieldForm.labelEn,
                labelGu: newFieldForm.labelGu || newFieldForm.labelEn,
                type: newFieldForm.type,
                required: newFieldForm.required,
                placeholder: newFieldForm.placeholder || '',
                options: newFieldForm.optionsString ? newFieldForm.optionsString.split(',').map(s => s.trim()) : undefined
              };

              if (fieldTarget === 'head') {
                setSchemaEdit({ ...schemaEdit, headFields: [...schemaEdit.headFields, newField] });
              } else {
                setSchemaEdit({ ...schemaEdit, memberFields: [...schemaEdit.memberFields, newField] });
              }
              setIsAddFieldModalOpen(false);
            }} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-300 mb-1 font-bold">Field Identifier / Key (e.g. native_village) *</label>
                <input
                  type="text"
                  required
                  value={newFieldForm.name}
                  onChange={(e) => setNewFieldForm({ ...newFieldForm, name: e.target.value })}
                  placeholder="e.g., college_name"
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Label (English) *</label>
                  <input
                    type="text"
                    required
                    value={newFieldForm.labelEn}
                    onChange={(e) => setNewFieldForm({ ...newFieldForm, labelEn: e.target.value })}
                    placeholder="e.g., College / University"
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Label (Gujarati)</label>
                  <input
                    type="text"
                    value={newFieldForm.labelGu}
                    onChange={(e) => setNewFieldForm({ ...newFieldForm, labelGu: e.target.value })}
                    placeholder="કોલેજનું નામ"
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Field Type *</label>
                  <select
                    value={newFieldForm.type}
                    onChange={(e) => setNewFieldForm({ ...newFieldForm, type: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  >
                    <option value="text">Text Input</option>
                    <option value="number">Numeric Input</option>
                    <option value="date">Date Picker</option>
                    <option value="dropdown">Dropdown Select</option>
                    <option value="radio">Radio Buttons</option>
                    <option value="checkbox">Checkbox</option>
                    <option value="textarea">Multi-line Textarea</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Requirement</label>
                  <select
                    value={newFieldForm.required ? 'true' : 'false'}
                    onChange={(e) => setNewFieldForm({ ...newFieldForm, required: e.target.value === 'true' })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  >
                    <option value="false">Optional</option>
                    <option value="true">Mandatory (Required)</option>
                  </select>
                </div>
              </div>

              {['dropdown', 'radio', 'checkbox'].includes(newFieldForm.type) && (
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Options (Comma-separated) *</label>
                  <input
                    type="text"
                    value={newFieldForm.optionsString}
                    onChange={(e) => setNewFieldForm({ ...newFieldForm, optionsString: e.target.value })}
                    placeholder="Option 1, Option 2, Option 3"
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                </div>
              )}

              <div className="pt-3 border-t border-stone-700 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddFieldModalOpen(false)}
                  className="px-4 py-2 bg-stone-800 text-stone-300 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl cursor-pointer border border-amber-300"
                >
                  Add Field
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 6: FORM SCHEMA PREVIEW MODAL */}
      {/* ======================================================== */}
      {isSchemaPreviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-white text-stone-900 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl border-4 border-amber-400">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <span className="text-xs font-bold uppercase text-amber-700 font-mono">
                  Interactive Preview • Schema v{schemaEdit.version || 1}
                </span>
                <h3 className="text-xl font-black text-red-950 font-cinzel">
                  Vasti Patrak Public Form Preview
                </h3>
              </div>
              <button onClick={() => setIsSchemaPreviewOpen(false)} className="text-stone-500 hover:text-black">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-300 text-xs text-amber-950 flex items-center justify-between">
              <span>Maximum Allowed Family Members: <strong className="font-bold text-red-900">{schemaEdit.maxFamilyMembers || 6}</strong></span>
              <span className="bg-amber-200 px-2.5 py-1 rounded-full font-mono font-bold">Admin Enforced</span>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-red-900 uppercase tracking-wider font-cinzel border-b pb-1">
                Head of Family Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(schemaEdit.headFields || []).map((f) => (
                  <div key={f.id} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      {f.labelEn} {f.required && <span className="text-red-600">*</span>}
                    </label>
                    {f.type === 'textarea' ? (
                      <textarea rows={2} disabled placeholder={f.placeholder || ''} className="w-full px-3 py-2 bg-stone-50 border rounded-xl text-xs" />
                    ) : f.type === 'dropdown' ? (
                      <select disabled className="w-full px-3 py-2 bg-stone-50 border rounded-xl text-xs">
                        {(f.options || []).map(opt => <option key={opt}>{opt}</option>)}
                      </select>
                    ) : (
                      <input type="text" disabled placeholder={f.placeholder || ''} className="w-full px-3 py-2 bg-stone-50 border rounded-xl text-xs" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <h4 className="text-sm font-bold text-red-900 uppercase tracking-wider font-cinzel border-b pb-1">
                Per-Member Dynamic Fields
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(schemaEdit.memberFields || []).map((f) => (
                  <div key={f.id}>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      {f.labelEn} {f.required && <span className="text-red-600">*</span>}
                    </label>
                    {f.type === 'dropdown' ? (
                      <select disabled className="w-full px-3 py-2 bg-stone-50 border rounded-xl text-xs">
                        {(f.options || []).map(opt => <option key={opt}>{opt}</option>)}
                      </select>
                    ) : (
                      <input type="text" disabled placeholder={f.placeholder || ''} className="w-full px-3 py-2 bg-stone-50 border rounded-xl text-xs" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t flex justify-end">
              <button
                onClick={() => setIsSchemaPreviewOpen(false)}
                className="px-6 py-2.5 bg-red-950 text-amber-200 font-bold text-xs rounded-xl cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 7: VIEW SUBMISSION FULL DETAILS MODAL */}
      {/* ======================================================== */}
      {inspectingHousehold && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-stone-900 border-2 border-amber-500/60 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-5 text-stone-100">
            <div className="flex items-center justify-between border-b border-stone-700 pb-3">
              <div>
                <span className="text-xs font-bold text-amber-400 font-mono">Submission #{inspectingHousehold.id}</span>
                <h3 className="text-xl font-black text-white font-cinzel">{inspectingHousehold.headName} Parivar</h3>
              </div>
              <button onClick={() => setInspectingHousehold(null)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-stone-800 rounded-xl">
                <span className="text-[10px] text-stone-400 block">Native Place</span>
                <span className="font-bold text-white text-sm">{inspectingHousehold.nativePlace}</span>
              </div>
              <div className="p-3 bg-stone-800 rounded-xl">
                <span className="text-[10px] text-stone-400 block">Mobile Number</span>
                <span className="font-bold text-amber-300 font-mono text-sm">+91 {inspectingHousehold.phone}</span>
              </div>
              <div className="p-3 bg-stone-800 rounded-xl">
                <span className="text-[10px] text-stone-400 block">Blood Group</span>
                <span className="font-bold text-red-400 text-sm">{inspectingHousehold.bloodGroup || 'B+'}</span>
              </div>
              <div className="p-3 bg-stone-800 rounded-xl">
                <span className="text-[10px] text-stone-400 block">Profession</span>
                <span className="font-bold text-white">{inspectingHousehold.profession || 'Business'}</span>
              </div>
              <div className="p-3 bg-stone-800 rounded-xl col-span-2">
                <span className="text-[10px] text-stone-400 block">Ahmedabad Address</span>
                <span className="font-medium text-stone-200">{inspectingHousehold.address}</span>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-stone-700">
              <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider font-mono">
                Family Members ({(inspectingHousehold.members || []).length})
              </h4>
              <div className="space-y-2">
                {(inspectingHousehold.members || []).map((m, idx) => (
                  <div key={idx} className="p-3 bg-stone-800/80 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white">{m.name}</span>
                      <span className="text-stone-400 ml-2 font-mono">({m.relation || 'Member'})</span>
                      <div className="text-[10px] text-stone-400 font-mono mt-0.5">
                        Age: {m.age} • Gender: {m.gender} • Blood: {m.bloodGroup || 'N/A'} • Education: {m.education || 'N/A'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-stone-700 flex justify-end gap-2">
              {inspectingHousehold.status !== 'Approved' && (
                <button
                  onClick={() => {
                    approveHouseholdRecord(currentUser, inspectingHousehold.id);
                    setInspectingHousehold(null);
                  }}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Approve & Publish Record
                </button>
              )}
              <button
                onClick={() => setInspectingHousehold(null)}
                className="px-4 py-2 bg-stone-800 text-stone-300 rounded-xl text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 8: DYNAMIC SECTION & CUSTOM CONTENT EDITOR */}
      {/* ======================================================== */}
      {isSectionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-stone-900 border-2 border-amber-500/60 rounded-3xl p-6 max-w-2xl w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-stone-700 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-amber-400">
                  {sectionForm.kind === 'builtin' ? 'Built-in Section Configuration' : 'Custom Section Builder'}
                </span>
                <h3 className="text-base font-bold text-white font-cinzel">
                  {sectionForm.id ? `Edit: ${sectionForm.titleEn || sectionForm.name}` : 'Create New Website Section'}
                </h3>
              </div>
              <button onClick={() => setIsSectionModalOpen(false)} className="text-stone-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveSingleSection(currentUser, sectionForm);
                if (sectionForm.kind === 'builtin' && sectionForm.id === 'hero') {
                  updateWebsiteConfig(currentUser, {
                    ...websiteSettings,
                    heroTitleEn: sectionForm.titleEn || websiteSettings?.heroTitleEn,
                    heroTitleGu: sectionForm.titleGu || websiteSettings?.heroTitleGu,
                    heroSubtitleEn: sectionForm.contentEn || sectionForm.subtitleEn || websiteSettings?.heroSubtitleEn,
                    heroSubtitleGu: sectionForm.contentGu || sectionForm.subtitleGu || websiteSettings?.heroSubtitleGu
                  });
                } else if (sectionForm.kind === 'builtin' && sectionForm.id === 'about') {
                  updateWebsiteConfig(currentUser, {
                    ...websiteSettings,
                    aboutTitleEn: sectionForm.titleEn || websiteSettings?.aboutTitleEn,
                    aboutTitleGu: sectionForm.titleGu || websiteSettings?.aboutTitleGu,
                    aboutSubtitleEn: sectionForm.badgeEn || websiteSettings?.aboutSubtitleEn,
                    aboutSubtitleGu: sectionForm.badgeGu || websiteSettings?.aboutSubtitleGu,
                    aboutText1En: sectionForm.contentEn || websiteSettings?.aboutText1En,
                    aboutText1Gu: sectionForm.contentGu || websiteSettings?.aboutText1Gu,
                    aboutText2En: sectionForm.content2En || websiteSettings?.aboutText2En,
                    aboutText2Gu: sectionForm.content2Gu || websiteSettings?.aboutText2Gu,
                    pillars: Array.isArray(sectionForm.pillars) ? sectionForm.pillars : (websiteSettings?.pillars || [])
                  });
                }
                setIsSectionModalOpen(false);
              }}
              className="space-y-4 text-xs"
            >
              {sectionForm.kind === 'custom' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-stone-800/70 p-3 rounded-xl border border-stone-700">
                  <div>
                    <label className="block text-stone-300 mb-1 font-bold">Target Page</label>
                    <select
                      value={sectionForm.page || 'home'}
                      onChange={(e) => setSectionForm({ ...sectionForm, page: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-white"
                    >
                      <option value="home">Home Page</option>
                      <option value="committee">Committee Page</option>
                      <option value="events">Events Page</option>
                      <option value="news">News Page</option>
                      <option value="donations">Donations Page</option>
                      <option value="vasti-patrak">Vasti Patrak Page</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-stone-300 mb-1 font-bold">Section Layout</label>
                    <select
                      value={sectionForm.layout || 'text-image'}
                      onChange={(e) => setSectionForm({ ...sectionForm, layout: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-white"
                    >
                      <option value="text-image">Feature (Text + Photo)</option>
                      <option value="banner">Highlight Banner</option>
                      <option value="cards">Multi-Card Grid</option>
                      <option value="notice">Rules / Notice List</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-stone-300 mb-1 font-bold">Color Style</label>
                    <select
                      value={sectionForm.theme || 'light'}
                      onChange={(e) => setSectionForm({ ...sectionForm, theme: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-white"
                    >
                      <option value="light">White / Clean</option>
                      <option value="cream">Warm Cream</option>
                      <option value="maroon-gold">Temple Maroon & Gold</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Small Badge (English)</label>
                  <input
                    type="text"
                    value={sectionForm.badgeEn || ''}
                    onChange={(e) => setSectionForm({ ...sectionForm, badgeEn: e.target.value })}
                    placeholder="e.g., Special Announcement"
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Small Badge (Gujarati)</label>
                  <input
                    type="text"
                    value={sectionForm.badgeGu || ''}
                    onChange={(e) => setSectionForm({ ...sectionForm, badgeGu: e.target.value })}
                    placeholder="દા.ત. ખાસ જાહેરાત"
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Section Heading (English) *</label>
                  <input
                    type="text"
                    required
                    value={sectionForm.titleEn || ''}
                    onChange={(e) => setSectionForm({ ...sectionForm, titleEn: e.target.value })}
                    placeholder="Enter section heading"
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Section Heading (Gujarati)</label>
                  <input
                    type="text"
                    value={sectionForm.titleGu || ''}
                    onChange={(e) => setSectionForm({ ...sectionForm, titleGu: e.target.value })}
                    placeholder="વિભાગનું શીર્ષક (ગુજરાતી)"
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Subtitle (English)</label>
                  <input
                    type="text"
                    value={sectionForm.subtitleEn || ''}
                    onChange={(e) => setSectionForm({ ...sectionForm, subtitleEn: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Subtitle (Gujarati)</label>
                  <input
                    type="text"
                    value={sectionForm.subtitleGu || ''}
                    onChange={(e) => setSectionForm({ ...sectionForm, subtitleGu: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                  />
                </div>
              </div>

              {sectionForm.kind === 'builtin' && ['news_preview', 'gallery', 'committee_preview'].includes(sectionForm.id) && (
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">Items to Show on Home Page</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={sectionForm.maxItems || 4}
                    onChange={(e) => setSectionForm({ ...sectionForm, maxItems: parseInt(e.target.value, 10) || 4 })}
                    className="w-32 px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-mono"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">
                    Section Content / Body {sectionForm.layout === 'notice' ? '(One line per bullet point)' : '(English)'}
                  </label>
                  <textarea
                    rows={4}
                    value={sectionForm.contentEn || ''}
                    onChange={(e) => setSectionForm({ ...sectionForm, contentEn: e.target.value })}
                    placeholder="Write section content here..."
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 mb-1 font-bold">
                    Section Content / Body (Gujarati)
                  </label>
                  <textarea
                    rows={4}
                    value={sectionForm.contentGu || ''}
                    onChange={(e) => setSectionForm({ ...sectionForm, contentGu: e.target.value })}
                    placeholder="ગુજરાતીમાં માહિતી અહીં લખો..."
                    className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                  />
                </div>
              </div>

              {sectionForm.kind === 'builtin' && sectionForm.id === 'about' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-stone-300 mb-1 font-bold">About Paragraph 2 / Mission (English)</label>
                      <textarea
                        rows={3}
                        value={sectionForm.content2En || ''}
                        onChange={(e) => setSectionForm({ ...sectionForm, content2En: e.target.value })}
                        className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 mb-1 font-bold">About Paragraph 2 / Mission (Gujarati)</label>
                      <textarea
                        rows={3}
                        value={sectionForm.content2Gu || ''}
                        onChange={(e) => setSectionForm({ ...sectionForm, content2Gu: e.target.value })}
                        className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                      />
                    </div>
                  </div>

                  {/* Right-side Pillar Boxes Editor (0 to any number of boxes) */}
                  <div className="p-3 bg-stone-800/80 border border-stone-700 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-amber-300 block">Right-Side Highlight Boxes ({(sectionForm.pillars || []).length})</span>
                        <span className="text-[10px] text-stone-400">Add 0, 3, 4, 5 or any number of boxes. Leave empty to hide right-side boxes.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...(sectionForm.pillars || []), {
                            id: `pil-${Date.now()}`,
                            icon: 'Sparkles',
                            titleEn: 'New Box',
                            titleGu: 'નવું બોક્સ',
                            descEn: 'Box description',
                            descGu: 'બોક્સની વિગત'
                          }];
                          setSectionForm({ ...sectionForm, pillars: next });
                        }}
                        className="px-2.5 py-1 bg-amber-500 text-stone-950 font-bold rounded-lg cursor-pointer flex items-center gap-1 shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Box</span>
                      </button>
                    </div>

                    {(sectionForm.pillars || []).length === 0 ? (
                      <div className="text-center py-4 text-[11px] text-stone-400 border border-dashed border-stone-700 rounded-xl">
                        No right-side boxes configured. Only the left-side About text will be displayed.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(sectionForm.pillars || []).map((pil, idx) => (
                          <div key={pil.id || idx} className="p-2.5 bg-stone-900 border border-stone-700 rounded-xl space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <select
                                value={pil.icon || 'Activity'}
                                onChange={(e) => {
                                  const next = sectionForm.pillars.map((p, i) => i === idx ? { ...p, icon: e.target.value } : p);
                                  setSectionForm({ ...sectionForm, pillars: next });
                                }}
                                className="px-2 py-1 bg-stone-800 border border-stone-700 rounded text-[11px] text-amber-300"
                              >
                                <option value="Activity">Medical Icon</option>
                                <option value="BookOpen">Education Icon</option>
                                <option value="Building2">Building Icon</option>
                                <option value="Users">Community Icon</option>
                                <option value="Sparkles">Star Icon</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => {
                                  const next = sectionForm.pillars.filter((_, i) => i !== idx);
                                  setSectionForm({ ...sectionForm, pillars: next });
                                }}
                                className="text-red-400 hover:text-red-200 cursor-pointer"
                                title="Remove Box"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5">
                              <input
                                type="text"
                                placeholder="Title (EN)"
                                value={pil.titleEn || ''}
                                onChange={(e) => {
                                  const next = sectionForm.pillars.map((p, i) => i === idx ? { ...p, titleEn: e.target.value } : p);
                                  setSectionForm({ ...sectionForm, pillars: next });
                                }}
                                className="px-2 py-1 bg-stone-800 border border-stone-700 rounded text-white"
                              />
                              <input
                                type="text"
                                placeholder="Title (GU)"
                                value={pil.titleGu || ''}
                                onChange={(e) => {
                                  const next = sectionForm.pillars.map((p, i) => i === idx ? { ...p, titleGu: e.target.value } : p);
                                  setSectionForm({ ...sectionForm, pillars: next });
                                }}
                                className="px-2 py-1 bg-stone-800 border border-stone-700 rounded text-white font-gujarati"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-1.5">
                              <input
                                type="text"
                                placeholder="Desc (EN)"
                                value={pil.descEn || ''}
                                onChange={(e) => {
                                  const next = sectionForm.pillars.map((p, i) => i === idx ? { ...p, descEn: e.target.value } : p);
                                  setSectionForm({ ...sectionForm, pillars: next });
                                }}
                                className="px-2 py-1 bg-stone-800 border border-stone-700 rounded text-stone-300 text-[11px]"
                              />
                              <input
                                type="text"
                                placeholder="Desc (GU)"
                                value={pil.descGu || ''}
                                onChange={(e) => {
                                  const next = sectionForm.pillars.map((p, i) => i === idx ? { ...p, descGu: e.target.value } : p);
                                  setSectionForm({ ...sectionForm, pillars: next });
                                }}
                                className="px-2 py-1 bg-stone-800 border border-stone-700 rounded text-stone-300 font-gujarati text-[11px]"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {sectionForm.kind === 'custom' && (
                <>

                  {/* Image URL or Upload */}
                  <div>
                    <label className="block text-stone-300 mb-1 font-bold">Section Image (Optional URL or File Upload)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={sectionForm.imageUrl || ''}
                        onChange={(e) => setSectionForm({ ...sectionForm, imageUrl: e.target.value })}
                        placeholder="https://... or upload image"
                        className="flex-1 px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                      />
                      <label className="px-3 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl cursor-pointer">
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, (dataUrl) => setSectionForm({ ...sectionForm, imageUrl: dataUrl }))}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-stone-300 mb-1 font-bold">Button Label (EN)</label>
                      <input
                        type="text"
                        value={sectionForm.buttonTextEn || ''}
                        onChange={(e) => setSectionForm({ ...sectionForm, buttonTextEn: e.target.value })}
                        placeholder="e.g., Learn More"
                        className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 mb-1 font-bold">Button Label (GU)</label>
                      <input
                        type="text"
                        value={sectionForm.buttonTextGu || ''}
                        onChange={(e) => setSectionForm({ ...sectionForm, buttonTextGu: e.target.value })}
                        placeholder="વધુ જાણો"
                        className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-gujarati"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 mb-1 font-bold">Button Link (/page or URL)</label>
                      <input
                        type="text"
                        value={sectionForm.buttonLink || ''}
                        onChange={(e) => setSectionForm({ ...sectionForm, buttonLink: e.target.value })}
                        placeholder="/events or https://..."
                        className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white font-mono"
                      />
                    </div>
                  </div>

                  {/* Multi-Card Builder when layout === 'cards' */}
                  {sectionForm.layout === 'cards' && (
                    <div className="p-3 bg-stone-800/80 border border-stone-700 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-amber-300">Section Cards ({(sectionForm.cards || []).length})</span>
                        <button
                          type="button"
                          onClick={() => {
                            const nextCards = [...(sectionForm.cards || []), {
                              id: `CARD-${Date.now()}`,
                              tag: '',
                              titleEn: '',
                              titleGu: '',
                              descEn: '',
                              descGu: '',
                              imageUrl: ''
                            }];
                            setSectionForm({ ...sectionForm, cards: nextCards });
                          }}
                          className="px-2.5 py-1 bg-amber-500 text-stone-950 font-bold rounded-lg cursor-pointer flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Card</span>
                        </button>
                      </div>

                      {(sectionForm.cards || []).map((card, cIdx) => (
                        <div key={card.id || cIdx} className="p-3 bg-stone-900 border border-stone-700 rounded-xl space-y-2">
                          <div className="flex items-center justify-between">
                            <input
                              type="text"
                              placeholder="Tag / Badge (e.g., Scholarship)"
                              value={card.tag || ''}
                              onChange={(e) => {
                                const next = sectionForm.cards.map((c, i) => i === cIdx ? { ...c, tag: e.target.value } : c);
                                setSectionForm({ ...sectionForm, cards: next });
                              }}
                              className="px-2 py-1 bg-stone-800 border border-stone-700 rounded text-[11px] text-amber-300"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const next = sectionForm.cards.filter((_, i) => i !== cIdx);
                                setSectionForm({ ...sectionForm, cards: next });
                              }}
                              className="text-red-400 hover:text-red-200 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="Card Title (EN)"
                              value={card.titleEn || ''}
                              onChange={(e) => {
                                const next = sectionForm.cards.map((c, i) => i === cIdx ? { ...c, titleEn: e.target.value } : c);
                                setSectionForm({ ...sectionForm, cards: next });
                              }}
                              className="px-2 py-1.5 bg-stone-800 border border-stone-700 rounded-lg text-white"
                            />
                            <input
                              type="text"
                              placeholder="Card Title (GU)"
                              value={card.titleGu || ''}
                              onChange={(e) => {
                                const next = sectionForm.cards.map((c, i) => i === cIdx ? { ...c, titleGu: e.target.value } : c);
                                setSectionForm({ ...sectionForm, cards: next });
                              }}
                              className="px-2 py-1.5 bg-stone-800 border border-stone-700 rounded-lg text-white font-gujarati"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <textarea
                              rows={2}
                              placeholder="Card Description (EN)"
                              value={card.descEn || ''}
                              onChange={(e) => {
                                const next = sectionForm.cards.map((c, i) => i === cIdx ? { ...c, descEn: e.target.value } : c);
                                setSectionForm({ ...sectionForm, cards: next });
                              }}
                              className="px-2 py-1.5 bg-stone-800 border border-stone-700 rounded-lg text-stone-300"
                            />
                            <textarea
                              rows={2}
                              placeholder="Card Description (GU)"
                              value={card.descGu || ''}
                              onChange={(e) => {
                                const next = sectionForm.cards.map((c, i) => i === cIdx ? { ...c, descGu: e.target.value } : c);
                                setSectionForm({ ...sectionForm, cards: next });
                              }}
                              className="px-2 py-1.5 bg-stone-800 border border-stone-700 rounded-lg text-stone-300 font-gujarati"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              <div className="pt-3 border-t border-stone-700 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsSectionModalOpen(false)}
                  className="px-4 py-2 bg-stone-800 text-stone-300 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl cursor-pointer border border-emerald-400"
                >
                  {sectionForm.id ? 'Save Section Changes' : 'Publish Custom Section'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
