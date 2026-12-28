import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  X,
  Lock,
  LogOut,
  Plus,
  Trash2,
  Pencil,
  Download,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  LayoutDashboard,
  Building2,
  Calendar,
  Ticket,
  UserPlus,
  FolderGit2,
  Users,
  BookOpen,
  Trophy,
  HelpCircle,
  Share2,
  Loader2,
} from 'lucide-react';
import { adminApi } from '../api/client.ts';
import type {
  AdminOverview,
  AdminStatus,
  ApplicationStatus,
  ClubMeta,
  EventCategory,
  EventMode,
  EventWithCounts,
  FaqItem,
  HighlightCategory,
  HighlightItem,
  ProjectItem,
  ProjectStatus,
  ResourceCategory,
  ResourceItem,
  RsvpStatus,
  SkillLevel,
  SocialLink,
  TeamCategory,
  TeamMember,
} from '../types.ts';

interface AdminConsoleProps {
  open: boolean;
  onClose: () => void;
  onDataChanged: () => void;
}

type AdminTab =
  | 'overview'
  | 'club'
  | 'events'
  | 'rsvps'
  | 'applications'
  | 'projects'
  | 'team'
  | 'resources'
  | 'highlights'
  | 'faqs'
  | 'socials';

const TABS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'club', label: 'Club Info', icon: Building2 },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'rsvps', label: 'RSVPs', icon: Ticket },
  { id: 'applications', label: 'Applications', icon: UserPlus },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'resources', label: 'Resources', icon: BookOpen },
  { id: 'highlights', label: 'Highlights', icon: Trophy },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  { id: 'socials', label: 'Social Links', icon: Share2 },
];

const PRESET_TEAM_CATEGORIES = [
  'Community Leads',
  'Technical Team',
  'Events & Operations Team',
  'Media & Outreach Team',
  'Documentation & Reporting',
];

const PRESET_ROLES = [
  'Leader',
  'Co-Organiser',
  'Team Lead',
  'Member',
  'Faculty Advisor',
  'Coordinator',
];

const EVENT_IMAGE_PRESETS = [
  { label: 'Workshop Auditorium Photo', value: '/assets/images/event-workshop.png' },
  { label: 'Banner: GenAI / Bedrock', value: 'svg:genai' },
  { label: 'Banner: Hackathon', value: 'svg:hackathon' },
  { label: 'Banner: DevOps / CI-CD', value: 'svg:devops' },
  { label: 'Banner: Community Launch', value: 'svg:launch' },
];

const inputCls =
  'w-full rounded-xl border border-[#1a435f] bg-[#051723] px-3 py-2 text-xs text-white placeholder:text-[#5d7a8f] focus:border-[#19F8B9] focus:outline-none sm:text-sm';
const labelCls = 'mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#9CB3C5]';
const primaryBtn =
  'inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FF9900] px-4 py-2 text-xs font-bold text-[#051723] transition hover:bg-[#FFB038] disabled:opacity-60 sm:text-sm';
const ghostBtn =
  'inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1d4663] bg-[#081e2d] px-3.5 py-2 text-xs font-semibold text-[#CBDCE8] transition hover:border-[#19F8B9]/60 hover:text-[#19F8B9]';

