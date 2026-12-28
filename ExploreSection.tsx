import { useState } from 'react';
import {
  Cloud,
  BrainCircuit,
  GitBranch,
  Zap,
  ShieldCheck,
  Network,
  ArrowUpRight,
  Clock,
  Layers,
} from 'lucide-react';
import type { DomainItem } from '../types.ts';

interface ExploreSectionProps {
  domains: DomainItem[];
  onExploreResources: (domainName: string) => void;
}

function DomainIcon({ icon, className = 'h-5 w-5' }: { icon: string; className?: string }) {
  switch (icon) {
    case 'BrainCircuit':
      return <BrainCircuit className={className} />;
    case 'GitBranch':
      return <GitBranch className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Network':
      return <Network className={className} />;
    default:
      return <Cloud className={className} />;
  }
}

export function ExploreSection({ domains, onExploreResources }: ExploreSectionProps) {
  const [activeId, setActiveId] = useState<string>(domains[0]?.id ?? '');
  const active = domains.find((d) => d.id === activeId) ?? domains[0];

  if (!active) return null;

  return (
    <section id="explore" className="relative bg-[#051723] bg-circuit-grid py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#19F8B9]/30 bg-[#081e2d] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#19F8B9]">
            04 · What We Explore
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Six Cloud Engineering Tracks
          </h2>
          <p className="mt-3 text-base text-[#9CB3C5] sm:text-lg">
            Select any domain below to inspect core AWS services, guided sprint tracks, and starter projects you can build with our squads.
          </p>
        </div>

        {/* Interactive Domain Tab Grid */}
        <div
          role="tablist"
          aria-label="Cloud domains"
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {domains.map((domain) => {
            const isSelected = domain.id === active.id;
            const isMint = domain.accent === 'mint';
            return (
              <button
                key={domain.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveId(domain.id)}
                className={`flex flex-col items-start gap-2.5 rounded-2xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#19F8B9] ${
                  isSelected
                    ? isMint
                      ? 'border-[#19F8B9] bg-[#0c2d40] shadow-[0_0_24px_-6px_rgba(25,248,185,0.4)]'
                      : 'border-[#FF9900] bg-[#162736] shadow-[0_0_24px_-6px_rgba(255,153,0,0.4)]'
                    : 'border-[#163c56] bg-[#081e2d] hover:border-[#2a5e80] hover:bg-[#0b2638]'
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    isSelected
                      ? isMint
                        ? 'bg-[#19F8B9] text-[#051723]'
                        : 'bg-[#FF9900] text-[#051723]'
                      : isMint
                      ? 'bg-[#19F8B9]/12 text-[#19F8B9]'
                      : 'bg-[#FF9900]/12 text-[#FF9900]'
                  }`}
                >
                  <DomainIcon icon={domain.icon} />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white leading-snug">
                    {domain.shortLabel}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#89a5b8]">{domain.trackDuration}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Domain Detail Panel */}
        <div
          role="tabpanel"
          className={`mt-7 overflow-hidden rounded-3xl border bg-[#081e2d]/95 p-6 shadow-2xl sm:p-8 lg:p-10 ${
            active.accent === 'mint' ? 'border-[#19F8B9]/35' : 'border-[#FF9900]/35'
          }`}
        >
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Description & Services */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    active.accent === 'mint'
                      ? 'bg-[#19F8B9]/15 text-[#19F8B9]'
                      : 'bg-[#FF9900]/15 text-[#FF9900]'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {active.trackDuration}
                </span>
                <span className="text-xs font-medium text-[#89a5b8]">Hands-On Track</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                {active.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#19F8B9] sm:text-base">
                {active.tagline}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#B6CAD8] sm:text-base">
                {active.description}
              </p>

              <div className="mt-6">
                <div className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9CB3C5]">
                  <Layers className="h-3.5 w-3.5 text-[#19F8B9]" />
                  Core AWS Services Covered
                </div>
                <div className="flex flex-wrap gap-2">
                  {active.awsServices.map((svc) => (
                    <span
                      key={svc}
                      className="rounded-lg border border-[#1a435f] bg-[#051723] px-3 py-1.5 text-xs font-medium text-[#E5F0F7]"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onExploreResources(active.name)}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#FF9900] px-5 py-2.5 text-sm font-bold text-[#051723] transition hover:bg-[#FFB038]"
              >
                View {active.shortLabel} Resources
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Starter Projects List */}
            <div className="lg:col-span-6">
              <div className="h-full rounded-2xl border border-[#163c56] bg-[#051723]/90 p-6">
                <h4 className="font-display text-base font-bold text-white">
                  Starter Build Ideas
                </h4>
                <p className="mt-1 text-xs text-[#89a5b8]">
                  Weekend-sized labs you can ship and add straight to your GitHub portfolio.
                </p>

                <div className="mt-5 space-y-3.5">
                  {active.starterProjects.map((proj, idx) => (
                    <div
                      key={proj.title}
                      className="rounded-xl border border-[#163c56] bg-[#081e2d] p-4 transition hover:border-[#19F8B9]/45"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#051723] text-xs font-bold text-[#19F8B9]">
                            0{idx + 1}
                          </span>
                          <div>
                            <h5 className="text-sm font-semibold text-white">{proj.title}</h5>
                            <p className="mt-1 text-xs text-[#9CB3C5]">Stack: {proj.stack}</p>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            proj.difficulty === 'Beginner'
                              ? 'bg-[#19F8B9]/15 text-[#19F8B9]'
                              : proj.difficulty === 'Intermediate'
                              ? 'bg-[#FF9900]/15 text-[#FF9900]'
                              : 'bg-sky-400/15 text-sky-300'
                          }`}
                        >
                          {proj.difficulty}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
