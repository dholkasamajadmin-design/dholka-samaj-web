import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Ticket, 
  Users, 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  Building2, 
  Activity,
  QrCode,
  Phone,
  ChevronRight,
  Image as ImageIcon
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import CountdownTimer from '../components/CountdownTimer';
import EventRegistrationModal from '../components/EventRegistrationModal';
import { CustomSectionBlock } from '../components/CustomSectionRenderer';

const PILLAR_ICONS = {
  Activity: { Icon: Activity, color: 'text-red-700' },
  BookOpen: { Icon: BookOpen, color: 'text-amber-700' },
  Building2: { Icon: Building2, color: 'text-emerald-700' },
  Users: { Icon: Users, color: 'text-red-900' },
  Sparkles: { Icon: Sparkles, color: 'text-amber-600' }
};

export default function HomePage() {
  const { lang, t } = useLanguage();
  const { 
    households, 
    donations, 
    committeeMembers, 
    events, 
    news,
    mediaItems,
    officialSamajDonationDetails,
    donationSettings,
    websiteSettings,
    siteSections
  } = useData();

  const [isRegModalOpen, setIsRegModalOpen] = useState(false);

  // Active committee members
  const activeCommittee = committeeMembers.filter(m => m.status === 'active');
  // Upcoming events
  const upcomingEvents = events.filter(e => e.status === 'upcoming' && e.isPublished !== false);
  const featuredEvent = upcomingEvents.length > 0 ? upcomingEvents[0] : null;
  // Published news
  const publishedNews = news.filter(n => n.isPublished !== false);
  // Total funds
  const totalFunds = donations.reduce((sum, d) => sum + Number(d.amount), 0);

  const activeDonation = {
    ...officialSamajDonationDetails,
    ...(donationSettings || {})
  };

  const orderedHomeSections = [...(siteSections || [])]
    .filter(s => (s.page || 'home') === 'home' && s.enabled !== false)
    .sort((a, b) => (a.order || 999) - (b.order || 999));

  const renderBuiltinSection = (sec) => {
    switch (sec.id) {
      case 'hero':
        return (
          <section key={sec.id} className="relative overflow-hidden bg-gradient-to-b from-red-950 via-red-900 to-amber-950 text-white pt-10 pb-16 px-4 sm:px-6 lg:px-8 border-b-4 border-amber-500/60">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-6xl mx-auto relative z-10 text-center space-y-6">
              {/* Logo Showcase */}
              <div className="flex flex-col items-center justify-center">
                <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-amber-400 via-red-500 to-amber-300 shadow-2xl hover:scale-105 transition-transform duration-300">
                  <img
                    src={websiteSettings?.logoUrl || '/logo.png'}
                    alt="Shree Kashi Vishwanath Mahadev - Dholka Ajvaliya Kachhiya Patel Mitra Mandal"
                    className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border-2 border-amber-300 shadow-inner bg-white"
                  />
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-900/90 border border-amber-400 text-amber-300 text-xs sm:text-sm font-bold shadow-lg mt-3 font-gujarati">
                  <span>🔱</span>
                  <span>
                    {lang === 'gu'
                      ? (websiteSettings?.sloganGu || t.headerMottoGuj)
                      : (websiteSettings?.sloganEn || websiteSettings?.sloganGu || t.headerMottoGuj)}
                  </span>
                  <span>🔱</span>
                </div>
              </div>

              {/* Samaj Name & Hero Pitch */}
              <div className="space-y-3">
                <span className="text-xs sm:text-sm uppercase tracking-widest text-amber-400 font-extrabold font-mono">
                  {lang === 'gu' ? (sec.badgeGu || t.estdLabel) : (sec.badgeEn || t.estdLabel)}
                </span>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-cinzel leading-tight">
                  <span className="block text-amber-300 drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)]">
                    {lang === 'gu'
                      ? (websiteSettings?.heroTitleGu || sec.titleGu || t.samajName)
                      : (websiteSettings?.heroTitleEn || sec.titleEn || t.samajName)}
                  </span>
                  <span className="block text-xl sm:text-2xl lg:text-3xl text-amber-100 font-sans font-bold mt-1">
                    {lang === 'gu'
                      ? (websiteSettings?.samajCityGu || t.samajCity)
                      : (websiteSettings?.samajCityEn || t.samajCity)}
                  </span>
                </h1>
                <p className="max-w-2xl mx-auto text-xs sm:text-sm text-stone-200 leading-relaxed font-sans">
                  {lang === 'gu'
                    ? (websiteSettings?.heroSubtitleGu || sec.subtitleGu || t.heroSubtitle)
                    : (websiteSettings?.heroSubtitleEn || sec.subtitleEn || t.heroSubtitle)}
                </p>
              </div>

              {/* Action CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto pt-2">
                <Link
                  to="/vasti-patrak"
                  className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-red-950 font-black text-sm rounded-2xl shadow-xl hover:shadow-amber-400/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer border-2 border-white/60"
                >
                  <Users className="w-4 h-4 text-red-950" />
                  <span>
                    {lang === 'gu'
                      ? (websiteSettings?.heroPrimaryCtaGu || t.heroRegisterBtn)
                      : (websiteSettings?.heroPrimaryCtaEn || t.heroRegisterBtn)}
                  </span>
                </Link>

                <Link
                  to="/events"
                  className="w-full sm:w-auto px-6 py-3.5 bg-red-900/90 hover:bg-red-800 text-amber-200 font-bold text-sm rounded-2xl border border-amber-400/50 shadow flex items-center justify-center gap-2 hover:scale-105 transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-amber-300" />
                  <span>
                    {lang === 'gu'
                      ? (websiteSettings?.heroSecondaryCtaGu || t.heroExploreBtn)
                      : (websiteSettings?.heroSecondaryCtaEn || t.heroExploreBtn)}
                  </span>
                </Link>
              </div>
            </div>
          </section>
        );

      case 'stats':
        return (
          <section key={sec.id} className="bg-white/95 backdrop-blur-md border-b border-amber-200 py-6 px-4">
            <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
              <div className="p-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-red-950 font-mono block">
                  {households.length}+
                </span>
                <span className="text-xs font-bold text-stone-600 uppercase tracking-wide">
                  {t.statFamilies}
                </span>
              </div>
              <div className="p-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-red-950 font-mono block">
                  {activeCommittee.length}
                </span>
                <span className="text-xs font-bold text-stone-600 uppercase tracking-wide">
                  {t.statCommittee}
                </span>
              </div>
              <div className="p-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-red-950 font-mono block">
                  ₹{(totalFunds / 100000).toFixed(1)} Lakh+
                </span>
                <span className="text-xs font-bold text-stone-600 uppercase tracking-wide">
                  {t.statFunds}
                </span>
              </div>
              <div className="p-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-red-950 font-mono block">
                  {websiteSettings?.estdYear || '2012'}
                </span>
                <span className="text-xs font-bold text-stone-600 uppercase tracking-wide">
                  {t.estdLabel}
                </span>
              </div>
            </div>
          </section>
        );

      case 'about': {
        const pillars = websiteSettings?.pillars || [];
        return (
          <section key={sec.id} className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-red-900">
                {lang === 'gu'
                  ? (sec.badgeGu || websiteSettings?.aboutSubtitleGu || t.aboutSubtitle)
                  : (sec.badgeEn || websiteSettings?.aboutSubtitleEn || t.aboutSubtitle)}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-stone-900 font-cinzel">
                {lang === 'gu'
                  ? (sec.titleGu || websiteSettings?.aboutTitleGu || t.aboutTitle)
                  : (sec.titleEn || websiteSettings?.aboutTitleEn || t.aboutTitle)}
              </h2>
              <div className="w-16 h-1 bg-amber-500 mx-auto mt-2 rounded-full"></div>
            </div>

            <div className={`grid grid-cols-1 ${pillars.length > 0 ? 'md:grid-cols-2' : 'max-w-3xl mx-auto'} gap-8 items-center`}>
              <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed font-sans">
                <p className="bg-amber-50/50 p-4 rounded-2xl border-l-4 border-red-700">
                  {lang === 'gu'
                    ? (websiteSettings?.aboutText1Gu || t.aboutText1)
                    : (websiteSettings?.aboutText1En || t.aboutText1)}
                </p>
                <p>
                  {lang === 'gu'
                    ? (websiteSettings?.aboutText2Gu || t.aboutText2)
                    : (websiteSettings?.aboutText2En || t.aboutText2)}
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <Link
                    to="/committee"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-red-900 hover:text-amber-800"
                  >
                    <span>{lang === 'gu' ? 'કારોબારી સમિતિના સભ્યો જુઓ' : 'Meet Committee Leadership'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Dynamic Pillars (0, 1, 2, 3, 4, 5+ boxes) */}
              {pillars.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {pillars.map((pil, idx) => {
                    const iconDef = PILLAR_ICONS[pil.icon] || PILLAR_ICONS.Activity;
                    const IconComp = iconDef.Icon;
                    return (
                      <div key={pil.id || idx} className="p-4 rounded-2xl bg-white border border-amber-300 shadow-md space-y-1.5">
                        <IconComp className={`w-5 h-5 ${iconDef.color}`} />
                        <h3 className="text-xs font-bold text-stone-900">
                          {lang === 'gu' ? (pil.titleGu || pil.titleEn) : (pil.titleEn || pil.titleGu)}
                        </h3>
                        <p className="text-[11px] text-stone-500 leading-normal">
                          {lang === 'gu' ? (pil.descGu || pil.descEn) : (pil.descEn || pil.descGu)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        );
      }

      case 'featured_event':
        if (!featuredEvent) return null;
        return (
          <section key={sec.id} className="bg-red-950 text-white py-14 px-4 sm:px-6 lg:px-8 border-y-2 border-amber-500/40">
            <div className="max-w-6xl mx-auto space-y-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-amber-500/30 pb-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                    {lang === 'gu' ? (sec.badgeGu || t.heroMegaEventBadge) : (sec.badgeEn || t.heroMegaEventBadge)}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white font-cinzel mt-1">
                    {lang === 'gu' && featuredEvent.titleGuj ? featuredEvent.titleGuj : featuredEvent.title}
                  </h2>
                </div>

                <Link
                  to="/events"
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:text-white"
                >
                  <span>{lang === 'gu' ? 'બધા કાર્યક્રમો જુઓ' : 'View All Events'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-red-900/60 p-4 rounded-xl border border-amber-400/30 flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-amber-300" />
                  <div>
                    <span className="text-[10px] text-amber-300 uppercase block font-bold">Date</span>
                    <strong className="text-sm text-white">{featuredEvent.dateString} ({featuredEvent.dayString})</strong>
                  </div>
                </div>

                <div className="bg-red-900/60 p-4 rounded-xl border border-amber-400/30 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-amber-300" />
                  <div>
                    <span className="text-[10px] text-amber-300 uppercase block font-bold">Time</span>
                    <strong className="text-sm text-white">{featuredEvent.timeString}</strong>
                  </div>
                </div>

                <div className="bg-red-900/60 p-4 rounded-xl border border-amber-400/30 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-amber-300" />
                  <div>
                    <span className="text-[10px] text-amber-300 uppercase block font-bold">Venue</span>
                    <strong className="text-xs sm:text-sm text-white line-clamp-1">
                      {lang === 'gu' && featuredEvent.venueGuj ? featuredEvent.venueGuj : featuredEvent.venue}
                    </strong>
                  </div>
                </div>
              </div>

              {featuredEvent.targetIsoDate && (
                <div className="pt-2">
                  <CountdownTimer targetDate={featuredEvent.targetIsoDate} />
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-amber-500/20">
                <p className="text-xs text-stone-200 max-w-xl">
                  {lang === 'gu' && featuredEvent.descriptionGuj ? featuredEvent.descriptionGuj : featuredEvent.description}
                </p>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  {featuredEvent.requiresPass !== false ? (
                    <button
                      onClick={() => setIsRegModalOpen(true)}
                      className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm shadow-xl flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
                    >
                      <Ticket className="w-4 h-4 text-red-950" />
                      <span>{lang === 'gu' ? 'પાસ નોંધણી કરો' : 'Register Now'}</span>
                    </button>
                  ) : (
                    <span className="px-4 py-2.5 rounded-xl bg-emerald-900/90 text-emerald-200 font-bold text-xs border border-emerald-500/50">
                      {lang === 'gu' ? 'ઓપન એન્ટ્રી • પાસ જરૂરી નથી' : 'Open Entry • No Pass Required'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </section>
        );

      case 'news_preview': {
        const limit = sec.maxItems || 3;
        return (
          <section key={sec.id} className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-amber-300 pb-3">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-red-900">
                  {lang === 'gu' ? (sec.badgeGu || 'સમાચાર અને પરિપત્રો') : (sec.badgeEn || 'Updates & Bulletins')}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-cinzel">
                  {lang === 'gu' ? (sec.titleGu || t.newsTitle) : (sec.titleEn || t.newsTitle)}
                </h2>
              </div>

              <Link
                to="/news"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-red-900 hover:text-amber-800"
              >
                <span>{t.newsViewAll}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {publishedNews.slice(0, limit).map((item) => (
                <div
                  key={item.id}
                  className="bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-stone-200 hover:border-amber-400 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded font-bold uppercase text-[10px] bg-red-50 text-red-900 border border-red-200">
                        {item.category}
                      </span>
                      <span className="text-stone-400 font-mono">{item.publishDate}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-stone-900 line-clamp-2">
                      {lang === 'gu' && item.titleGuj ? item.titleGuj : item.title}
                    </h3>
                    <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                      {lang === 'gu' && item.contentGuj ? item.contentGuj : item.content}
                    </p>
                  </div>

                  <Link
                    to="/news"
                    className="text-xs font-bold text-red-900 hover:underline pt-2 border-t border-stone-100 inline-flex items-center gap-1"
                  >
                    <span>{lang === 'gu' ? 'સંપૂર્ણ વાંચો' : 'Read Full'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        );
      }

      case 'gallery': {
        const limit = sec.maxItems || 4;
        const galleryItems = (mediaItems || []).slice(0, limit);
        if (galleryItems.length === 0) return null;
        return (
          <section key={sec.id} className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-amber-300 pb-3">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-red-900 inline-flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? (sec.badgeGu || 'યાદગાર ક્ષણો') : (sec.badgeEn || 'Memories & Highlights')}</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-cinzel">
                  {lang === 'gu' ? (sec.titleGu || 'સમાજ ફોટો ગેલેરી') : (sec.titleEn || 'Samaj Photo Gallery')}
                </h2>
                {(sec.subtitleEn || sec.subtitleGu) && (
                  <p className="text-xs text-stone-600 mt-0.5">
                    {lang === 'gu' ? (sec.subtitleGu || sec.subtitleEn) : (sec.subtitleEn || sec.subtitleGu)}
                  </p>
                )}
              </div>
              <Link to="/events" className="inline-flex items-center gap-1 text-xs font-bold text-red-900 hover:text-amber-800">
                <span>{lang === 'gu' ? 'કાર્યક્રમ ગેલેરી' : 'Events & Gallery'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {galleryItems.map((media) => (
                <div key={media.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-amber-200 hover:border-amber-400 transition-all group">
                  <div className="h-40 sm:h-44 overflow-hidden bg-stone-100 relative">
                    <img
                      src={media.url}
                      alt={media.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 left-2 bg-red-950/85 text-amber-300 text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                      {media.category}
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-bold text-stone-800 line-clamp-1">{media.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      }

      case 'committee_preview': {
        const limit = sec.maxItems || 4;
        return (
          <section key={sec.id} className="bg-amber-50/50 py-14 px-4 sm:px-6 lg:px-8 border-y border-amber-200">
            <div className="max-w-6xl mx-auto space-y-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-amber-300 pb-3">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-red-900">
                    {lang === 'gu' ? (sec.badgeGu || 'સમાજ નેતૃત્વ') : (sec.badgeEn || 'Samaj Leadership')}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-cinzel">
                    {lang === 'gu' ? (sec.titleGu || t.committeeTitle) : (sec.titleEn || t.committeeTitle)}
                  </h2>
                </div>

                <Link
                  to="/committee"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-red-900 hover:text-amber-800"
                >
                  <span>{lang === 'gu' ? `સંપૂર્ણ સમિતિ જુઓ (${activeCommittee.length})` : `View Full Committee (${activeCommittee.length})`}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {activeCommittee.slice(0, limit).map((member) => (
                  <div
                    key={member.id}
                    className="bg-white rounded-2xl p-4 shadow-md border border-stone-200 hover:border-amber-400 transition-all flex flex-col justify-between text-center space-y-3"
                  >
                    <div className="space-y-2">
                      <img
                        src={member.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80"}
                        alt={member.name}
                        className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-amber-400 shadow-sm"
                      />
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-red-900 bg-red-50 px-2 py-0.5 rounded-full inline-block">
                          {lang === 'gu' && member.roleGuj ? member.roleGuj : member.role}
                        </span>
                        <h3 className="text-sm font-bold text-stone-900 mt-1">
                          {lang === 'gu' && member.nameGuj ? member.nameGuj : member.name}
                        </h3>
                        <span className="text-[11px] text-stone-500 block">
                          {lang === 'gu' ? 'વતન: ' : 'Native: '}{lang === 'gu' && member.nativePlaceGuj ? member.nativePlaceGuj : member.nativePlace}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-stone-100 flex items-center justify-center">
                      <a
                        href={`tel:${member.phone.replace(/[^0-9+]/g, '')}`}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-lg transition-colors"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{member.phone}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      }

      case 'donations_preview':
        return (
          <section key={sec.id} className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8">
            <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 rounded-3xl p-6 sm:p-10 text-white border-2 border-amber-400 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-3 text-center md:text-left max-w-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  {lang === 'gu' ? (sec.badgeGu || 'પવિત્ર સહાય') : (sec.badgeEn || 'Noble Cause • પવિત્ર સહાય')}
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-cinzel">
                  {lang === 'gu' ? (sec.titleGu || t.donationsTitle) : (sec.titleEn || t.donationsTitle)}
                </h2>
                <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-sans">
                  {lang === 'gu'
                    ? (sec.contentGu || sec.subtitleGu || 'તાત્કાલિક તબીબી સહાય, ઉચ્ચ શિક્ષણ શિષ્યવૃત્તિ અને અમદાવાદમાં ભવ્ય સમાજ ભવન નિર્માણમાં સહયોગી બનો.')
                    : (sec.contentEn || sec.subtitleEn || 'Support critical medical emergency cases, higher education scholarships, and the landmark Samaj Bhavan project in Ahmedabad. Eligible for Section 80G tax benefits.')}
                </p>
                <div className="pt-2">
                  <Link
                    to="/donations"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm rounded-xl shadow-lg transition-transform hover:scale-105"
                  >
                    <span>{lang === 'gu' ? 'દાન વિગત અને દાનવીર યાદી જુઓ' : 'View Full Details & Danveer Yadi'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Quick QR Snapshot */}
              <div className="bg-white p-4 rounded-2xl shadow-xl text-stone-900 flex flex-col items-center text-center max-w-xs border-2 border-amber-300">
                {activeDonation.qrImageUrl ? (
                  <img
                    src={activeDonation.qrImageUrl}
                    alt="Official Samaj Donation QR Code"
                    className="w-36 h-36 object-contain rounded-xl"
                  />
                ) : (
                  <QrCode className="w-32 h-32 text-red-950" />
                )}
                <span className="text-xs font-mono font-bold text-red-950 mt-2">
                  {activeDonation.upiId}
                </span>
                <span className="text-[10px] text-stone-500 mt-0.5">
                  Scan with GPay, PhonePe, Paytm, BHIM
                </span>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-mandala">
      {orderedHomeSections.map((sec) =>
        sec.kind === 'custom'
          ? <CustomSectionBlock key={sec.id} section={sec} />
          : renderBuiltinSection(sec)
      )}

      {/* Registration Modal */}
      <EventRegistrationModal
        isOpen={isRegModalOpen}
        onClose={() => setIsRegModalOpen(false)}
        event={featuredEvent}
      />
    </div>
  );
}
