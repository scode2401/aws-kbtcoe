import { useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Search,
  CheckCircle2,
  X,
  Sparkles,
  Trophy,
  Terminal,
  Rocket,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import type { EventCategory, EventWithCounts } from '../types.ts';

interface EventsSectionProps {
  events: EventWithCounts[];
  onRsvp: (event: EventWithCounts) => void;
}

const TABS: { id: 'all' | EventCategory; label: string }[] = [
  { id: 'all', label: 'All Events' },
  { id: 'upcoming', label: 'Upcoming Events' },
  { id: 'workshop', label: 'Workshops & Webinars' },
  { id: 'hackathon', label: 'Hackathons' },
  { id: 'past', label: 'Past Events' },
];

function formatDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function EventVisual({ event }: { event: EventWithCounts }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (event.imageUrl && !event.imageUrl.startsWith('svg:') && !imgFailed) {
    return (
      <img
        src={event.imageUrl}
        alt={event.title}
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    );
  }

  const theme = event.imageUrl.startsWith('svg:') ? event.imageUrl.slice(4) : event.category;
  const Icon =
    theme === 'hackathon'
      ? Trophy
      : theme === 'genai'
      ? Sparkles
      : theme === 'devops'
      ? Cpu
      : theme === 'launch'
      ? Rocket
      : event.category === 'past'
      ? ShieldCheck
      : Terminal;

  const isOrange = theme === 'hackathon' || theme === 'devops' || theme === 'launch';

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#051723] bg-circuit-grid">
      <div
        className={`pointer-events-none absolute h-36 w-36 rounded-full blur-2xl ${
          isOrange ? 'bg-[#FF9900]/20' : 'bg-[#19F8B9]/20'
        }`}
      />
      <div className="relative flex items-center gap-4">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl border ${
            isOrange
              ? 'border-[#FF9900]/45 bg-[#FF9900]/12 text-[#FF9900]'
              : 'border-[#19F8B9]/45 bg-[#19F8B9]/12 text-[#19F8B9]'
          }`}
        >
          <Icon className="h-8 w-8" />
        </div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CB3C5]">
            AWS SBG · KBTCOE
          </div>
          <div className="mt-1 font-display text-sm font-bold text-white">
            {event.typeLabel}
          </div>
        </div>
      </div>
    </div>
  );
}

export function EventsSection({ events, onRsvp }: EventsSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | EventCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<EventWithCounts | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      const matchTab = activeTab === 'all' || e.category === activeTab;
      if (!matchTab) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.tags.some((t) => t.toLowerCase().includes(q)) ||
        e.venue.toLowerCase().includes(q)
      );
    });
  }, [events, activeTab, query]);

  return (
    <section id="events" className="bg-[#F4F7FA] bg-light-grid py-20 text-[#051723] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#051723]/12 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#088a65]">
              05 · Events & Experiences
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#051723] sm:text-4xl">
              Learn by Shipping Together
            </h2>
            <p className="mt-3 text-base text-[#465E73]">
              Reserve seats for upcoming meetups, hands-on workshops, webinars, and hackathons — or browse highlights and takeaways from past KBTCOE sessions.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647b8e]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events or topics..."
              aria-label="Search events"
              className="w-full rounded-xl border border-[#cdd8e3] bg-white py-2.5 pl-10 pr-4 text-sm text-[#051723] placeholder:text-[#7c92a4] focus:border-[#0bd198] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/35"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            const count =
              tab.id === 'all'
                ? events.length
                : events.filter((e) => e.category === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-[#051723] bg-[#051723] text-[#19F8B9] shadow-sm'
                    : 'border-[#dce5ee] bg-white text-[#465E73] hover:border-[#051723]/30 hover:text-[#051723]'
                }`}
              >
                {tab.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    active ? 'bg-[#19F8B9]/20 text-[#19F8B9]' : 'bg-[#eff3f7] text-[#5c7285]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Events Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-[#c7d4e0] bg-white p-12 text-center">
            <p className="font-display text-base font-bold text-[#051723]">
              No matching events found
            </p>
            <p className="mt-1 text-sm text-[#5c7285]">
              Try switching category tabs or clearing your search filter.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => {
              const isPast = event.category === 'past';
              const pct = Math.min(100, Math.round((event.rsvpCount / Math.max(1, event.capacity)) * 100));
              const isFull = event.rsvpCount >= event.capacity;

              return (
                <article
                  key={event.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#dce5ee] bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#051723]/25 hover:shadow-xl"
                >
                  {/* Visual Cover / Photo Slot */}
                  <div className="relative h-44 w-full overflow-hidden bg-[#051723]">
                    <EventVisual event={event} />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          isPast
                            ? 'bg-[#051723]/85 text-[#CBDCE8] ring-1 ring-white/20'
                            : event.category === 'hackathon'
                            ? 'bg-[#FF9900] text-[#051723]'
                            : 'bg-[#19F8B9] text-[#051723]'
                        }`}
                      >
                        {event.typeLabel}
                      </span>
                    </div>
                    <span className="absolute right-4 top-4 rounded-full bg-[#051723]/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                      {event.mode}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#5c7285]">
                      <span className="inline-flex items-center gap-1 text-[#051723]">
                        <Calendar className="h-3.5 w-3.5 text-[#088a65]" />
                        {formatDate(event.date)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#c77400]" />
                        {event.time}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#051723]">
                      {event.title}
                    </h3>

                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#465E73]">
                      {event.summary}
                    </p>

                    <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[#5c7285]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#051723]" />
                      <span className="truncate">{event.venue}</span>
                    </div>

                    {/* Tags */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {event.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#eff4f8] px-2 py-0.5 text-[11px] font-medium text-[#355066]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Seat Bar (for active events) */}
                    {!isPast && event.rsvpEnabled && (
                      <div className="mt-4 rounded-xl bg-[#f4f7fa] p-3">
                        <div className="flex items-center justify-between text-[11px] font-semibold">
                          <span className="inline-flex items-center gap-1 text-[#051723]">
                            <Users className="h-3.5 w-3.5 text-[#088a65]" />
                            {event.rsvpCount} / {event.capacity} registered
                          </span>
                          <span className={isFull ? 'text-[#c77400]' : 'text-[#088a65]'}>
                            {isFull ? 'Waitlist open' : `${event.capacity - event.rsvpCount} seats left`}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#dce5ee]">
                          <div
                            className={`h-full rounded-full transition-all ${
                              isFull ? 'bg-[#FF9900]' : 'bg-[#0bd198]'
                            }`}
                            style={{ width: `${Math.max(4, pct)}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="mt-5 flex items-center gap-2.5">
                      {!isPast && event.rsvpEnabled ? (
                        <button
                          type="button"
                          onClick={() => onRsvp(event)}
                          className="flex-1 rounded-xl bg-[#FF9900] px-4 py-2.5 text-xs font-bold text-[#051723] transition hover:bg-[#FFB038] sm:text-sm"
                        >
                          {isFull ? 'Join Waitlist' : 'Register / RSVP'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(event)}
                          className="flex-1 rounded-xl bg-[#051723] px-4 py-2.5 text-xs font-semibold text-[#19F8B9] transition hover:bg-[#0c293c] sm:text-sm"
                        >
                          View Recap & Takeaways
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(event)}
                        className="rounded-xl border border-[#cdd8e3] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#051723] transition hover:border-[#051723]/40 hover:bg-[#f4f7fa] sm:text-sm"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Event Details & Past Takeaways Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04111a]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-detail-title"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#163c56] bg-[#081e2d] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 overflow-hidden bg-[#051723]">
              <EventVisual event={selectedEvent} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081e2d] via-transparent to-transparent" />
              <button
                type="button"
                aria-label="Close event details"
                onClick={() => setSelectedEvent(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#051723]/85 text-white ring-1 ring-white/15 transition hover:text-[#19F8B9]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[#19F8B9]/15 px-3 py-1 text-[#19F8B9]">
                  {selectedEvent.typeLabel}
                </span>
                <span className="rounded-full bg-[#0c293c] px-3 py-1 text-[#CBDCE8]">
                  {selectedEvent.level}
                </span>
                <span className="rounded-full bg-[#0c293c] px-3 py-1 text-[#CBDCE8]">
                  {selectedEvent.mode}
                </span>
              </div>

              <h3 id="event-detail-title" className="mt-4 font-display text-2xl font-bold text-white">
                {selectedEvent.title}
              </h3>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#9CB3C5]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#19F8B9]" />
                  {formatDate(selectedEvent.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#FF9900]" />
                  {selectedEvent.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#19F8B9]" />
                  {selectedEvent.venue}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#CBDCE8]">
                {selectedEvent.summary}
              </p>

              <p className="mt-3 text-xs text-[#9CB3C5]">
                <strong className="text-white">Speaker / Host:</strong> {selectedEvent.speaker}
              </p>

              {selectedEvent.highlights.length > 0 && (
                <div className="mt-6 rounded-2xl border border-[#163c56] bg-[#051723] p-5">
                  <h4 className="font-display text-sm font-bold text-[#19F8B9]">
                    Session Highlights
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#dce8f1]">
                    {selectedEvent.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#19F8B9]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedEvent.takeaways.length > 0 && (
                <div className="mt-4 rounded-2xl border border-[#163c56] bg-[#051723] p-5">
                  <h4 className="font-display text-sm font-bold text-[#FF9900]">
                    Key Takeaways
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#dce8f1]">
                    {selectedEvent.takeaways.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9900]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="rounded-xl border border-[#1d4663] px-4 py-2.5 text-sm font-semibold text-[#CBDCE8] transition hover:bg-[#0c293c]"
                >
                  Close
                </button>
                {selectedEvent.category !== 'past' && selectedEvent.rsvpEnabled && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = selectedEvent;
                      setSelectedEvent(null);
                      onRsvp(target);
                    }}
                    className="rounded-xl bg-[#FF9900] px-5 py-2.5 text-sm font-bold text-[#051723] transition hover:bg-[#FFB038]"
                  >
                    Reserve Your Seat
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
