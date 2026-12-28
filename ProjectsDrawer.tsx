import { useMemo, useState } from 'react';
import { X, Github, ExternalLink, Layers, Users, Search } from 'lucide-react';
import type { ProjectItem, ProjectStatus } from '../types.ts';

interface ProjectsDrawerProps {
  open: boolean;
  projects: ProjectItem[];
  onClose: () => void;
}

const STATUSES: ('All' | ProjectStatus)[] = ['All', 'Live', 'In Progress', 'Prototype'];

export function ProjectsDrawer({ open, projects, onClose }: ProjectsDrawerProps) {
  const [domainFilter, setDomainFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');
  const [search, setSearch] = useState('');

  const domains = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.domain)))],
    [projects]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (domainFilter !== 'All' && p.domain !== domainFilter) return false;
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.awsServices.some((s) => s.toLowerCase().includes(q)) ||
        p.builders.some((b) => b.toLowerCase().includes(q))
      );
    });
  }, [projects, domainFilter, statusFilter, search]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#04111a]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Student Cloud Projects Showcase"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col border-l border-[#19F8B9]/25 bg-[#051723] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#163c56] px-6 py-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#19F8B9]">
              AWS SBG · MVP&apos;s KBTCOE
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white">
              Community Projects ({projects.length})
            </h2>
            <p className="mt-1 text-xs text-[#9CB3C5]">
              Open-source builds, campus deployments, and cloud architecture blueprints created by our students.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close projects drawer"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1d4663] text-[#CBDCE8] transition hover:border-[#19F8B9] hover:text-[#19F8B9]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Filters */}
        <div className="space-y-3 border-b border-[#163c56] bg-[#081e2d] px-6 py-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6f8fa4]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects, services, or builders..."
              className="w-full rounded-xl border border-[#1a435f] bg-[#051723] py-2 pl-10 pr-4 text-sm text-white placeholder:text-[#668499] focus:border-[#19F8B9] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value)}
              aria-label="Filter projects by domain"
              className="rounded-lg border border-[#1a435f] bg-[#051723] px-3 py-1.5 text-xs font-medium text-white focus:border-[#19F8B9] focus:outline-none"
            >
              {domains.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Domains' : d}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap gap-1.5">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    statusFilter === s
                      ? 'bg-[#19F8B9] text-[#051723]'
                      : 'bg-[#051723] text-[#CBDCE8] hover:bg-[#0c293c]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Project Cards */}
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#1f4d6d] bg-[#081e2d] p-10 text-center text-sm text-[#9CB3C5]">
              No projects match your current filter.
            </div>
          ) : (
            filtered.map((proj) => (
              <article
                key={proj.id}
                className="rounded-2xl border border-[#163c56] bg-[#081e2d] p-5 transition hover:border-[#19F8B9]/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#19F8B9]">{proj.domain}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      proj.status === 'Live'
                        ? 'bg-[#19F8B9]/15 text-[#19F8B9]'
                        : proj.status === 'In Progress'
                        ? 'bg-[#FF9900]/15 text-[#FF9900]'
                        : 'bg-sky-400/15 text-sky-300'
                    }`}
                  >
                    {proj.status}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-white">{proj.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#CBDCE8]">{proj.summary}</p>

                {proj.architecture && (
                  <div className="mt-3 rounded-xl border border-[#163c56] bg-[#051723] px-3.5 py-2.5 text-xs text-[#9CB3C5]">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#FF9900]">
                      <Layers className="h-3.5 w-3.5" />
                      Architecture:
                    </span>{' '}
                    {proj.architecture}
                  </div>
                )}

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.awsServices.map((svc) => (
                    <span
                      key={svc}
                      className="rounded-md border border-[#1a435f] bg-[#051723] px-2 py-0.5 text-[11px] font-medium text-[#dce8f1]"
                    >
                      {svc}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#163c56] pt-3">
                  <div className="text-xs text-[#9CB3C5]">
                    {proj.builders.length > 0 && (
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#19F8B9]" />
                        {proj.builders.join(', ')}
                      </span>
                    )}
                    {proj.metrics && (
                      <div className="mt-1 font-semibold text-[#FF9900]">{proj.metrics}</div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {proj.repoUrl && (
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#1a435f] bg-[#051723] px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#19F8B9] hover:text-[#19F8B9]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Code
                      </a>
                    )}
                    {proj.demoUrl && (
                      <a
                        href={proj.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#FF9900] px-3 py-1.5 text-xs font-bold text-[#051723] transition hover:bg-[#FFB038]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
