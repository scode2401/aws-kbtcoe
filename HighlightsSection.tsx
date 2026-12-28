import { useMemo, useState } from 'react';
import {
  Award,
  FolderGit2,
  Trophy,
  Sparkles,
  ArrowRight,
  Users,
  Rocket,
  CalendarCheck,
} from 'lucide-react';
import type {
  CommunityMetrics,
  HighlightCategory,
  HighlightItem,
  ProjectItem,
} from '../types.ts';

interface HighlightsSectionProps {
  metrics: CommunityMetrics;
  highlights: HighlightItem[];
  projects: ProjectItem[];
  onOpenProjects: () => void;
}

const CATEGORIES: ('All' | HighlightCategory)[] = [
  'All',
  'Student Achievements',
  'Certifications Earned',
  'Project Launches',
  'Hackathon Participation',
];

function CategoryIcon({ cat }: { cat: HighlightCategory }) {
  const cls = 'h-4 w-4';
  switch (cat) {
    case 'Certifications Earned':
      return <Award className={cls} />;
    case 'Project Launches':
      return <Rocket className={cls} />;
    case 'Hackathon Participation':
      return <Trophy className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

export function HighlightsSection({
  metrics,
  highlights,
  projects,
  onOpenProjects,
}: HighlightsSectionProps) {
  const [selected, setSelected] = useState<'All' | HighlightCategory>('All');

  const visible = useMemo(
    () => (selected === 'All' ? highlights : highlights.filter((h) => h.category === selected)),
    [highlights, selected]
  );

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured).slice(0, 3),
    [projects]
  );

  const statCards = [
    {
      label: 'Active Members',
      value: `${metrics.activeMembers}+`,
      icon: Users,
      accent: 'text-[#19F8B9]',
    },
    {
      label: 'Workshops & Sessions',
      value: `${metrics.workshopsHosted}+`,
      icon: CalendarCheck,
      accent: 'text-[#FF9900]',
    },
    {
      label: 'Certifications Earned',
      value: `${metrics.certificationsEarned}+`,
      icon: Award,
      accent: 'text-[#19F8B9]',
    },
    {
      label: 'Hackathon Teams',
      value: `${metrics.hackathonTeams}+`,
      icon: Trophy,
      accent: 'text-[#FF9900]',
    },
  ];

  return (
    <section id="highlights" className="relative bg-[#051723] bg-circuit-grid py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#19F8B9]/30 bg-[#081e2d] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#19F8B9]">
            08 · Community Highlights
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Impact Built by KBTCOE Students
          </h2>
          <p className="mt-3 text-base text-[#9CB3C5]">
            Real certifications, national hackathon finishes, live campus launches, and open-source contributions from our chapter.
          </p>
        </div>

        {/* Impact Metric Cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#163c56] bg-[#081e2d] p-5 text-center transition hover:border-[#19F8B9]/40"
              >
                <Icon className={`mx-auto h-5 w-5 ${stat.accent}`} />
                <div className={`mt-2.5 font-display text-3xl font-extrabold ${stat.accent}`}>
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-[#9CB3C5]">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-[#19F8B9] bg-[#19F8B9] text-[#051723]'
                    : 'border-[#1a435f] bg-[#081e2d] text-[#CBDCE8] hover:border-[#19F8B9]/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Highlight Stories Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item) => {
            const isOrange =
              item.category === 'Hackathon Participation' || item.category === 'Project Launches';
            return (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-[#163c56] bg-[#081e2d] p-5 transition hover:border-[#19F8B9]/45"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      isOrange
                        ? 'bg-[#FF9900]/15 text-[#FF9900]'
                        : 'bg-[#19F8B9]/15 text-[#19F8B9]'
                    }`}
                  >
                    <CategoryIcon cat={item.category} />
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-medium text-[#7e9eb4]">{item.date}</span>
                </div>

                <div
                  className={`mt-4 font-display text-3xl font-extrabold ${
                    isOrange ? 'text-[#FF9900]' : 'text-[#19F8B9]'
                  }`}
                >
                  {item.metric}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-[#9CB3C5]">
                  {item.metricLabel}
                </div>

                <h3 className="mt-3 font-display text-sm font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#9CB3C5]">
                  {item.description}
                </p>

                <div className="mt-4 border-t border-[#163c56] pt-2.5 text-[11px] font-medium text-[#CBDCE8]">
                  {item.actor}
                </div>
              </article>
            );
          })}
        </div>

        {/* Featured Projects Spotlight Card + Drawer Trigger */}
        <div
          id="projects"
          className="mt-14 rounded-3xl border border-[#19F8B9]/25 bg-gradient-to-br from-[#081e2d] to-[#051723] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#19F8B9]">
                <FolderGit2 className="h-4 w-4" />
                Shipped by Our Builders
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                Student Cloud Projects Showcase
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenProjects}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF9900] px-5 py-2.5 text-sm font-bold text-[#051723] transition hover:bg-[#FFB038]"
            >
              Browse All {projects.length} Projects
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {featuredProjects.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-col rounded-2xl border border-[#163c56] bg-[#051723] p-5 transition hover:border-[#19F8B9]/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#19F8B9]">{proj.domain}</span>
                  <span className="rounded-full bg-[#19F8B9]/12 px-2 py-0.5 text-[10px] font-bold text-[#19F8B9]">
                    {proj.status}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-base font-bold text-white">{proj.title}</h4>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#9CB3C5]">
                  {proj.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.awsServices.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-[#163c56] bg-[#081e2d] px-2 py-0.5 text-[10px] font-medium text-[#CBDCE8]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-3 text-[11px] font-medium text-[#FF9900]">{proj.metrics}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
