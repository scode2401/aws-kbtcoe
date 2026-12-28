import { useState, type FormEvent } from 'react';
import { X, Calendar, MapPin, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { publicApi } from '../api/client.ts';
import type { EventWithCounts } from '../types.ts';

interface RsvpModalProps {
  event: EventWithCounts;
  onClose: () => void;
  onSuccess: (eventId: string, counts: { rsvpCount: number; waitlistCount: number }) => void;
}

const YEARS = ['FE', 'SE', 'TE', 'BE', 'MCA / PG'];
const BRANCHES = [
  'Computer Engineering',
  'Information Technology',
  'AI & Data Science',
  'Electronics & Telecommunication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Instrumentation Engineering',
];

export function RsvpModal({ event, onClose, onSuccess }: RsvpModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [year, setYear] = useState('SE');
  const [branch, setBranch] = useState('Computer Engineering');
  const [experience, setExperience] = useState('Beginner');
  const [questions, setQuestions] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    message: string;
    status: string;
    id: string;
  } | null>(null);

  const isFull = event.rsvpCount >= event.capacity;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await publicApi.submitRsvp(event.id, {
        name,
        email,
        phone,
        year,
        branch,
        experience,
        questions,
      });
      setConfirmation({
        message: res.message,
        status: res.rsvp.status,
        id: res.rsvp.id,
      });
      onSuccess(event.id, res.eventCounts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04111a]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#19F8B9]/30 bg-[#081e2d] p-6 text-white shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                isFull ? 'bg-[#FF9900]/15 text-[#FF9900]' : 'bg-[#19F8B9]/15 text-[#19F8B9]'
              }`}
            >
              {isFull ? 'Waitlist Registration' : 'Event RSVP'}
            </span>
            <h3 id="rsvp-modal-title" className="mt-2 font-display text-xl font-bold text-white">
              {event.title}
            </h3>
            <div className="mt-1.5 flex flex-wrap gap-3 text-xs text-[#9CB3C5]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#19F8B9]" />
                {event.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#FF9900]" />
                {event.venue}
              </span>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close RSVP modal"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1d4663] text-[#CBDCE8] transition hover:border-[#19F8B9] hover:text-[#19F8B9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {confirmation ? (
          <div className="mt-6 rounded-2xl border border-[#19F8B9]/40 bg-[#051723] p-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#19F8B9]" />
            <h4 className="mt-3 font-display text-lg font-bold text-white">
              {confirmation.status === 'confirmed' ? "You're In!" : 'Added to Waitlist'}
            </h4>
            <p className="mt-2 text-sm text-[#CBDCE8]">{confirmation.message}</p>
            <div className="mt-4 inline-block rounded-lg border border-[#163c56] bg-[#081e2d] px-3 py-1.5 font-mono text-xs text-[#19F8B9]">
              Pass ID: {confirmation.id}
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl bg-[#FF9900] py-2.5 text-sm font-bold text-[#051723] hover:bg-[#FFB038]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="rsvp-name" className="mb-1 block text-xs font-semibold text-[#CBDCE8]">
                Full Name *
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-[#1a435f] bg-[#051723] px-3.5 py-2.5 text-sm text-white placeholder:text-[#668499] focus:border-[#19F8B9] focus:outline-none"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="rsvp-email" className="mb-1 block text-xs font-semibold text-[#CBDCE8]">
                  Email *
                </label>
                <input
                  id="rsvp-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@kbtcoe.org"
                  className="w-full rounded-xl border border-[#1a435f] bg-[#051723] px-3.5 py-2.5 text-sm text-white placeholder:text-[#668499] focus:border-[#19F8B9] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="rsvp-phone" className="mb-1 block text-xs font-semibold text-[#CBDCE8]">
                  Phone (optional)
                </label>
                <input
                  id="rsvp-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-xl border border-[#1a435f] bg-[#051723] px-3.5 py-2.5 text-sm text-white placeholder:text-[#668499] focus:border-[#19F8B9] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="rsvp-year" className="mb-1 block text-xs font-semibold text-[#CBDCE8]">
                  Year *
                </label>
                <select
                  id="rsvp-year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full rounded-xl border border-[#1a435f] bg-[#051723] px-3.5 py-2.5 text-sm text-white focus:border-[#19F8B9] focus:outline-none"
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="rsvp-exp" className="mb-1 block text-xs font-semibold text-[#CBDCE8]">
                  Cloud Experience
                </label>
                <select
                  id="rsvp-exp"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full rounded-xl border border-[#1a435f] bg-[#051723] px-3.5 py-2.5 text-sm text-white focus:border-[#19F8B9] focus:outline-none"
                >
                  <option value="Beginner">Beginner (Brand new)</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced / Certified</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="rsvp-branch" className="mb-1 block text-xs font-semibold text-[#CBDCE8]">
                Branch *
              </label>
              <select
                id="rsvp-branch"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full rounded-xl border border-[#1a435f] bg-[#051723] px-3.5 py-2.5 text-sm text-white focus:border-[#19F8B9] focus:outline-none"
              >
                {BRANCHES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="rsvp-q" className="mb-1 block text-xs font-semibold text-[#CBDCE8]">
                Questions for the speaker (optional)
              </label>
              <textarea
                id="rsvp-q"
                rows={2}
                value={questions}
                onChange={(e) => setQuestions(e.target.value)}
                placeholder="Anything you'd love covered during the workshop?"
                className="w-full rounded-xl border border-[#1a435f] bg-[#051723] px-3.5 py-2 text-sm text-white placeholder:text-[#668499] focus:border-[#19F8B9] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[#1d4663] px-4 py-2.5 text-sm font-semibold text-[#CBDCE8] hover:bg-[#0c293c]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF9900] px-5 py-2.5 text-sm font-bold text-[#051723] transition hover:bg-[#FFB038] disabled:opacity-70"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {isFull ? 'Join Waitlist' : 'Confirm RSVP'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
