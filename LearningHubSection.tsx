import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Code2,
  Compass,
  ExternalLink,
  FileText,
  Search,
  Clock,
} from 'lucide-react';
import type { ResourceCategory, ResourceItem, SkillLevel } from '../types.ts';

interface LearningHubSectionProps {
  resources: ResourceItem[];
  domainFilter: string;
  onDomainFilterChange: (domain: string) => void;
}

const LEVELS: ('All' | SkillLevel)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const CATEGORIES: ('All' | ResourceCategory)[] = [
  'All',
  'Certification',
  'Roadmap',
  'Hands-on Lab',
  'GitHub',
  'Docs',
];

function CategoryIcon({ category }: { category: ResourceCategory }) {
  const cls = 'h-4 w-4';
  switch (category) {
    case 'Certification':
      return <Award className={cls} />;
    case 'Roadmap':
      return <Compass className={cls} />;
    case 'Hands-on Lab':
      return <Code2 className={cls} />;
    case 'GitHub':
      return <BookOpen className={cls} />;
    default:
      return <FileText className={cls} />;
  }
}

export function LearningHubSection({
  resources,
  domainFilter,
  onDomainFilterChange,
}: LearningHubSectionProps) {
  const [levelFilter, setLevelFilter] = useState<'All' | SkillLevel>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ResourceCategory>('All');
  const [query, setQuery] = useState('');

  const domains = useMemo(
    () => ['All', ...Array.from(new Set(resources.map((r) => r.domain)))],
    [resources]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((res) => {
      if (domainFilter !== 'All' && res.domain !== domainFilter) return false;
      if (levelFilter !== 'All' && res.level !== levelFilter) return false;
      if (categoryFilter !== 'All' && res.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        res.title.toLowerCase().includes(q) ||
        res.description.toLowerCase().includes(q) ||
        res.tags.some((t) => t.toLowerCase().includes(q)) ||
        res.provider.toLowerCase().includes(q)
      );
    });
  }, [resources, domainFilter, levelFilter, categoryFilter, query]);

  return (
    <section id="resources" className="relative bg-[#051723] bg-circuit-grid py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#19F8B9]/30 bg-[#081e2d] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#19F8B9]">
              06 · Learning Hub
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Curated Roadmaps, Labs & Certification Tracks
            </h2>
            <p className="mt-3 text-base text-[#9CB3C5]">
              Hand-picked AWS documentation, open-source GitHub workshops, and KBTCOE study guides filtered by skill level and cloud domain.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7393a8]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter labs, CLF-C02, GitHub..."
              aria-label="Search learning resources"
              className="w-full rounded-xl border border-[#1a435f] bg-[#081e2d] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#6f8fa4] focus:border-[#19F8B9] focus:outline-none focus:ring-2 focus:ring-[#19F8B9]/25"
            />
          </div>
        </div>

        {/* Multi-Filter Controls */}
        <div className="mt-8 grid gap-4 rounded-2xl border border-[#163c56] bg-[#081e2d]/85 p-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8ba6b8]">
              Domain
            </div>
            <select
              value={domainFilter}
              onChange={(e) => onDomainFilterChange(e.target.value)}
              aria-label="Filter resources by domain"
              className="w-full rounded-xl border border-[#1a435f] bg-[#051723] px-3.5 py-2 text-sm text-white focus:border-[#19F8B9] focus:outline-none"
            >
              {domains.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Cloud Domains' : d}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8ba6b8]">
              Level
            </div>
            <div className="flex flex-wrap gap-1.5">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    levelFilter === lvl
                      ? 'bg-[#19F8B9] text-[#051723]'
                      : 'bg-[#051723] text-[#CBDCE8] hover:bg-[#0e3046]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8ba6b8]">
              Resource Type
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    categoryFilter === cat
                      ? 'bg-[#FF9900] text-[#051723]'
                      : 'bg-[#051723] text-[#CBDCE8] hover:bg-[#0e3046]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-[#1f4d6d] bg-[#081e2d] p-12 text-center">
            <p className="font-display text-base font-bold text-white">No resources match these filters</p>
            <button
              type="button"
              onClick={() => {
                onDomainFilterChange('All');
                setLevelFilter('All');
                setCategoryFilter('All');
                setQuery('');
              }}
              className="mt-4 rounded-xl border border-[#19F8B9]/50 px-4 py-2 text-xs font-semibold text-[#19F8B9] hover:bg-[#19F8B9]/10"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-[#163c56] bg-[#081e2d] p-6 transition hover:-translate-y-0.5 hover:border-[#19F8B9]/60 hover:bg-[#0a2435]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      res.category === 'Certification'
                        ? 'bg-[#FF9900]/15 text-[#FF9900]'
                        : 'bg-[#19F8B9]/15 text-[#19F8B9]'
                    }`}
                  >
                    <CategoryIcon category={res.category} />
                    {res.category}
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#6f8fa4] transition group-hover:text-[#19F8B9]" />
                </div>

                <h3 className="mt-4 font-display text-base font-bold leading-snug text-white group-hover:text-[#19F8B9]">
                  {res.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#9CB3C5]">
                  {res.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#CBDCE8]">
                  <span className="rounded-md bg-[#051723] px-2 py-0.5 text-[#19F8B9]">
                    {res.level}
                  </span>
                  <span className="rounded-md bg-[#051723] px-2 py-0.5">{res.domain}</span>
                  <span className="inline-flex items-center gap-1 text-[#89a5b8]">
                    <Clock className="h-3 w-3" />
                    {res.duration}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#163c56] pt-3 text-xs text-[#89a5b8]">
                  <span>{res.provider}</span>
                  <span className="font-semibold text-[#FF9900] group-hover:underline">
                    Open track →
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