export function AdminConsole({ open, onClose, onDataChanged }: AdminConsoleProps) {
  const [status, setStatus] = useState<AdminStatus | null>(null);
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<AdminTab>('overview');
  const [toast, setToast] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  // Auth form states
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  // Editable states
  const [clubDraft, setClubDraft] = useState<Partial<ClubMeta>>({});
  const [editingEvent, setEditingEvent] = useState<Partial<EventWithCounts> | null>(null);
  const [eventFilter, setEventFilter] = useState<'all' | 'active' | 'past'>('all');
  const [editingProject, setEditingProject] = useState<Partial<ProjectItem> | null>(null);
  const [editingMember, setEditingMember] = useState<Partial<TeamMember> | null>(null);
  const [editingResource, setEditingResource] = useState<Partial<ResourceItem> | null>(null);
  const [editingHighlight, setEditingHighlight] = useState<Partial<HighlightItem> | null>(null);
  const [editingFaq, setEditingFaq] = useState<Partial<FaqItem> | null>(null);
  const [editingSocial, setEditingSocial] = useState<Partial<SocialLink> | null>(null);

  const eventFormRef = useRef<HTMLFormElement | null>(null);
  const memberFormRef = useRef<HTMLFormElement | null>(null);

  const flash = useCallback((kind: 'ok' | 'err', text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((cur) => (cur?.text === text ? null : cur));
    }, 3500);
  }, []);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminApi.overview();
      setOverview(data);
      setClubDraft(data.club);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Could not load admin data.');
    } finally {
      setLoading(false);
    }
  }, [flash]);

  const checkStatus = useCallback(async () => {
    setLoading(true);
    setAuthError(null);
    try {
      const st = await adminApi.status();
      setStatus(st);
      if (st.authenticated) {
        await loadOverview();
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not reach admin API.');
    } finally {
      setLoading(false);
    }
  }, [loadOverview]);

  useEffect(() => {
    if (open) {
      void checkStatus();
    }
  }, [open, checkStatus]);

  if (!open) return null;

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      if (status?.mode === 'setup') {
        await adminApi.setup(password, confirmPassword);
      } else {
        await adminApi.login(password);
      }
      setPassword('');
      setConfirmPassword('');
      await checkStatus();
      onDataChanged();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await adminApi.logout();
    setOverview(null);
    await checkStatus();
  };

  const refreshAll = async (message: string) => {
    await loadOverview();
    onDataChanged();
    flash('ok', message);
  };

  const runAction = async (action: () => Promise<unknown>, okMessage: string) => {
    try {
      await action();
      await refreshAll(okMessage);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Action failed.');
    }
  };

  const saveClub = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await adminApi.updateClub(clubDraft);
      await refreshAll('Club metadata updated.');
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to save club info.');
    }
  };

  const saveEvent = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingEvent) return;
    try {
      if (editingEvent.id) {
        await adminApi.updateEvent(editingEvent.id, editingEvent);
        await refreshAll('Event updated.');
      } else {
        await adminApi.createEvent(editingEvent);
        await refreshAll('Event created.');
      }
      setEditingEvent(null);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to save event.');
    }
  };

  const saveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    try {
      if (editingProject.id) {
        await adminApi.updateProject(editingProject.id, editingProject);
        await refreshAll('Project updated.');
      } else {
        await adminApi.createProject(editingProject);
        await refreshAll('Project added.');
      }
      setEditingProject(null);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to save project.');
    }
  };

  const saveMember = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;
    try {
      if (editingMember.id) {
        await adminApi.updateTeamMember(editingMember.id, editingMember);
        await refreshAll('Team member updated.');
      } else {
        await adminApi.createTeamMember(editingMember);
        await refreshAll('Team member added.');
      }
      setEditingMember(null);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to save team member.');
    }
  };

  const saveResource = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingResource) return;
    try {
      if (editingResource.id) {
        await adminApi.updateResource(editingResource.id, editingResource);
        await refreshAll('Resource updated.');
      } else {
        await adminApi.createResource(editingResource);
        await refreshAll('Resource added.');
      }
      setEditingResource(null);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to save resource.');
    }
  };

  const saveHighlight = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingHighlight) return;
    try {
      if (editingHighlight.id) {
        await adminApi.updateHighlight(editingHighlight.id, editingHighlight);
        await refreshAll('Highlight updated.');
      } else {
        await adminApi.createHighlight(editingHighlight);
        await refreshAll('Highlight added.');
      }
      setEditingHighlight(null);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to save highlight.');
    }
  };

  const saveFaq = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingFaq) return;
    try {
      if (editingFaq.id) {
        await adminApi.updateFaq(editingFaq.id, editingFaq);
        await refreshAll('FAQ updated.');
      } else {
        await adminApi.createFaq(editingFaq);
        await refreshAll('FAQ added.');
      }
      setEditingFaq(null);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to save FAQ.');
    }
  };

  const saveSocial = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingSocial) return;
    try {
      if (editingSocial.id) {
        await adminApi.updateSocial(editingSocial.id, editingSocial);
        await refreshAll('Social link updated.');
      } else {
        await adminApi.createSocial(editingSocial);
        await refreshAll('Social link added.');
      }
      setEditingSocial(null);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to save social link.');
    }
  };

  const renderAuthGate = () => (
    <div className="mx-auto flex w-full max-w-md flex-col justify-center py-12 px-6">
      <div className="rounded-3xl border border-[#19F8B9]/30 bg-[#081e2d] p-7 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#051723] text-[#FF9900] ring-1 ring-[#FF9900]/40">
          <Lock className="h-5 w-5" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold text-white">
          {status?.mode === 'setup' ? 'Set Up Admin Password' : 'Admin Console Sign In'}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#9CB3C5] sm:text-sm">
          {status?.mode === 'setup'
            ? 'No ADMIN_PASSCODE env var is set. Create a strong admin password (min 8 characters) to secure this chapter portal.'
            : status?.mode === 'env'
            ? 'Sign in with the ADMIN_PASSCODE configured in your server environment.'
            : 'Enter your AWS SBG chapter admin password to manage events, RSVPs, members, projects, and resources.'}
        </p>

        {authError && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="admin-pass" className={labelCls}>
              {status?.mode === 'setup' ? 'New Admin Password' : 'Admin Passcode'}
            </label>
            <input
              id="admin-pass"
              type="password"
              required
              minLength={status?.mode === 'setup' ? 8 : 1}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter passcode"
              className={inputCls}
            />
          </div>

          {status?.mode === 'setup' && (
            <div>
              <label htmlFor="admin-pass-confirm" className={labelCls}>
                Confirm Password
              </label>
              <input
                id="admin-pass-confirm"
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className={inputCls}
              />
            </div>
          )}

          <button type="submit" disabled={authBusy} className={`${primaryBtn} w-full py-2.5`}>
            {authBusy && <Loader2 className="h-4 w-4 animate-spin" />}
            {status?.mode === 'setup' ? 'Create Password & Enter' : 'Unlock Admin Console'}
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04111a]/88 p-2 backdrop-blur-md sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="AWS SBG Admin Console"
    >
      <div className="flex h-full max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-[#19F8B9]/30 bg-[#051723] text-white shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#163c56] bg-[#081e2d] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-[#051723] ring-1 ring-[#19F8B9]/40">
              <img src="/assets/images/logo.png" alt="AWS SBG" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="font-display text-sm font-bold text-white sm:text-base">
                Admin Console
              </div>
              <div className="text-[11px] text-[#19F8B9]">
                AWS Student Builder Group · Persistent Store
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {status?.authenticated && (
              <>
                <button type="button" onClick={() => void loadOverview()} className={ghostBtn}>
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
                <button type="button" onClick={() => void handleLogout()} className={ghostBtn}>
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </>
            )}
            <button
              type="button"
              aria-label="Close Admin Console"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#1d4663] text-[#CBDCE8] hover:border-[#19F8B9] hover:text-[#19F8B9]"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Vercel ephemeral storage notice */}
        {status?.storageMode === 'vercel-ephemeral' && (
          <div className="flex items-start gap-2 border-b border-[#FF9900]/35 bg-[#FF9900]/12 px-6 py-2.5 text-xs text-[#ffd28a]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9900]" />
            <span>
              <strong>Temporary Vercel storage active:</strong> Changes save to <code className="font-mono">/tmp</code> and reset on cold starts/redeploys. For permanent persistence on Vercel, connect a database (e.g. Supabase, Upstash Redis, or DynamoDB).
            </span>
          </div>
        )}

        {/* Toast Banner */}
        {toast && (
          <div
            className={`flex items-center gap-2 px-6 py-2 text-xs font-semibold ${
              toast.kind === 'ok'
                ? 'bg-[#19F8B9]/15 text-[#19F8B9] border-b border-[#19F8B9]/30'
                : 'bg-red-500/15 text-red-200 border-b border-red-500/30'
            }`}
          >
            {toast.kind === 'ok' ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            {toast.text}
          </div>
        )}

        {/* Body */}
        {!status?.authenticated ? (
          <div className="flex flex-1 items-center justify-center overflow-y-auto">
            {loading && !status ? (
              <Loader2 className="h-7 w-7 animate-spin text-[#19F8B9]" />
            ) : (
              renderAuthGate()
            )}
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-hidden md:flex-row">
            {/* Sidebar Tabs */}
            <aside className="flex shrink-0 gap-1 overflow-x-auto border-b border-[#163c56] bg-[#061824] p-2.5 md:w-52 md:flex-col md:border-b-0 md:border-r">
              {TABS.map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition md:w-full ${
                      active
                        ? 'bg-[#19F8B9]/15 text-[#19F8B9] ring-1 ring-[#19F8B9]/40'
                        : 'text-[#9CB3C5] hover:bg-[#0c293c] hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {t.label}
                  </button>
                );
              })}
            </aside>

            {/* Content Area */}
            <main className="flex-1 overflow-y-auto p-5 sm:p-6">
              {!overview ? (
                <div className="flex h-40 items-center justify-center">
                  <Loader2 className="h-7 w-7 animate-spin text-[#19F8B9]" />
                </div>
              ) : (
                <>
                  {/* OVERVIEW */}
                  {tab === 'overview' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-display text-xl font-bold text-white">
                          Chapter Snapshot
                        </h3>
                        <p className="text-xs text-[#9CB3C5]">
                          All edits persist immediately to <code className="text-[#19F8B9]">backend/data/store.json</code>.
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                        {[
                          { label: 'Events', value: overview.events.length, color: 'text-[#19F8B9]' },
                          { label: 'RSVPs', value: overview.rsvps.length, color: 'text-[#FF9900]' },
                          { label: 'Applications', value: overview.applications.length, color: 'text-[#19F8B9]' },
                          { label: 'Pending Apps', value: overview.applications.filter((a) => a.status === 'pending').length, color: 'text-[#FF9900]' },
                          { label: 'Projects', value: overview.projects.length, color: 'text-white' },
                          { label: 'Team Members', value: overview.team.length, color: 'text-white' },
                          { label: 'Resources', value: overview.resources.length, color: 'text-white' },
                          { label: 'FAQs', value: overview.faqs.length, color: 'text-white' },
                        ].map((k) => (
                          <div key={k.label} className="rounded-2xl border border-[#163c56] bg-[#081e2d] p-4">
                            <div className={`font-display text-2xl font-extrabold ${k.color}`}>{k.value}</div>
                            <div className="mt-0.5 text-xs text-[#9CB3C5]">{k.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* CLUB INFO */}
                  {tab === 'club' && (
                    <form onSubmit={saveClub} className="max-w-3xl space-y-4">
                      <h3 className="font-display text-xl font-bold text-white">Configurable Club Metadata</h3>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className={labelCls}>Club Name</label>
                          <input className={inputCls} value={clubDraft.name ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, name: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>Short Name</label>
                          <input className={inputCls} value={clubDraft.shortName ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, shortName: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>College Full Name</label>
                          <input className={inputCls} value={clubDraft.college ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, college: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>College Short Name</label>
                          <input className={inputCls} value={clubDraft.collegeShort ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, collegeShort: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>Location</label>
                          <input className={inputCls} value={clubDraft.location ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, location: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>Contact Email</label>
                          <input className={inputCls} value={clubDraft.email ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, email: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>Phone</label>
                          <input className={inputCls} value={clubDraft.phone ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, phone: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>Tagline</label>
                          <input className={inputCls} value={clubDraft.tagline ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, tagline: e.target.value })} />
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Campus Address</label>
                        <input className={inputCls} value={clubDraft.campusAddress ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, campusAddress: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Hero Description</label>
                        <textarea rows={3} className={inputCls} value={clubDraft.heroDescription ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, heroDescription: e.target.value })} />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className={labelCls}>Mission</label>
                          <textarea rows={3} className={inputCls} value={clubDraft.mission ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, mission: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>Vision</label>
                          <textarea rows={3} className={inputCls} value={clubDraft.vision ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, vision: e.target.value })} />
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className={labelCls}>Discord URL</label>
                          <input className={inputCls} value={clubDraft.discordUrl ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, discordUrl: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>WhatsApp URL</label>
                          <input className={inputCls} value={clubDraft.whatsappUrl ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, whatsappUrl: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>GitHub Org URL</label>
                          <input className={inputCls} value={clubDraft.githubUrl ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, githubUrl: e.target.value })} />
                        </div>
                        <div>
                          <label className={labelCls}>AWS Builder Center URL</label>
                          <input className={inputCls} value={clubDraft.communityUrl ?? ''} onChange={(e) => setClubDraft({ ...clubDraft, communityUrl: e.target.value })} />
                        </div>
                      </div>
                      <button type="submit" className={primaryBtn}>Save Club Metadata</button>
                    </form>
                  )}

                  {/* EVENTS */}
                  {tab === 'events' && (() => {
                    const activeCount = overview.events.filter((e) => e.category !== 'past').length;
                    const pastCount = overview.events.filter((e) => e.category === 'past').length;
                    const filteredEvents = overview.events.filter((e) => {
                      if (eventFilter === 'active') return e.category !== 'past';
                      if (eventFilter === 'past') return e.category === 'past';
                      return true;
                    });
                    const openEventForm = (draft: Partial<EventWithCounts>) => {
                      setEditingEvent(draft);
                      window.setTimeout(() => {
                        eventFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 40);
                    };

                    return (
                      <div className="space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h3 className="font-display text-xl font-bold text-white">
                              Events ({overview.events.length})
                            </h3>
                            <p className="text-xs text-[#9CB3C5]">
                              Add, edit, or move events between Upcoming/Active and Past recaps.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              openEventForm({
                                title: '',
                                category: eventFilter === 'past' ? 'past' : 'upcoming',
                                typeLabel: eventFilter === 'past' ? 'Past Event' : 'Upcoming Meetup',
                                date: new Date().toISOString().slice(0, 10),
                                time: '02:00 PM – 05:00 PM IST',
                                venue: 'KBTCOE Seminar Hall A',
                                mode: 'In-Person',
                                level: 'Beginner',
                                capacity: 100,
                                speaker: 'AWS SBG Leads',
                                summary: '',
                                highlights: [],
                                takeaways: [],
                                tags: ['AWS'],
                                imageUrl: '/assets/images/event-workshop.png',
                                rsvpEnabled: eventFilter !== 'past',
                                featured: false,
                              })
                            }
                            className={primaryBtn}
                          >
                            <Plus className="h-4 w-4" />
                            New Event
                          </button>
                        </div>

                        {/* Filter pills for upcoming vs past events */}
                        <div className="flex flex-wrap gap-2">
                          {[
                            { id: 'all' as const, label: `All (${overview.events.length})` },
                            { id: 'active' as const, label: `Upcoming & Active (${activeCount})` },
                            { id: 'past' as const, label: `Past Events (${pastCount})` },
                          ].map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => setEventFilter(f.id)}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                                eventFilter === f.id
                                  ? 'bg-[#19F8B9] text-[#051723]'
                                  : 'border border-[#1a435f] bg-[#081e2d] text-[#CBDCE8] hover:border-[#19F8B9]/50'
                              }`}
                            >
                              {f.label}
                            </button>
                          ))}
                        </div>

                        {editingEvent && (
                          <form
                            ref={eventFormRef}
                            onSubmit={saveEvent}
                            className="space-y-4 rounded-2xl border border-[#19F8B9]/40 bg-[#081e2d] p-5"
                          >
                            <div className="flex items-center justify-between">
                              <div className="font-display text-sm font-bold text-[#19F8B9]">
                                {editingEvent.id ? `Editing: ${editingEvent.title || 'Event'}` : 'Create New Event'}
                              </div>
                              <button type="button" onClick={() => setEditingEvent(null)} className="text-xs text-[#9CB3C5] hover:text-white">
                                Close
                              </button>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <label className={labelCls}>Event Title *</label>
                                <input required placeholder="Event title" className={inputCls} value={editingEvent.title ?? ''} onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })} />
                              </div>
                              <div>
                                <label className={labelCls}>Date *</label>
                                <input required type="date" className={inputCls} value={editingEvent.date ?? ''} onChange={(e) => setEditingEvent({ ...editingEvent, date: e.target.value })} />
                              </div>
                              <div>
                                <label className={labelCls}>Category</label>
                                <select
                                  className={inputCls}
                                  value={editingEvent.category ?? 'upcoming'}
                                  onChange={(e) => {
                                    const nextCat = e.target.value as EventCategory;
                                    setEditingEvent({
                                      ...editingEvent,
                                      category: nextCat,
                                      rsvpEnabled: nextCat === 'past' ? false : editingEvent.rsvpEnabled ?? true,
                                      typeLabel:
                                        nextCat === 'past'
                                          ? 'Past Event'
                                          : nextCat === 'hackathon'
                                          ? 'Hackathon'
                                          : nextCat === 'workshop'
                                          ? 'Hands-on Workshop'
                                          : 'Upcoming Meetup',
                                    });
                                  }}
                                >
                                  <option value="upcoming">Upcoming Event</option>
                                  <option value="workshop">Workshop / Webinar</option>
                                  <option value="hackathon">Hackathon</option>
                                  <option value="past">Past Event (Already Happened)</option>
                                </select>
                              </div>
                              <div>
                                <label className={labelCls}>Badge / Type Label</label>
                                <input placeholder="e.g. Hands-on Workshop" className={inputCls} value={editingEvent.typeLabel ?? ''} onChange={(e) => setEditingEvent({ ...editingEvent, typeLabel: e.target.value })} />
                              </div>
                              <div>
                                <label className={labelCls}>Time</label>
                                <input placeholder="02:00 PM – 05:00 PM IST" className={inputCls} value={editingEvent.time ?? ''} onChange={(e) => setEditingEvent({ ...editingEvent, time: e.target.value })} />
                              </div>
                              <div>
                                <label className={labelCls}>Venue</label>
                                <input placeholder="KBTCOE Seminar Hall A" className={inputCls} value={editingEvent.venue ?? ''} onChange={(e) => setEditingEvent({ ...editingEvent, venue: e.target.value })} />
                              </div>
                              <div>
                                <label className={labelCls}>Mode</label>
                                <select className={inputCls} value={editingEvent.mode ?? 'In-Person'} onChange={(e) => setEditingEvent({ ...editingEvent, mode: e.target.value as EventMode })}>
                                  <option value="In-Person">In-Person</option>
                                  <option value="Online">Online</option>
                                  <option value="Hybrid">Hybrid</option>
                                </select>
                              </div>
                              <div>
                                <label className={labelCls}>Capacity</label>
                                <input type="number" min={1} placeholder="100" className={inputCls} value={editingEvent.capacity ?? 100} onChange={(e) => setEditingEvent({ ...editingEvent, capacity: Number(e.target.value) })} />
                              </div>
                              <div>
                                <label className={labelCls}>Speaker / Host</label>
                                <input placeholder="AWS SBG Leads" className={inputCls} value={editingEvent.speaker ?? ''} onChange={(e) => setEditingEvent({ ...editingEvent, speaker: e.target.value })} />
                              </div>
                              <div>
                                <label className={labelCls}>Skill Level</label>
                                <select className={inputCls} value={editingEvent.level ?? 'Beginner'} onChange={(e) => setEditingEvent({ ...editingEvent, level: e.target.value as SkillLevel })}>
                                  <option value="Beginner">Beginner</option>
                                  <option value="Intermediate">Intermediate</option>
                                  <option value="Advanced">Advanced</option>
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className={labelCls}>Summary / Description</label>
                              <textarea rows={3} placeholder="What this event covers..." className={inputCls} value={editingEvent.summary ?? ''} onChange={(e) => setEditingEvent({ ...editingEvent, summary: e.target.value })} />
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <label className={labelCls}>Session Highlights (one per line)</label>
                                <textarea
                                  rows={3}
                                  placeholder={'92 student attendees\nLive S3 + CloudFront deploy'}
                                  className={inputCls}
                                  value={(editingEvent.highlights ?? []).join('\n')}
                                  onChange={(e) => setEditingEvent({ ...editingEvent, highlights: e.target.value.split(/\r?\n/) })}
                                />
                              </div>
                              <div>
                                <label className={labelCls}>Key Takeaways (one per line)</label>
                                <textarea
                                  rows={3}
                                  placeholder={'Starter GitHub repo\nFree Tier checklist'}
                                  className={inputCls}
                                  value={(editingEvent.takeaways ?? []).join('\n')}
                                  onChange={(e) => setEditingEvent({ ...editingEvent, takeaways: e.target.value.split(/\r?\n/) })}
                                />
                              </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <label className={labelCls}>Tags (comma-separated)</label>
                                <input placeholder="AWS, Lambda, Beginner Friendly" className={inputCls} value={(editingEvent.tags ?? []).join(', ')} onChange={(e) => setEditingEvent({ ...editingEvent, tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
                              </div>
                              <div>
                                <label className={labelCls}>Cover Image / Banner</label>
                                <input
                                  list="event-image-presets"
                                  placeholder="/assets/images/event-workshop.png"
                                  className={inputCls}
                                  value={editingEvent.imageUrl ?? ''}
                                  onChange={(e) => setEditingEvent({ ...editingEvent, imageUrl: e.target.value })}
                                />
                                <datalist id="event-image-presets">
                                  {EVENT_IMAGE_PRESETS.map((p) => (
                                    <option key={p.value} value={p.value}>
                                      {p.label}
                                    </option>
                                  ))}
                                </datalist>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-5 pt-1">
                              <label className="flex items-center gap-2 text-xs text-[#CBDCE8]">
                                <input type="checkbox" checked={Boolean(editingEvent.rsvpEnabled)} onChange={(e) => setEditingEvent({ ...editingEvent, rsvpEnabled: e.target.checked })} />
                                RSVP Registration Enabled
                              </label>
                              <label className="flex items-center gap-2 text-xs text-[#CBDCE8]">
                                <input type="checkbox" checked={Boolean(editingEvent.featured)} onChange={(e) => setEditingEvent({ ...editingEvent, featured: e.target.checked })} />
                                Featured Event
                              </label>
                            </div>

                            <div className="flex gap-2">
                              <button type="submit" className={primaryBtn}>
                                {editingEvent.id ? 'Save Changes' : 'Create Event'}
                              </button>
                              <button type="button" onClick={() => setEditingEvent(null)} className={ghostBtn}>
                                Cancel
                              </button>
                            </div>
                          </form>
                        )}

                        <div className="space-y-2.5">
                          {filteredEvents.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-[#1f4d6d] bg-[#081e2d] p-8 text-center text-xs text-[#9CB3C5]">
                              No events in this filter yet.
                            </div>
                          ) : (
                            filteredEvents.map((evt) => {
                              const isPast = evt.category === 'past';
                              return (
                                <div key={evt.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#163c56] bg-[#081e2d] p-4">
                                  <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="font-display text-sm font-bold text-white">{evt.title}</span>
                                      <span
                                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                          isPast
                                            ? 'bg-slate-400/15 text-[#CBDCE8]'
                                            : evt.category === 'hackathon'
                                            ? 'bg-[#FF9900]/20 text-[#FF9900]'
                                            : 'bg-[#19F8B9]/15 text-[#19F8B9]'
                                        }`}
                                      >
                                        {evt.category}
                                      </span>
                                    </div>
                                    <div className="mt-1 text-xs text-[#9CB3C5]">
                                      {evt.date} · {evt.venue} · {evt.rsvpCount}/{evt.capacity} RSVPs
                                      {isPast ? ' · Recap mode' : evt.rsvpEnabled ? ' · RSVP open' : ' · RSVP closed'}
                                    </div>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        void runAction(
                                          () =>
                                            adminApi.updateEvent(evt.id, {
                                              category: isPast ? 'upcoming' : 'past',
                                              typeLabel: isPast ? 'Upcoming Meetup' : 'Past Event',
                                              rsvpEnabled: isPast,
                                            }),
                                          isPast ? 'Moved event to Upcoming.' : 'Marked event as Past.'
                                        )
                                      }
                                      className={ghostBtn}
                                    >
                                      {isPast ? 'Move to Upcoming' : 'Mark Past'}
                                    </button>
                                    <button
                                      type="button"
                                      aria-label={`Edit ${evt.title}`}
                                      onClick={() => openEventForm({ ...evt })}
                                      className={ghostBtn}
                                    >
                                      <Pencil className="h-3.5 w-3.5" />
                                      <span className="hidden sm:inline">Edit</span>
                                    </button>
                                    <button
                                      type="button"
                                      aria-label={`Delete ${evt.title}`}
                                      onClick={() => {
                                        if (!window.confirm(`Delete event "${evt.title}"?`)) return;
                                        void runAction(() => adminApi.deleteEvent(evt.id), 'Event deleted.');
                                      }}
                                      className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300 hover:bg-red-500/20"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                    );
                  })()}

                  {/* RSVPS */}
                  {tab === 'rsvps' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-display text-xl font-bold text-white">Event RSVPs ({overview.rsvps.length})</h3>
                        <button
                          type="button"
                          onClick={() => {
                            void adminApi
                              .downloadCsv('/api/admin/rsvps/export', 'aws-sbg-rsvps.csv')
                              .catch((err) => flash('err', err instanceof Error ? err.message : 'CSV export failed.'));
                          }}
                          className={ghostBtn}
                        >
                          <Download className="h-3.5 w-3.5" />
                          Export CSV
                        </button>
                      </div>
                      <div className="overflow-x-auto rounded-2xl border border-[#163c56]">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#081e2d] text-[#9CB3C5]">
                            <tr>
                              <th className="px-4 py-3">Attendee</th>
                              <th className="px-4 py-3">Event</th>
                              <th className="px-4 py-3">Year / Branch</th>
                              <th className="px-4 py-3">Status</th>
                              <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#163c56] bg-[#051723]">
                            {overview.rsvps.map((r) => (
                              <tr key={r.id}>
                                <td className="px-4 py-3">
                                  <div className="font-semibold text-white">{r.name}</div>
                                  <div className="text-[#89a5b8]">{r.email}</div>
                                </td>
                                <td className="px-4 py-3 text-[#CBDCE8]">{r.eventTitle}</td>
                                <td className="px-4 py-3 text-[#9CB3C5]">{r.year} · {r.branch}</td>
                                <td className="px-4 py-3">
                                  <select
                                    value={r.status}
                                    onChange={(e) => {
                                      const nextStatus = e.target.value as RsvpStatus;
                                      void runAction(() => adminApi.updateRsvpStatus(r.id, nextStatus), 'RSVP status updated.');
                                    }}
                                    className="rounded-lg border border-[#1a435f] bg-[#081e2d] px-2 py-1 text-xs text-white"
                                  >
                                    <option value="confirmed">confirmed</option>
                                    <option value="waitlist">waitlist</option>
                                    <option value="cancelled">cancelled</option>
                                  </select>
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      void runAction(() => adminApi.deleteRsvp(r.id), 'RSVP removed.');
                                    }}
                                    className="rounded-lg p-1.5 text-red-300 hover:bg-red-500/15"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* APPLICATIONS */}
                  {tab === 'applications' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-display text-xl font-bold text-white">Membership Applications ({overview.applications.length})</h3>
                        <button
                          type="button"
                          onClick={() => {
                            void adminApi
                              .downloadCsv('/api/admin/applications/export', 'aws-sbg-applications.csv')
                              .catch((err) => flash('err', err instanceof Error ? err.message : 'CSV export failed.'));
                          }}
                          className={ghostBtn}
                        >
                          <Download className="h-3.5 w-3.5" />
                          Export CSV
                        </button>
                      </div>
                      <div className="space-y-3">
                        {overview.applications.map((a) => (
                          <div key={a.id} className="rounded-2xl border border-[#163c56] bg-[#081e2d] p-4">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <div className="font-display text-sm font-bold text-white">
                                  {a.name}{' '}
                                  <span className="ml-2 text-xs font-medium text-[#19F8B9]">{a.year} · {a.branch}</span>
                                </div>
                                <div className="text-xs text-[#9CB3C5]">
                                  {a.email} {a.phone ? `· ${a.phone}` : ''} {a.prn ? `· PRN: ${a.prn}` : ''}
                                </div>
                                <p className="mt-2 text-xs text-[#CBDCE8]">{a.motivation}</p>
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                  <span className="rounded-md bg-[#FF9900]/15 px-2 py-0.5 text-[10px] font-semibold text-[#FF9900]">
                                    Track: {a.rolePreference}
                                  </span>
                                  {a.interests.map((i) => (
                                    <span key={i} className="rounded-md bg-[#051723] px-2 py-0.5 text-[10px] text-[#9CB3C5]">{i}</span>
                                  ))}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <select
                                  value={a.status}
                                  onChange={(e) => {
                                    const nextStatus = e.target.value as ApplicationStatus;
                                    void runAction(() => adminApi.updateApplication(a.id, { status: nextStatus }), 'Application updated.');
                                  }}
                                  className="rounded-lg border border-[#1a435f] bg-[#051723] px-2.5 py-1.5 text-xs font-semibold text-white"
                                >
                                  <option value="pending">pending</option>
                                  <option value="approved">approved</option>
                                  <option value="rejected">rejected</option>
                                </select>
                                <button
                                  type="button"
                                  onClick={() => {
                                    void runAction(() => adminApi.deleteApplication(a.id), 'Application deleted.');
                                  }}
                                  className="rounded-lg p-2 text-red-300 hover:bg-red-500/15"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PROJECTS */}
                  {tab === 'projects' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-xl font-bold text-white">Projects ({overview.projects.length})</h3>
                        <button type="button" onClick={() => setEditingProject({ title: '', domain: 'Serverless Computing', status: 'Live', summary: '', architecture: '', awsServices: [], builders: [], repoUrl: '', demoUrl: '', metrics: '', featured: false })} className={primaryBtn}>
                          <Plus className="h-4 w-4" /> Add Project
                        </button>
                      </div>
                      {editingProject && (
                        <form onSubmit={saveProject} className="space-y-3 rounded-2xl border border-[#19F8B9]/35 bg-[#081e2d] p-5">
                          <div className="grid gap-3 sm:grid-cols-3">
                            <input required placeholder="Title" className={inputCls} value={editingProject.title ?? ''} onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })} />
                            <input placeholder="Domain" className={inputCls} value={editingProject.domain ?? ''} onChange={(e) => setEditingProject({ ...editingProject, domain: e.target.value })} />
                            <select className={inputCls} value={editingProject.status ?? 'Live'} onChange={(e) => setEditingProject({ ...editingProject, status: e.target.value as ProjectStatus })}>
                              <option value="Live">Live</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Prototype">Prototype</option>
                            </select>
                          </div>
                          <textarea rows={2} placeholder="Summary" className={inputCls} value={editingProject.summary ?? ''} onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })} />
                          <div className="grid gap-3 sm:grid-cols-2">
                            <input placeholder="Architecture flow" className={inputCls} value={editingProject.architecture ?? ''} onChange={(e) => setEditingProject({ ...editingProject, architecture: e.target.value })} />
                            <input placeholder="Metrics (e.g. 500+ users)" className={inputCls} value={editingProject.metrics ?? ''} onChange={(e) => setEditingProject({ ...editingProject, metrics: e.target.value })} />
                            <input placeholder="AWS Services (comma-separated)" className={inputCls} value={(editingProject.awsServices ?? []).join(', ')} onChange={(e) => setEditingProject({ ...editingProject, awsServices: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
                            <input placeholder="Builders (comma-separated)" className={inputCls} value={(editingProject.builders ?? []).join(', ')} onChange={(e) => setEditingProject({ ...editingProject, builders: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
                            <input placeholder="Repo URL" className={inputCls} value={editingProject.repoUrl ?? ''} onChange={(e) => setEditingProject({ ...editingProject, repoUrl: e.target.value })} />
                            <input placeholder="Demo URL" className={inputCls} value={editingProject.demoUrl ?? ''} onChange={(e) => setEditingProject({ ...editingProject, demoUrl: e.target.value })} />
                          </div>
                          <label className="flex items-center gap-2 text-xs text-[#CBDCE8]">
                            <input type="checkbox" checked={Boolean(editingProject.featured)} onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })} />
                            Featured on homepage
                          </label>
                          <div className="flex gap-2">
                            <button type="submit" className={primaryBtn}>Save Project</button>
                            <button type="button" onClick={() => setEditingProject(null)} className={ghostBtn}>Cancel</button>
                          </div>
                        </form>
                      )}
                      <div className="space-y-2.5">
                        {overview.projects.map((p) => (
                          <div key={p.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#163c56] bg-[#081e2d] p-4">
                            <div>
                              <div className="font-display text-sm font-bold text-white">{p.title}</div>
                              <div className="text-xs text-[#9CB3C5]">{p.domain} · {p.status} · {p.metrics}</div>
                            </div>
                            <div className="flex gap-2">
                              <button type="button" onClick={() => setEditingProject(p)} className={ghostBtn}><Pencil className="h-3.5 w-3.5" /></button>
                              <button type="button" onClick={() => void runAction(() => adminApi.deleteProject(p.id), 'Project deleted.')} className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300"><Trash2 className="h-3.5 w-3.5" /></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TEAM */}
                  {tab === 'team' && (() => {
                    const teamCategoryOptions = Array.from(
                      new Set([...PRESET_TEAM_CATEGORIES, ...overview.team.map((m) => m.category).filter(Boolean)])
                    );
                    const openMemberForm = (draft: Partial<TeamMember>) => {
                      setEditingMember(draft);
                      window.setTimeout(() => {
                        memberFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 40);
                    };

                    return (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h3 className="font-display text-xl font-bold text-white">Team Members ({overview.team.length})</h3>
                            <p className="text-xs text-[#9CB3C5]">
                              Assign any preset team or type a custom team/role directly.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              openMemberForm({
                                name: '',
                                role: 'Member',
                                category: 'Technical Team',
                                yearBranch: "MVP's KBTCOE · Nashik",
                                bio: '',
                                linkedin: '',
                                github: '',
                                email: '',
                                certifications: [],
                                order: overview.team.length + 1,
                              })
                            }
                            className={primaryBtn}
                          >
                            <Plus className="h-4 w-4" /> Add Member
                          </button>
                        </div>

                        {editingMember && (
                          <form
                            ref={memberFormRef}
                            onSubmit={saveMember}
                            className="space-y-3 rounded-2xl border border-[#19F8B9]/40 bg-[#081e2d] p-5"
                          >
                            <div className="flex items-center justify-between">
                              <div className="font-display text-sm font-bold text-[#19F8B9]">
                                {editingMember.id ? `Editing: ${editingMember.name || 'Member'}` : 'Add Team Member'}
                              </div>
                              <button type="button" onClick={() => setEditingMember(null)} className="text-xs text-[#9CB3C5] hover:text-white">
                                Close
                              </button>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-3">
                              <div>
                                <label className={labelCls}>Full Name *</label>
                                <input required placeholder="Full Name" className={inputCls} value={editingMember.name ?? ''} onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })} />
                              </div>
                              <div>
                                <label className={labelCls}>Role *</label>
                                <input
                                  required
                                  list="team-role-presets"
                                  placeholder="Leader, Team Lead, Member..."
                                  className={inputCls}
                                  value={editingMember.role ?? ''}
                                  onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value })}
                                />
                                <datalist id="team-role-presets">
                                  {PRESET_ROLES.map((r) => (
                                    <option key={r} value={r} />
                                  ))}
                                </datalist>
                              </div>
                              <div>
                                <label className={labelCls}>Team / Category *</label>
                                <input
                                  required
                                  list="team-category-presets"
                                  placeholder="Pick or type team name"
                                  className={inputCls}
                                  value={editingMember.category ?? ''}
                                  onChange={(e) => setEditingMember({ ...editingMember, category: e.target.value as TeamCategory })}
                                />
                                <datalist id="team-category-presets">
                                  {teamCategoryOptions.map((c) => (
                                    <option key={c} value={c} />
                                  ))}
                                </datalist>
                              </div>
                              <div>
                                <label className={labelCls}>Year · Branch</label>
                                <input placeholder="e.g. TE · Computer Engineering" className={inputCls} value={editingMember.yearBranch ?? ''} onChange={(e) => setEditingMember({ ...editingMember, yearBranch: e.target.value })} />
                              </div>
                              <div>
                                <label className={labelCls}>LinkedIn URL</label>
                                <input placeholder="https://linkedin.com/in/..." className={inputCls} value={editingMember.linkedin ?? ''} onChange={(e) => setEditingMember({ ...editingMember, linkedin: e.target.value })} />
                              </div>
                              <div>
                                <label className={labelCls}>GitHub URL</label>
                                <input placeholder="https://github.com/..." className={inputCls} value={editingMember.github ?? ''} onChange={(e) => setEditingMember({ ...editingMember, github: e.target.value })} />
                              </div>
                            </div>

                            <div>
                              <label className={labelCls}>Short Bio</label>
                              <textarea rows={2} placeholder="Short bio" className={inputCls} value={editingMember.bio ?? ''} onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })} />
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <label className={labelCls}>Certifications (comma-separated)</label>
                                <input placeholder="AWS CLF-C02, AWS SAA-C03" className={inputCls} value={(editingMember.certifications ?? []).join(', ')} onChange={(e) => setEditingMember({ ...editingMember, certifications: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
                              </div>
                              <div>
                                <label className={labelCls}>Display Order</label>
                                <input type="number" min={1} placeholder="1" className={inputCls} value={editingMember.order ?? 1} onChange={(e) => setEditingMember({ ...editingMember, order: Number(e.target.value) })} />
                              </div>
                            </div>

                            <div className="flex gap-2">
                              <button type="submit" className={primaryBtn}>Save Member</button>
                              <button type="button" onClick={() => setEditingMember(null)} className={ghostBtn}>Cancel</button>
                            </div>
                          </form>
                        )}

                        <div className="space-y-2">
                          {overview.team.map((m) => (
                            <div key={m.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#163c56] bg-[#081e2d] p-3.5">
                              <div>
                                <div className="font-display text-sm font-bold text-white">{m.name}</div>
                                <div className="text-xs text-[#9CB3C5]">
                                  <span className="font-semibold text-[#19F8B9]">{m.role}</span> · {m.category}
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <button type="button" aria-label={`Edit ${m.name}`} onClick={() => openMemberForm({ ...m })} className={ghostBtn}>
                                  <Pencil className="h-3.5 w-3.5" />
                                  <span className="hidden sm:inline">Edit</span>
                                </button>
                                <button type="button" aria-label={`Delete ${m.name}`} onClick={() => void runAction(() => adminApi.deleteTeamMember(m.id), 'Member deleted.')} className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300">
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {/* RESOURCES */}
                  {tab === 'resources' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-xl font-bold text-white">Learning Resources ({overview.resources.length})</h3>
                        <button type="button" onClick={() => setEditingResource({ title: '', category: 'Roadmap', domain: 'Cloud Computing', level: 'Beginner', duration: 'Self-paced', provider: 'AWS', description: '', url: 'https://', tags: [] })} className={primaryBtn}>
                          <Plus className="h-4 w-4" /> Add Resource
                        </button>
                      </div>
                      {editingResource && (
                        <form onSubmit={saveResource} className="space-y-3 rounded-2xl border border-[#19F8B9]/35 bg-[#081e2d] p-5">
                          <div className="grid gap-3 sm:grid-cols-2">
                            <input required placeholder="Title" className={inputCls} value={editingResource.title ?? ''} onChange={(e) => setEditingResource({ ...editingResource, title: e.target.value })} />
                            <input required type="url" placeholder="https://..." className={inputCls} value={editingResource.url ?? ''} onChange={(e) => setEditingResource({ ...editingResource, url: e.target.value })} />
                            <select className={inputCls} value={editingResource.category ?? 'Roadmap'} onChange={(e) => setEditingResource({ ...editingResource, category: e.target.value as ResourceCategory })}>
                              <option value="Roadmap">Roadmap</option>
                              <option value="Certification">Certification</option>
                              <option value="Hands-on Lab">Hands-on Lab</option>
                              <option value="Docs">Docs</option>
                              <option value="GitHub">GitHub</option>
                            </select>
                            <select className={inputCls} value={editingResource.level ?? 'Beginner'} onChange={(e) => setEditingResource({ ...editingResource, level: e.target.value as SkillLevel })}>
                              <option value="Beginner">Beginner</option>
                              <option value="Intermediate">Intermediate</option>
                              <option value="Advanced">Advanced</option>
                            </select>
                            <input placeholder="Domain" className={inputCls} value={editingResource.domain ?? ''} onChange={(e) => setEditingResource({ ...editingResource, domain: e.target.value })} />
                            <input placeholder="Duration" className={inputCls} value={editingResource.duration ?? ''} onChange={(e) => setEditingResource({ ...editingResource, duration: e.target.value })} />
                          </div>
                          <textarea rows={2} placeholder="Description" className={inputCls} value={editingResource.description ?? ''} onChange={(e) => setEditingResource({ ...editingResource, description: e.target.value })} />
                          <div className="flex gap-2">
                            <button type="submit" className={primaryBtn}>Save Resource</button>
                            <button type="button" onClick={() => setEditingResource(null)} className={ghostBtn}>Cancel</button>
                          </div>
                        </form>
                      )}
                      <div className="space-y-2">
                        {overview.resources.map((r) => (
                          <div key={r.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#163c56] bg-[#081e2d] p-3.5">
                            <div>
                              <div className="font-display text-sm font-bold text-white">{r.title}</div>
                              <div className="text-xs text-[#9CB3C5]">{r.category} · {r.domain} · {r.level}</div>
                            </div>
                            <div className="flex gap-2">
                              <button type="button" onClick={() => setEditingResource(r)} className={ghostBtn}><Pencil className="h-3.5 w-3.5" /></button>
                              <button type="button" onClick={() => void runAction(() => adminApi.deleteResource(r.id), 'Resource deleted.')} className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300"><Trash2 className="h-3.5 w-3.5" /></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* HIGHLIGHTS */}
                  {tab === 'highlights' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-xl font-bold text-white">Highlights ({overview.highlights.length})</h3>
                        <button type="button" onClick={() => setEditingHighlight({ category: 'Student Achievements', title: '', metric: '', metricLabel: '', actor: '', date: '2027-01', description: '', badge: 'Milestone' })} className={primaryBtn}>
                          <Plus className="h-4 w-4" /> Add Highlight
                        </button>
                      </div>
                      {editingHighlight && (
                        <form onSubmit={saveHighlight} className="space-y-3 rounded-2xl border border-[#19F8B9]/35 bg-[#081e2d] p-5">
                          <div className="grid gap-3 sm:grid-cols-2">
                            <input required placeholder="Title" className={inputCls} value={editingHighlight.title ?? ''} onChange={(e) => setEditingHighlight({ ...editingHighlight, title: e.target.value })} />
                            <select className={inputCls} value={editingHighlight.category ?? 'Student Achievements'} onChange={(e) => setEditingHighlight({ ...editingHighlight, category: e.target.value as HighlightCategory })}>
                              <option value="Student Achievements">Student Achievements</option>
                              <option value="Certifications Earned">Certifications Earned</option>
                              <option value="Project Launches">Project Launches</option>
                              <option value="Hackathon Participation">Hackathon Participation</option>
                            </select>
                            <input placeholder="Metric (e.g. 38+)" className={inputCls} value={editingHighlight.metric ?? ''} onChange={(e) => setEditingHighlight({ ...editingHighlight, metric: e.target.value })} />
                            <input placeholder="Metric label" className={inputCls} value={editingHighlight.metricLabel ?? ''} onChange={(e) => setEditingHighlight({ ...editingHighlight, metricLabel: e.target.value })} />
                            <input placeholder="Student / Team" className={inputCls} value={editingHighlight.actor ?? ''} onChange={(e) => setEditingHighlight({ ...editingHighlight, actor: e.target.value })} />
                            <input placeholder="Badge" className={inputCls} value={editingHighlight.badge ?? ''} onChange={(e) => setEditingHighlight({ ...editingHighlight, badge: e.target.value })} />
                          </div>
                          <textarea rows={2} placeholder="Description" className={inputCls} value={editingHighlight.description ?? ''} onChange={(e) => setEditingHighlight({ ...editingHighlight, description: e.target.value })} />
                          <div className="flex gap-2">
                            <button type="submit" className={primaryBtn}>Save Highlight</button>
                            <button type="button" onClick={() => setEditingHighlight(null)} className={ghostBtn}>Cancel</button>
                          </div>
                        </form>
                      )}
                      <div className="space-y-2">
                        {overview.highlights.map((h) => (
                          <div key={h.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#163c56] bg-[#081e2d] p-3.5">
                            <div>
                              <div className="font-display text-sm font-bold text-white">{h.title}</div>
                              <div className="text-xs text-[#9CB3C5]">{h.category} · {h.metric} {h.metricLabel}</div>
                            </div>
                            <div className="flex gap-2">
                              <button type="button" onClick={() => setEditingHighlight(h)} className={ghostBtn}><Pencil className="h-3.5 w-3.5" /></button>
                              <button type="button" onClick={() => void runAction(() => adminApi.deleteHighlight(h.id), 'Highlight deleted.')} className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300"><Trash2 className="h-3.5 w-3.5" /></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* FAQS */}
                  {tab === 'faqs' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-xl font-bold text-white">FAQs ({overview.faqs.length})</h3>
                        <button type="button" onClick={() => setEditingFaq({ question: '', answer: '', category: 'General', order: overview.faqs.length + 1 })} className={primaryBtn}>
                          <Plus className="h-4 w-4" /> Add FAQ
                        </button>
                      </div>
                      {editingFaq && (
                        <form onSubmit={saveFaq} className="space-y-3 rounded-2xl border border-[#19F8B9]/35 bg-[#081e2d] p-5">
                          <input required placeholder="Question" className={inputCls} value={editingFaq.question ?? ''} onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })} />
                          <textarea required rows={3} placeholder="Answer" className={inputCls} value={editingFaq.answer ?? ''} onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })} />
                          <div className="flex gap-2">
                            <button type="submit" className={primaryBtn}>Save FAQ</button>
                            <button type="button" onClick={() => setEditingFaq(null)} className={ghostBtn}>Cancel</button>
                          </div>
                        </form>
                      )}
                      <div className="space-y-2">
                        {overview.faqs.map((f) => (
                          <div key={f.id} className="flex items-start justify-between gap-3 rounded-2xl border border-[#163c56] bg-[#081e2d] p-4">
                            <div>
                              <div className="font-display text-sm font-bold text-white">{f.question}</div>
                              <div className="mt-1 text-xs text-[#9CB3C5]">{f.answer}</div>
                            </div>
                            <div className="flex shrink-0 gap-2">
                              <button type="button" onClick={() => setEditingFaq(f)} className={ghostBtn}><Pencil className="h-3.5 w-3.5" /></button>
                              <button type="button" onClick={() => void runAction(() => adminApi.deleteFaq(f.id), 'FAQ deleted.')} className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300"><Trash2 className="h-3.5 w-3.5" /></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SOCIAL LINKS */}
                  {tab === 'socials' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-xl font-bold text-white">Social Links ({overview.socials.length})</h3>
                        <button type="button" onClick={() => setEditingSocial({ platform: 'linkedin', label: '', handle: '', url: 'https://', active: true, order: overview.socials.length + 1 })} className={primaryBtn}>
                          <Plus className="h-4 w-4" /> Add Social
                        </button>
                      </div>
                      {editingSocial && (
                        <form onSubmit={saveSocial} className="space-y-3 rounded-2xl border border-[#19F8B9]/35 bg-[#081e2d] p-5">
                          <div className="grid gap-3 sm:grid-cols-2">
                            <input required placeholder="Label (e.g. LinkedIn)" className={inputCls} value={editingSocial.label ?? ''} onChange={(e) => setEditingSocial({ ...editingSocial, label: e.target.value })} />
                            <input placeholder="Platform key (linkedin, github...)" className={inputCls} value={editingSocial.platform ?? ''} onChange={(e) => setEditingSocial({ ...editingSocial, platform: e.target.value })} />
                            <input placeholder="Handle" className={inputCls} value={editingSocial.handle ?? ''} onChange={(e) => setEditingSocial({ ...editingSocial, handle: e.target.value })} />
                            <input required type="url" placeholder="https://..." className={inputCls} value={editingSocial.url ?? ''} onChange={(e) => setEditingSocial({ ...editingSocial, url: e.target.value })} />
                          </div>
                          <label className="flex items-center gap-2 text-xs text-[#CBDCE8]">
                            <input type="checkbox" checked={editingSocial.active ?? true} onChange={(e) => setEditingSocial({ ...editingSocial, active: e.target.checked })} />
                            Visible in footer
                          </label>
                          <div className="flex gap-2">
                            <button type="submit" className={primaryBtn}>Save Link</button>
                            <button type="button" onClick={() => setEditingSocial(null)} className={ghostBtn}>Cancel</button>
                          </div>
                        </form>
                      )}
                      <div className="space-y-2">
                        {overview.socials.map((s) => (
                          <div key={s.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#163c56] bg-[#081e2d] p-3.5">
                            <div>
                              <div className="font-display text-sm font-bold text-white">{s.label}</div>
                              <div className="text-xs text-[#9CB3C5]">{s.handle} · {s.active ? 'Visible' : 'Hidden'}</div>
                            </div>
                            <div className="flex gap-2">
                              <button type="button" onClick={() => setEditingSocial(s)} className={ghostBtn}><Pencil className="h-3.5 w-3.5" /></button>
                              <button type="button" onClick={() => void runAction(() => adminApi.deleteSocial(s.id), 'Social link deleted.')} className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300"><Trash2 className="h-3.5 w-3.5" /></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </main>
          </div>
        )}
      </div>
    </div>
  );
}
