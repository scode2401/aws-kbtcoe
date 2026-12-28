import { useMemo, useState } from 'react';
import { Linkedin, Github, Award } from 'lucide-react';
import type { TeamCategory, TeamMember } from '../types.ts';

interface TeamSectionProps {
  team: TeamMember[];
}

const DEFAULT_TEAM_ORDER: string[] = [
  'Community Leads',
  'Technical Team',
  'Events & Operations Team',
  'Media & Outreach Team',
  'Documentation & Reporting',
];

function getInitials(name: string): string {
  const parts = name
    .replace(/^Dr\.\s*/i, '')
    .trim()
    .split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
  }
  return (parts[0]?.slice(0, 2) ?? '').toUpperCase();
}

function getCategoryAccent(cat: TeamCategory): string {
  switch (cat) {
    case 'Community Leads':
      return 'bg-[#FF9900]/15 text-[#b56a00] border-[#FF9900]/30';
    case 'Technical Team':
      return 'bg-[#088a65]/12 text-[#067052] border-[#0bd198]/35';
    case 'Events & Operations Team':
      return 'bg-sky-500/12 text-sky-800 border-sky-400/35';
    case 'Media & Outreach Team':
      return 'bg-violet-500/12 text-violet-800 border-violet-400/35';
    case 'Documentation & Reporting':
      return 'bg-amber-500/12 text-amber-800 border-amber-400/35';
    default:
      return 'bg-teal-500/12 text-teal-800 border-teal-400/35';
  }
}

function isTopRole(role: string): boolean {
  const r = role.trim().toLowerCase();
  return r === 'leader' || r === 'lead' || r === 'co-organiser' || r === 'co-organizer' || r.includes('chapter lead');
}

function isTeamLeadRole(role: string): boolean {
  const r = role.trim().toLowerCase();
  return r === 'team lead' || (r.includes('lead') && !isTopRole(role));
}

function getRoleBadgeStyle(role: string): string {
  if (role.trim().toLowerCase() === 'leader' || role.trim().toLowerCase() === 'lead') {
    return 'bg-[#FF9900] text-[#051723]';
  }
  if (role.trim().toLowerCase().includes('co-organi')) {
    return 'bg-[#051723] text-[#19F8B9]';
  }
  if (isTeamLeadRole(role)) {
    return 'bg-[#088a65]/15 text-[#067052] ring-1 ring-[#0bd198]/40';
  }
  return 'bg-[#eff4f8] text-[#355066]';
}

export function TeamSection({ team }: TeamSectionProps) {
  const [selected, setSelected] = useState<'All' | TeamCategory>('All');

  // Show the 5 official teams first, plus any custom category created via Admin Console
  const categories = useMemo(() => {
    const present = Array.from(new Set(team.map((m) => m.category).filter(Boolean)));
    const ordered = DEFAULT_TEAM_ORDER.filter((c) => present.includes(c));
    const extras = present.filter((c) => !DEFAULT_TEAM_ORDER.includes(c));
    return ['All', ...ordered, ...extras];
  }, [team]);

  const visible = useMemo(
    () => (selected === 'All' ? team : team.filter((m) => m.category === selected)),
    [team, selected]
  );

  return (
    <section id="team" className="bg-[#F4F7FA] bg-light-grid py-20 text-[#051723] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#051723]/12 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#088a65]">
            07 · Meet the Team
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#051723] sm:text-4xl">
            The Builders Behind the Chapter
          </h2>
          <p className="mt-3 text-base text-[#465E73]">
            Meet the core organizing team at MVP&apos;s KBTCOE driving technical labs, events, outreach, and chapter documentation.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const active = selected === cat;
            const count =
              cat === 'All' ? team.length : team.filter((m) => m.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-[#051723] bg-[#051723] text-[#19F8B9] shadow-sm'
                    : 'border-[#dce5ee] bg-white text-[#465E73] hover:border-[#051723]/30 hover:text-[#051723]'
                }`}
              >
                {cat}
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

        {/* Profiles Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((member) => {
            const topLead = isTopRole(member.role);
            const teamLead = isTeamLeadRole(member.role);
            const ringAccent = topLead
              ? 'ring-[#FF9900]'
              : teamLead
              ? 'ring-[#19F8B9]'
              : 'ring-[#163c56]/40';
            return (
              <article
                key={member.id}
                className={`flex flex-col rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${
                  topLead
                    ? 'border-[#FF9900]/40 hover:border-[#FF9900]'
                    : teamLead
                    ? 'border-[#0bd198]/35 hover:border-[#0bd198]'
                    : 'border-[#dce5ee] hover:border-[#051723]/25'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#051723] font-display text-base font-bold text-white ring-2 ${ringAccent}`}
                  >
                    {getInitials(member.name)}
                  </div>
                  <div className="flex items-center gap-1.5">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#dce5ee] text-[#355066] transition hover:border-[#051723] hover:bg-[#051723] hover:text-[#19F8B9]"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {member.github && (
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on GitHub`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#dce5ee] text-[#355066] transition hover:border-[#051723] hover:bg-[#051723] hover:text-[#19F8B9]"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getRoleBadgeStyle(
                        member.role
                      )}`}
                    >
                      {member.role}
                    </span>
                    <span
                      className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getCategoryAccent(
                        member.category
                      )}`}
                    >
                      {member.category.replace(' Team', '')}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-[#051723]">
                    {member.name}
                  </h3>
                  {member.yearBranch && (
                    <p className="mt-0.5 text-[11px] font-medium text-[#647b8e]">
                      {member.yearBranch}
                    </p>
                  )}
                </div>

                <p className="mt-3 flex-1 text-xs leading-relaxed text-[#465E73] sm:text-[13px]">
                  {member.bio}
                </p>

                {member.certifications.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#ebf0f5] pt-3">
                    {member.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="inline-flex items-center gap-1 rounded-md bg-[#051723] px-2 py-0.5 text-[10px] font-semibold text-[#19F8B9]"
                      >
                        <Award className="h-3 w-3 text-[#FF9900]" />
                        {cert}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
