import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Calendar, 
  Award, 
  HeartHandshake, 
  Newspaper,
  ShieldCheck, 
  Globe, 
  Eye, 
  Menu, 
  X,
  LogIn,
  LogOut,
  User,
  Crown,
  ChevronDown
} from 'lucide-react';

export default function Header() {
  const { lang, setLanguage, toggleLanguage, setShowLanguageModal, t } = useLanguage();
  const { visitorCount, websiteSettings } = useData();
  const { currentUser, isLoggedIn, isAdmin, isCommitteeMember, setShowAuthModal, setShowAdminLoginModal, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const navLinks = [
    { to: '/', label: t.navHome, icon: Calendar },
    { to: '/vasti-patrak', label: t.navVastiPatrak, icon: Users },
    { to: '/committee', label: t.navCommittee, icon: Award },
    { to: '/events', label: t.navEvents, icon: Calendar },
    { to: '/news', label: t.navNews, icon: Newspaper },
    { to: '/donations', label: t.navDonations, icon: HeartHandshake },
  ];

  if (isAdmin) {
    navLinks.push({
      to: '/admin',
      label: 'Admin Panel',
      icon: Crown,
      isBadge: true,
      badgeText: 'SUPER ADMIN'
    });
  }

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && (location.pathname === path || (path === '/vasti-patrak' && location.pathname === '/directory'))) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-md">
      {/* Top Auspicious Ribbon - Sacred Temple Theme */}
      <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 text-amber-300 text-xs py-1.5 px-4 border-b border-amber-500/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 text-center font-medium">
          {/* Sacred Mantra */}
          <div className="flex items-center gap-2 tracking-wide font-gujarati">
            <span className="text-amber-400">🔱</span>
            <span className="font-bold text-amber-200">
              {lang === 'gu'
                ? (websiteSettings?.headerMottoGu || t.headerMottoGuj)
                : (websiteSettings?.headerMottoEn || websiteSettings?.headerMottoGu || t.headerMottoGuj)}
            </span>
            <span className="text-amber-400">🔱</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Visitor Counter Badge */}
            <div className="inline-flex items-center gap-1.5 bg-red-900/90 border border-amber-400/40 px-2.5 py-0.5 rounded-full text-[11px] text-amber-200 shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <Eye className="w-3 h-3 text-amber-400" />
              <span>{t.visits}: <strong className="text-amber-300 tracking-wider font-mono">{visitorCount.toLocaleString('en-IN')}</strong></span>
            </div>

            {/* Language Selector in Top-Right Corner with English & Gujarati options */}
            <div className="relative">
              <div className="inline-flex items-center bg-red-900/90 border border-amber-400/50 rounded-lg p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-0.5 rounded transition-all cursor-pointer ${
                    lang === 'en'
                      ? 'bg-amber-400 text-red-950 shadow-sm'
                      : 'text-amber-200 hover:text-white'
                  }`}
                  title="Switch to English"
                >
                  English
                </button>
                <span className="text-amber-500/60 px-0.5">|</span>
                <button
                  type="button"
                  onClick={() => setLanguage('gu')}
                  className={`px-2 py-0.5 rounded font-gujarati transition-all cursor-pointer ${
                    lang === 'gu'
                      ? 'bg-amber-400 text-red-950 shadow-sm'
                      : 'text-amber-200 hover:text-white'
                  }`}
                  title="ગુજરાતીમાં જુઓ"
                >
                  ગુજરાતી
                </button>
              </div>
            </div>

            {/* Dedicated Admin Portal Link (hidden for regular Shabhay members) */}
            {(!isLoggedIn || isCommitteeMember || isAdmin) && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-red-950 px-2.5 py-0.5 rounded-lg font-bold text-[11px] transition-all cursor-pointer shadow-sm border border-white"
                title="Central Administrator Portal"
              >
                <span>🔒 Admin Panel</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Header */}
      <div className="glass-panel bg-white/95 backdrop-blur-md border-b border-amber-500/30">
        <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-5">
          <div className="flex items-center justify-between gap-3 py-2.5 min-h-[76px]">
            {/* Brand Logo & Name */}
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="relative w-11 h-11 xl:w-12 xl:h-12 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 via-red-600 to-amber-300 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center shrink-0">
                <img
                  src={websiteSettings?.logoUrl || '/logo.png'}
                  alt="Dholka Ajvaliya Kachhiya Patel Mitra Mandal Logo"
                  className="w-full h-full rounded-full object-cover border border-amber-200 bg-white"
                />
              </div>
              
              <div className="flex flex-col max-w-[200px] xl:max-w-[240px]">
                <span className="text-[9px] xl:text-[10px] uppercase tracking-wider text-red-900 font-extrabold font-gujarati leading-none mb-0.5 truncate">
                  {lang === 'gu'
                    ? `સ્થાપના વર્ષ : ${websiteSettings?.estdYear || '૨૦૧૨'} • અમદાવાદ`
                    : `ESTD ${websiteSettings?.estdYear || '2012'} • AHMEDABAD`}
                </span>
                <h1 className="text-xs xl:text-sm font-black text-stone-900 leading-tight tracking-tight group-hover:text-red-900 transition-colors font-cinzel line-clamp-2">
                  {lang === 'gu'
                    ? (websiteSettings?.samajNameGuj || t.samajName)
                    : (websiteSettings?.samajNameEn || t.samajName)}
                </h1>
                <span className="text-[10px] xl:text-[11px] text-amber-800 font-bold truncate">
                  {lang === 'gu'
                    ? (websiteSettings?.samajCityGu || t.samajCity)
                    : (websiteSettings?.samajCityEn || t.samajCity)}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1 flex-1 min-w-0">
              {navLinks.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`relative px-1.5 xl:px-2.5 py-1.5 rounded-xl text-[11px] xl:text-xs font-semibold transition-all flex items-center gap-1 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-gradient-to-r from-red-900 to-amber-900 text-amber-200 shadow-sm border border-amber-400/50'
                        : 'text-stone-700 hover:text-red-900 hover:bg-red-50/80'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-amber-300' : 'text-red-800'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Login / User Status Button (Desktop) */}
            <div className="hidden lg:flex items-center shrink-0">
              {isLoggedIn ? (
                <div className="flex items-center gap-1.5 pl-2 border-l border-stone-200 shrink-0">
                  <div className="flex flex-col text-right">
                    <span className="text-xs font-bold text-stone-900 leading-none flex items-center gap-1 justify-end whitespace-nowrap">
                      {isCommitteeMember && <Crown className="w-3 h-3 text-amber-600 inline shrink-0" />}
                      <span className="max-w-[90px] truncate">{currentUser.name.split(' ')[0]}</span>
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-700 font-mono whitespace-nowrap">
                      {isAdmin ? 'Admin' : isCommitteeMember ? 'Committee' : 'Member'}
                    </span>
                  </div>
                  <button
                    onClick={logout}
                    className="p-1.5 rounded-lg text-stone-500 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                    title={t.logoutBtn}
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="ml-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-800 to-amber-900 text-amber-200 hover:text-white text-xs font-bold shadow hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer border border-amber-400/40 whitespace-nowrap"
                >
                  <LogIn className="w-3.5 h-3.5 text-amber-300" />
                  <span>{t.loginBtn}</span>
                </button>
              )}
            </div>

            {/* Mobile Actions & Hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              {isLoggedIn ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-red-900 bg-amber-100 px-2 py-1 rounded">
                    {currentUser.name.split(' ')[0]}
                  </span>
                  <button
                    onClick={logout}
                    className="p-1.5 rounded-lg text-red-800 bg-red-50 border border-red-200 text-xs font-bold"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-2.5 py-1.5 rounded-lg bg-red-800 text-amber-200 text-xs font-bold flex items-center gap-1"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Login</span>
                </button>
              )}

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-red-950 hover:bg-red-50 border border-stone-200 cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu with Glassmorphic styling */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-amber-500/20 bg-white/95 backdrop-blur-lg px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      active
                        ? 'bg-gradient-to-r from-red-900 to-amber-900 text-amber-200 border border-amber-400/40'
                        : 'text-stone-700 hover:bg-red-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 ${active ? 'text-amber-300' : 'text-red-800'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.isBadge && (
                      <span className="text-[10px] bg-amber-400 text-red-950 px-2 py-0.5 rounded font-bold">
                        ADMIN
                      </span>
                    )}
                  </Link>
                );
              })}

              {/* Mobile Language Switcher */}
              <div className="pt-3 border-t border-stone-200 mt-2 flex items-center justify-center gap-2">
                <button
                  onClick={() => {
                    setLanguage('en');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg border ${
                    lang === 'en'
                      ? 'bg-red-900 text-amber-200 border-red-950'
                      : 'bg-stone-100 text-stone-700 border-stone-200'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => {
                    setLanguage('gu');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg border font-gujarati ${
                    lang === 'gu'
                      ? 'bg-red-900 text-amber-200 border-red-950'
                      : 'bg-stone-100 text-stone-700 border-stone-200'
                  }`}
                >
                  ગુજરાતી
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
