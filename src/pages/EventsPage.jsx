import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Sparkles, 
  ExternalLink, 
  Ticket, 
  X, 
  ChevronRight,
  Building2,
  CalendarDays
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import CountdownTimer from '../components/CountdownTimer';
import EventRegistrationModal from '../components/EventRegistrationModal';
import { PageCustomSections } from '../components/CustomSectionRenderer';

export default function EventsPage() {
  const { lang, t } = useLanguage();
  const { events, eventRegistrations } = useData();
  const { currentUser, isLoggedIn } = useAuth();

  const cleanedUserPhone = (currentUser?.phone || '').replace(/[^0-9]/g, '').slice(-10);
  const myPasses = isLoggedIn && cleanedUserPhone
    ? (eventRegistrations || []).filter(r => (r.phone || '').replace(/[^0-9]/g, '').slice(-10) === cleanedUserPhone)
    : [];

  const [activeTab, setActiveTab] = useState('upcoming'); // 'upcoming' | 'past'
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registeringEvent, setRegisteringEvent] = useState(null);
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);

  const upcomingEvents = events.filter(e => e.status === 'upcoming' && e.isPublished !== false);
  const pastEvents = events.filter(e => e.status === 'completed' && e.isPublished !== false);

  const displayedEvents = activeTab === 'upcoming' ? upcomingEvents : pastEvents;

  return (
    <div className="flex-1 bg-mandala py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Banner */}
        <div className="glass-panel-dark text-amber-200 p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-amber-400/50 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-red-950 via-red-900 to-amber-950">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-red-900/80 px-3 py-1 rounded-full text-xs font-bold text-amber-300 border border-amber-400/40">
              <CalendarDays className="w-4 h-4 text-amber-300" />
              <span>Samaj Mahotsav • કાર્યક્રમો</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-cinzel">
              {t.eventsTitle}
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 max-w-xl font-sans">
              {t.eventsSubtitle}
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center bg-red-900/70 p-1.5 rounded-2xl border border-amber-400/40">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'upcoming'
                  ? 'bg-amber-400 text-red-950 shadow-md'
                  : 'text-amber-200 hover:text-white'
              }`}
            >
              {t.eventsUpcomingTab} ({upcomingEvents.length})
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'past'
                  ? 'bg-amber-400 text-red-950 shadow-md'
                  : 'text-amber-200 hover:text-white'
              }`}
            >
              {t.eventsPastTab} ({pastEvents.length})
            </button>
          </div>
        </div>

        {/* My Event Passes (Digital Backup for Lost Offline Pass) */}
        {myPasses.length > 0 && (
          <div className="bg-emerald-950 text-amber-100 rounded-3xl p-5 sm:p-6 border-2 border-amber-400 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-2">
              <div className="flex items-center gap-2">
                <Ticket className="w-5 h-5 text-amber-400" />
                <h2 className="text-base sm:text-lg font-black text-white font-cinzel">
                  {lang === 'gu' ? 'મારા ઇવેન્ટ પાસ (ઓફલાઇન પાસ બેકઅપ)' : 'My Event Passes (Digital Backup)'}
                </h2>
              </div>
              <span className="text-[11px] text-emerald-300 font-mono">One Pass Per Person</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {myPasses.map((p) => (
                <div key={p.id} className="bg-emerald-900/70 border border-amber-400/40 rounded-2xl p-4 flex items-center justify-between gap-3">
                  <div>
                    <strong className="text-sm text-white block">{p.eventName}</strong>
                    <span className="text-xs text-amber-200 block mt-0.5">
                      Regular: <strong>{p.regularPasses ?? 1}</strong> • Guest: <strong>{p.guestPasses ?? 0}</strong>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase text-emerald-300 block">Pass Numbers</span>
                    <span className="font-mono font-black text-base text-amber-300">{p.passCode || p.passId}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Featured Mega Event Highlight if Upcoming */}
        {activeTab === 'upcoming' && upcomingEvents.length > 0 && (
          <div className="bg-gradient-to-br from-red-950 via-red-900 to-amber-950 rounded-3xl p-6 sm:p-8 text-white border-2 border-amber-400 shadow-2xl space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-amber-400/30 pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Featured Function • મુખ્ય કાર્યક્રમ</span>
                </span>
                <h2 className="text-xl sm:text-3xl font-black text-white font-cinzel mt-1">
                  {lang === 'gu' && upcomingEvents[0].titleGuj ? upcomingEvents[0].titleGuj : upcomingEvents[0].title}
                </h2>
              </div>

              {upcomingEvents[0].targetIsoDate && (
                <div className="w-full md:w-auto">
                  <CountdownTimer targetDate={upcomingEvents[0].targetIsoDate} />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-red-900/60 p-4 rounded-xl border border-amber-400/30 flex items-center gap-3">
                <Calendar className="w-5 h-5 text-amber-300" />
                <div>
                  <span className="text-[10px] text-amber-300 uppercase block font-bold">Date</span>
                  <strong className="text-sm text-white">{upcomingEvents[0].dateString} ({upcomingEvents[0].dayString})</strong>
                </div>
              </div>

              <div className="bg-red-900/60 p-4 rounded-xl border border-amber-400/30 flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-300" />
                <div>
                  <span className="text-[10px] text-amber-300 uppercase block font-bold">Time</span>
                  <strong className="text-sm text-white">{upcomingEvents[0].timeString}</strong>
                </div>
              </div>

              <div className="bg-red-900/60 p-4 rounded-xl border border-amber-400/30 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-amber-300" />
                <div>
                  <span className="text-[10px] text-amber-300 uppercase block font-bold">Venue</span>
                  <strong className="text-xs sm:text-sm text-white line-clamp-1">{upcomingEvents[0].venue}</strong>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-xs text-stone-200 font-sans max-w-2xl leading-relaxed">
                {upcomingEvents[0].description}
              </p>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {upcomingEvents[0].requiresPass !== false ? (
                  <button
                    onClick={() => {
                      setRegisteringEvent(upcomingEvents[0]);
                      setIsRegModalOpen(true);
                    }}
                    className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-red-950 font-black text-xs sm:text-sm shadow-xl flex items-center gap-2 cursor-pointer border border-white transition-transform hover:scale-105 shrink-0"
                  >
                    <Ticket className="w-4 h-4 text-red-950" />
                    <span>{t.eventRegisterBtn}</span>
                  </button>
                ) : (
                  <span className="px-4 py-2.5 rounded-xl bg-emerald-900/90 text-emerald-200 font-bold text-xs border border-emerald-500/50 shrink-0">
                    {lang === 'gu' ? 'ઓપન એન્ટ્રી • પાસ જરૂરી નથી' : 'Open Entry • No Pass Required'}
                  </span>
                )}

                {upcomingEvents[0].mapsUrl && (
                  <a
                    href={upcomingEvents[0].mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-3 rounded-xl bg-red-900 hover:bg-red-800 text-amber-200 text-xs font-bold border border-amber-400/40 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t.eventViewMap}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border-2 border-stone-200 hover:border-amber-400 transition-all flex flex-col justify-between group space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                      evt.status === 'upcoming'
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : 'bg-stone-100 text-stone-700 border border-stone-200'
                    }`}
                  >
                    {evt.status === 'upcoming' ? t.statusUpcoming : t.statusCompleted}
                  </span>
                  <span className="text-red-900 font-mono font-bold text-xs">
                    {evt.dateString}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-stone-900 group-hover:text-red-900 transition-colors">
                  {lang === 'gu' && evt.titleGuj ? evt.titleGuj : evt.title}
                </h3>

                <div className="space-y-1.5 text-xs text-stone-600 bg-stone-50 p-3 rounded-xl border border-stone-100">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>{evt.timeString}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{evt.venue}</span>
                  </div>
                </div>

                <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                  {evt.description}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(evt)}
                  className="text-xs font-bold text-red-900 hover:text-amber-800 flex items-center gap-1 cursor-pointer"
                >
                  <span>{t.eventDetails}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                {evt.status === 'upcoming' && (
                  evt.requiresPass !== false ? (
                    <button
                      type="button"
                      onClick={() => {
                        setRegisteringEvent(evt);
                        setIsRegModalOpen(true);
                      }}
                      className="px-3 py-1.5 bg-red-900 hover:bg-red-800 text-amber-200 text-xs font-bold rounded-lg shadow-sm cursor-pointer"
                    >
                      Register
                    </button>
                  ) : (
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      {lang === 'gu' ? 'પાસ જરૂરી નથી' : 'Open Entry'}
                    </span>
                  )
                )}
              </div>
            </div>
          ))}
        </div>

        {displayedEvents.length === 0 && (
          <div className="text-center py-16 bg-white/80 rounded-3xl border border-stone-200 space-y-3">
            <Calendar className="w-12 h-12 text-stone-300 mx-auto" />
            <h3 className="text-base font-bold text-stone-700">
              {activeTab === 'upcoming' ? t.eventNoUpcoming : t.eventNoPast}
            </h3>
          </div>
        )}
      </div>

      {/* Expandable Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-amber-400">
            <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 text-amber-200 p-5 flex items-center justify-between border-b border-amber-500/40">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                {selectedEvent.category} Function
              </span>
              <button
                onClick={() => setSelectedEvent(null)}
                className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-red-900/60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-stone-900 font-cinzel">
                  {lang === 'gu' && selectedEvent.titleGuj ? selectedEvent.titleGuj : selectedEvent.title}
                </h2>
                <span className="text-xs text-red-900 font-bold block mt-1">
                  {selectedEvent.dateString} ({selectedEvent.dayString}) • {selectedEvent.timeString}
                </span>
              </div>

              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-700 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-800 shrink-0 mt-0.5" />
                <span>{selectedEvent.venue}</span>
              </div>

              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-sans">
                {selectedEvent.description}
              </p>

              {selectedEvent.highlights && selectedEvent.highlights.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <span className="text-xs font-bold text-red-950 block">
                    {t.eventHighlights}:
                  </span>
                  <div className="space-y-1.5">
                    {selectedEvent.highlights.map((h, i) => (
                      <div key={i} className="text-xs text-stone-600 flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-3">
                {selectedEvent.mapsUrl && (
                  <a
                    href={selectedEvent.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Google Maps</span>
                  </a>
                )}
                {selectedEvent.status === 'upcoming' && selectedEvent.requiresPass !== false && (
                  <button
                    onClick={() => {
                      const targetEvt = selectedEvent;
                      setSelectedEvent(null);
                      setRegisteringEvent(targetEvt);
                      setIsRegModalOpen(true);
                    }}
                    className="px-5 py-2 bg-red-900 hover:bg-red-800 text-amber-200 rounded-xl text-xs font-bold shadow flex items-center gap-1.5"
                  >
                    <Ticket className="w-3.5 h-3.5" />
                    <span>Register Now</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Custom Sections for Events Page */}
      <PageCustomSections page="events" />

      {/* Registration Modal */}
      <EventRegistrationModal
        isOpen={isRegModalOpen}
        onClose={() => setIsRegModalOpen(false)}
        event={registeringEvent}
      />
    </div>
  );
}
