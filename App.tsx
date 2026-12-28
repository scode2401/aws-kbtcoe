import { useCallback, useEffect, useState } from 'react';
import { Loader2, AlertTriangle, RefreshCw } from 'lucide-react';
import { publicApi } from './api/client.ts';
import type { BootstrapPayload, EventWithCounts } from './types.ts';
import { Navbar } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { ExploreSection } from './components/ExploreSection.tsx';
import { EventsSection } from './components/EventsSection.tsx';
import { LearningHubSection } from './components/LearningHubSection.tsx';
import { TeamSection } from './components/TeamSection.tsx';
import { HighlightsSection } from './components/HighlightsSection.tsx';
import { JoinSection } from './components/JoinSection.tsx';
import { Footer } from './components/Footer.tsx';
import { RsvpModal } from './components/RsvpModal.tsx';
import { ProjectsDrawer } from './components/ProjectsDrawer.tsx';
import { AdminConsole } from './components/AdminConsole.tsx';

export default function App() {
  const [data, setData] = useState<BootstrapPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeSection, setActiveSection] = useState('home');
  const [resourceDomainFilter, setResourceDomainFilter] = useState('All');
  const [rsvpEvent, setRsvpEvent] = useState<EventWithCounts | null>(null);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setError(null);
      const payload = await publicApi.bootstrap();
      setData(payload);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  // Track visible section for active nav state
  useEffect(() => {
    if (!data) return;
    const ids = ['home', 'about', 'explore', 'events', 'resources', 'team', 'highlights', 'join'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id === 'explore' ? 'about' : id === 'highlights' ? 'home' : id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [data]);

  const handleExploreResources = (domainName: string) => {
    setResourceDomainFilter(domainName);
    const el = document.getElementById('resources');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRsvpSuccess = (
    eventId: string,
    counts: { rsvpCount: number; waitlistCount: number }
  ) => {
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        events: prev.events.map((evt) =>
          evt.id === eventId
            ? { ...evt, rsvpCount: counts.rsvpCount, waitlistCount: counts.waitlistCount }
            : evt
        ),
        metrics: { ...prev.metrics, totalRsvps: prev.metrics.totalRsvps + 1 },
      };
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#051723] text-white">
        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-[#051723] ring-1 ring-[#19F8B9]/40">
          <img src="/assets/images/logo.png" alt="AWS SBG" className="h-full w-full object-contain p-1" />
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#19F8B9]">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading AWS SBG — MVP&apos;s KBTCOE...
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#051723] px-4 text-white">
        <div className="max-w-md rounded-3xl border border-[#163c56] bg-[#081e2d] p-8 text-center">
          <AlertTriangle className="mx-auto h-10 w-10 text-[#FF9900]" />
          <h1 className="mt-4 font-display text-xl font-bold">Could Not Reach App Server</h1>
          <p className="mt-2 text-sm text-[#9CB3C5]">
            {error || 'Make sure the Express server is running via npm run dev.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              void loadData();
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FF9900] px-5 py-2.5 text-sm font-bold text-[#051723] hover:bg-[#FFB038]"
          >
            <RefreshCw className="h-4 w-4" />
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#051723] text-white">
      {/* 01. Sticky Navigation Bar */}
      <Navbar
        club={data.club}
        activeSection={activeSection}
        onOpenProjects={() => setProjectsOpen(true)}
      />

      <main>
        {/* 02. Hero Section */}
        <HeroSection club={data.club} metrics={data.metrics} />

        {/* 03. About SBG */}
        <AboutSection club={data.club} />

        {/* 04. What We Explore */}
        <ExploreSection
          domains={data.domains}
          onExploreResources={handleExploreResources}
        />

        {/* 05. Events & Experiences */}
        <EventsSection events={data.events} onRsvp={(evt) => setRsvpEvent(evt)} />

        {/* 06. Learning Hub */}
        <LearningHubSection
          resources={data.resources}
          domainFilter={resourceDomainFilter}
          onDomainFilterChange={setResourceDomainFilter}
        />

        {/* 07. Meet the Team */}
        <TeamSection team={data.team} />

        {/* 08. Community Highlights (+ Featured Projects trigger) */}
        <HighlightsSection
          metrics={data.metrics}
          highlights={data.highlights}
          projects={data.projects}
          onOpenProjects={() => setProjectsOpen(true)}
        />

        {/* 09. Join the Community (+ Membership Form & FAQs) */}
        <JoinSection club={data.club} faqs={data.faqs} />
      </main>

      {/* 10. Footer with Admin Portal Trigger */}
      <Footer
        club={data.club}
        socials={data.socials}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenProjects={() => setProjectsOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      {rsvpEvent && (
        <RsvpModal
          event={rsvpEvent}
          onClose={() => setRsvpEvent(null)}
          onSuccess={handleRsvpSuccess}
        />
      )}

      <ProjectsDrawer
        open={projectsOpen}
        projects={data.projects}
        onClose={() => setProjectsOpen(false)}
      />

      <AdminConsole
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        onDataChanged={() => void loadData()}
      />
    </div>
  );
}
