import { ArrowRight, Calendar, Sparkles, MapPin } from 'lucide-react';
import type { ClubMeta, CommunityMetrics } from '../types.ts';
import { HeroCloudVisual } from './HeroCloudVisual.tsx';

interface HeroSectionProps {
  club: ClubMeta;
  metrics: CommunityMetrics;
}

export function HeroSection({ club, metrics }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#051723] bg-circuit-grid pb-20 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Subtle top-left & bottom-right gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-24 h-96 w-96 rounded-full bg-[#19F8B9]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#FF9900]/10 blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-6">
          {/* Official Logo Badge */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#19F8B9]/30 bg-[#081e2d]/90 py-1.5 pl-1.5 pr-4 backdrop-blur-sm">
            <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-[#051723] ring-1 ring-[#19F8B9]/40">
              <img
                src={club.logoUrl || '/assets/images/logo.png'}
                alt=""
                className="h-full w-full object-contain"
              />
            </span>
            <span className="text-xs font-semibold tracking-wide text-[#19F8B9]">
              Official Chapter
            </span>
            <span className="text-[#375c77]">•</span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#dce8f1]">
              <MapPin className="h-3 w-3 text-[#FF9900]" />
              {club.collegeShort}, Nashik
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.55rem]">
            Build the Cloud.{' '}
            <span className="text-[#19F8B9]">Grow Together</span> as{' '}
            <span className="relative inline-block">
              Student Builders.
              <svg
                aria-hidden="true"
                viewBox="0 0 260 16"
                className="mt-1 h-3 w-full text-[#FF9900]"
                fill="none"
              >
                <path
                  d="M4 10 Q130 2 256 9"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B6CAD8] sm:text-lg">
            {club.heroDescription}
          </p>

          {/* Primary CTAs (AWS Smile Orange for primary CTA) */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#events"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF9900] px-6 py-3.5 text-sm font-bold text-[#051723] glow-orange transition hover:bg-[#FFB038] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9900] focus-visible:ring-offset-2 focus-visible:ring-offset-[#051723]"
            >
              <Calendar className="h-4.5 w-4.5" />
              Explore Events
            </a>
            <a
              href="#join"
              className="inline-flex items-center gap-2 rounded-xl border border-[#19F8B9]/45 bg-[#081e2d] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#19F8B9] hover:bg-[#0d2d42] hover:text-[#19F8B9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#19F8B9]"
            >
              Join Community
              <ArrowRight className="h-4.5 w-4.5" />
            </a>
          </div>

          {/* Live Telemetry Snapshot */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#163c56] pt-6 sm:max-w-lg">
            <div>
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                {metrics.activeMembers}+
              </div>
              <div className="mt-0.5 text-xs font-medium text-[#9CB3C5]">Active Builders</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-[#19F8B9] sm:text-3xl">
                {metrics.certificationsEarned}+
              </div>
              <div className="mt-0.5 text-xs font-medium text-[#9CB3C5]">AWS Certifications</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-[#FF9900] sm:text-3xl">
                {metrics.projectsShipped}+
              </div>
              <div className="mt-0.5 text-xs font-medium text-[#9CB3C5]">Cloud Projects</div>
            </div>
          </div>

          {/* Subtle chapter line */}
          <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#7f9fb5]">
            <Sparkles className="h-3.5 w-3.5 text-[#19F8B9]" />
            {club.college} • Est. {club.foundedYear}
          </p>
        </div>

        {/* Right Interactive Cloud + Microchip Visual */}
        <div className="lg:col-span-6">
          <HeroCloudVisual />
        </div>
      </div>
    </section>
  );
}
