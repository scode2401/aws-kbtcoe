import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Send,
  Users,
  Sparkles,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { publicApi } from '../api/client.ts';
import type { ClubMeta, FaqItem } from '../types.ts';

interface JoinSectionProps {
  club: ClubMeta;
  faqs: FaqItem[];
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
const INTEREST_OPTIONS = [
  'Cloud Computing',
  'Artificial Intelligence & ML',
  'DevOps',
  'Serverless Computing',
  'Cybersecurity',
  'Cloud Architecture',
];
const ROLE_OPTIONS = [
  'General Builder',
  'Technical Team',
  'Events & Operations Team',
  'Media & Outreach Team',
  'Documentation & Reporting',
];

export function JoinSection({ club, faqs }: JoinSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [prn, setPrn] = useState('');
  const [year, setYear] = useState('SE');
  const [branch, setBranch] = useState('Computer Engineering');
  const [rolePreference, setRolePreference] = useState('General Builder');
  const [profileUrl, setProfileUrl] = useState('');
  const [interests, setInterests] = useState<string[]>(['Cloud Computing']);
  const [motivation, setMotivation] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [appId, setAppId] = useState<string | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id ?? '');

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);
    try {
      const res = await publicApi.submitMembership({
        name,
        email,
        phone,
        prn,
        year,
        branch,
        interests: interests.length ? interests : ['Cloud Computing'],
        rolePreference,
        profileUrl,
        motivation,
      });
      setSuccessMsg(res.message);
      setAppId(res.application.id);
      setName('');
      setEmail('');
      setPhone('');
      setPrn('');
      setProfileUrl('');
      setMotivation('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="join" className="bg-[#F4F7FA] bg-light-grid py-20 text-[#051723] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#051723]/12 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#088a65]">
            09 · Join the Community
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#051723] sm:text-4xl">
            Start Building With {club.collegeShort}&apos;s Cloud Community
          </h2>
          <p className="mt-3 text-base text-[#465E73]">
            Free to join. Beginner-friendly. Submit your membership application below and plug straight into our Discord, labs, and study cohorts.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Why Join, Who Can Participate, Quick Community Links */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#dce5ee] bg-[#051723] p-7 text-white shadow-lg">
              <div className="flex items-center gap-2.5 text-[#19F8B9]">
                <Sparkles className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold">Why Join AWS SBG?</h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-[#dce8f1]">
                {club.whyJoin.map((reason) => (
                  <li key={reason} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#19F8B9]" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#dce5ee] bg-white p-7 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#051723]">
                <Users className="h-5 w-5 text-[#FF9900]" />
                <h3 className="font-display text-lg font-bold">Who Can Participate?</h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#465E73]">
                {club.whoCanJoin.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0bd198]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Community Channels */}
              <div className="mt-6 border-t border-[#ebf0f5] pt-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#5c7285]">
                  Direct Community Channels
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {[
                    { label: 'AWS Builder Center', url: club.communityUrl },
                    { label: 'Discord Server', url: club.discordUrl },
                    { label: 'WhatsApp Group', url: club.whatsappUrl },
                    { label: 'GitHub Org', url: club.githubUrl },
                  ]
                    .filter((ch) => Boolean(ch.url))
                    .map((ch) => (
                      <a
                        key={ch.label}
                        href={ch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between gap-1 rounded-xl border border-[#dce5ee] bg-[#f4f7fa] px-3 py-2 text-xs font-semibold text-[#051723] transition hover:border-[#051723] hover:bg-[#051723] hover:text-[#19F8B9]"
                      >
                        <span className="truncate">{ch.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Membership Application Form */}
          <div className="rounded-3xl border border-[#dce5ee] bg-white p-6 shadow-md sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-bold text-[#051723]">
              Membership Application
            </h3>
            <p className="mt-1 text-sm text-[#5c7285]">
              Takes under 2 minutes. Our leads review applications weekly.
            </p>

            {successMsg && (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-2xl border border-[#0bd198]/45 bg-[#19F8B9]/12 p-4 text-sm text-[#054534]"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#088a65]" />
                <div>
                  <div className="font-bold">{successMsg}</div>
                  {appId && (
                    <div className="mt-1 text-xs opacity-90">
                      Reference ID: <code className="font-mono font-semibold">{appId}</code>
                    </div>
                  )}
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-800"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="join-name" className="mb-1 block text-xs font-semibold text-[#051723]">
                    Full Name *
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Deshmukh"
                    className="w-full rounded-xl border border-[#cdd8e3] bg-[#fbfdfe] px-3.5 py-2.5 text-sm text-[#051723] focus:border-[#0bd198] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/30"
                  />
                </div>
                <div>
                  <label htmlFor="join-email" className="mb-1 block text-xs font-semibold text-[#051723]">
                    College / Personal Email *
                  </label>
                  <input
                    id="join-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@kbtcoe.org"
                    className="w-full rounded-xl border border-[#cdd8e3] bg-[#fbfdfe] px-3.5 py-2.5 text-sm text-[#051723] focus:border-[#0bd198] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/30"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="join-phone" className="mb-1 block text-xs font-semibold text-[#051723]">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="join-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-[#cdd8e3] bg-[#fbfdfe] px-3.5 py-2.5 text-sm text-[#051723] focus:border-[#0bd198] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/30"
                  />
                </div>
                <div>
                  <label htmlFor="join-prn" className="mb-1 block text-xs font-semibold text-[#051723]">
                    PRN / Roll No.
                  </label>
                  <input
                    id="join-prn"
                    type="text"
                    value={prn}
                    onChange={(e) => setPrn(e.target.value)}
                    placeholder="KBT24CE001"
                    className="w-full rounded-xl border border-[#cdd8e3] bg-[#fbfdfe] px-3.5 py-2.5 text-sm text-[#051723] focus:border-[#0bd198] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/30"
                  />
                </div>
                <div>
                  <label htmlFor="join-year" className="mb-1 block text-xs font-semibold text-[#051723]">
                    Academic Year *
                  </label>
                  <select
                    id="join-year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full rounded-xl border border-[#cdd8e3] bg-[#fbfdfe] px-3.5 py-2.5 text-sm text-[#051723] focus:border-[#0bd198] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/30"
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="join-branch" className="mb-1 block text-xs font-semibold text-[#051723]">
                    Branch / Department *
                  </label>
                  <select
                    id="join-branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full rounded-xl border border-[#cdd8e3] bg-[#fbfdfe] px-3.5 py-2.5 text-sm text-[#051723] focus:border-[#0bd198] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/30"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="join-role" className="mb-1 block text-xs font-semibold text-[#051723]">
                    Preferred Track / Team
                  </label>
                  <select
                    id="join-role"
                    value={rolePreference}
                    onChange={(e) => setRolePreference(e.target.value)}
                    className="w-full rounded-xl border border-[#cdd8e3] bg-[#fbfdfe] px-3.5 py-2.5 text-sm text-[#051723] focus:border-[#0bd198] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/30"
                  >
                    {ROLE_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-semibold text-[#051723]">
                  Cloud Domains You Want to Explore
                </div>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((item) => {
                    const checked = interests.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleInterest(item)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                          checked
                            ? 'border-[#051723] bg-[#051723] text-[#19F8B9]'
                            : 'border-[#dce5ee] bg-[#f4f7fa] text-[#465E73] hover:border-[#051723]/30'
                        }`}
                      >
                        {checked ? '✓ ' : ''}
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="join-profile" className="mb-1 block text-xs font-semibold text-[#051723]">
                  GitHub or LinkedIn URL (optional)
                </label>
                <input
                  id="join-profile"
                  type="url"
                  value={profileUrl}
                  onChange={(e) => setProfileUrl(e.target.value)}
                  placeholder="https://github.com/your-handle"
                  className="w-full rounded-xl border border-[#cdd8e3] bg-[#fbfdfe] px-3.5 py-2.5 text-sm text-[#051723] focus:border-[#0bd198] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/30"
                />
              </div>

              <div>
                <label htmlFor="join-motivation" className="mb-1 block text-xs font-semibold text-[#051723]">
                  Why do you want to join AWS SBG? *
                </label>
                <textarea
                  id="join-motivation"
                  rows={3}
                  required
                  minLength={15}
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  placeholder="Share what excites you about cloud computing, AI, DevOps, or community building..."
                  className="w-full rounded-xl border border-[#cdd8e3] bg-[#fbfdfe] px-3.5 py-2.5 text-sm text-[#051723] focus:border-[#0bd198] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/30"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF9900] px-6 py-3.5 text-sm font-bold text-[#051723] glow-orange transition hover:bg-[#FFB038] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    <Send className="h-4.5 w-4.5" />
                    Submit Membership Application
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        {faqs.length > 0 && (
          <div id="faqs" className="mx-auto mt-16 max-w-4xl">
            <div className="text-center">
              <h3 className="font-display text-2xl font-bold text-[#051723]">
                Frequently Asked Questions
              </h3>
              <p className="mt-2 text-sm text-[#5c7285]">
                Quick answers about membership, Free Tier safety, RSVPs, and certifications.
              </p>
            </div>
            <div className="mt-7 space-y-3">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-[#dce5ee] bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#f8fafc]"
                    >
                      <span className="font-display text-sm font-bold text-[#051723] sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#088a65] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#ebf0f5] px-5 pb-5 pt-3 text-sm leading-relaxed text-[#465E73]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
