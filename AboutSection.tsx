import { Target, Eye, Terminal, Award, Rocket, Users, CheckCircle2 } from 'lucide-react';
import type { ClubMeta } from '../types.ts';

interface AboutSectionProps {
  club: ClubMeta;
}

function BenefitIcon({ name }: { name: string }) {
  const cls = 'h-5 w-5';
  switch (name) {
    case 'Award':
      return <Award className={cls} />;
    case 'Rocket':
      return <Rocket className={cls} />;
    case 'Users':
      return <Users className={cls} />;
    default:
      return <Terminal className={cls} />;
  }
}

export function AboutSection({ club }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#F4F7FA] bg-light-grid py-20 text-[#051723] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#051723]/12 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#088a65]">
            03 · About SBG
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#051723] sm:text-4xl">
            Where Classroom Theory Meets Production Cloud Engineering
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#465E73] sm:text-lg">
            {club.aboutIntro}
          </p>
        </div>

        {/* Visual Showcase + Mission & Vision */}
        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Auditorium Visual Card */}
          <div className="relative overflow-hidden rounded-3xl border border-[#dce5ee] bg-[#051723] shadow-[0_18px_50px_-24px_rgba(5,23,35,0.45)] lg:col-span-6">
            <img
              src="/assets/images/event-workshop.png"
              alt="AWS Student Builder Group workshop at MVP's KBTCOE auditorium"
              className="h-full min-h-[280px] w-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#051723] via-[#051723]/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end justify-between gap-4 p-6">
              <div>
                <span className="inline-block rounded-full bg-[#19F8B9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#051723]">
                  {club.collegeShort}
                </span>
                <p className="mt-2 font-display text-lg font-bold text-white sm:text-xl">
                  Hands-on labs, architecture reviews & real deployments
                </p>
                <p className="mt-1 text-xs text-[#CBDCE8]">{club.location}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-[#051723] ring-1 ring-[#19F8B9]/50">
                <img
                  src={club.logoUrl || '/assets/images/logo.png'}
                  alt={`${club.shortName} logo`}
                  className="h-full w-full object-contain p-0.5"
                />
              </div>
            </div>
          </div>

          {/* Mission & Vision Cards */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="flex-1 rounded-3xl border border-[#dce5ee] bg-white p-7 shadow-sm transition hover:border-[#0bd198]/60 hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#051723] text-[#19F8B9]">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#088a65]">
                    Our Purpose
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#051723]">Mission</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#465E73] sm:text-base">
                {club.mission}
              </p>
            </div>

            <div className="flex-1 rounded-3xl border border-[#dce5ee] bg-white p-7 shadow-sm transition hover:border-[#FF9900]/60 hover:shadow-md">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#051723] text-[#FF9900]">
                  <Eye className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#c77400]">
                    Where We&apos;re Headed
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#051723]">Vision</h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#465E73] sm:text-base">
                {club.vision}
              </p>
            </div>
          </div>
        </div>

        {/* What Students Gain */}
        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-[#051723]">
              What You Gain by Joining
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#088a65]">
              <CheckCircle2 className="h-4 w-4" />
              Open to all engineering branches at KBTCOE
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {club.benefits.map((benefit, idx) => {
              const isMint = idx % 2 === 0;
              return (
                <div
                  key={benefit.title}
                  className="group rounded-2xl border border-[#dce5ee] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#051723]/25 hover:shadow-md"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                      isMint
                        ? 'bg-[#051723] text-[#19F8B9] group-hover:bg-[#19F8B9] group-hover:text-[#051723]'
                        : 'bg-[#051723] text-[#FF9900] group-hover:bg-[#FF9900] group-hover:text-[#051723]'
                    }`}
                  >
                    <BenefitIcon name={benefit.icon} />
                  </div>
                  <h4 className="mt-4 font-display text-base font-bold text-[#051723]">
                    {benefit.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#465E73]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
