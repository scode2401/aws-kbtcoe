import {
  Mail,
  Phone,
  MapPin,
  Lock,
  ExternalLink,
  Github,
  Linkedin,
  Instagram,
  Youtube,
  MessageSquare,
  Globe,
} from 'lucide-react';
import type { ClubMeta, SocialLink } from '../types.ts';

interface FooterProps {
  club: ClubMeta;
  socials: SocialLink[];
  onOpenAdmin: () => void;
  onOpenProjects: () => void;
}

function SocialIcon({ platform }: { platform: string }) {
  const cls = 'h-4 w-4';
  switch (platform.toLowerCase()) {
    case 'github':
      return <Github className={cls} />;
    case 'linkedin':
      return <Linkedin className={cls} />;
    case 'instagram':
      return <Instagram className={cls} />;
    case 'youtube':
      return <Youtube className={cls} />;
    case 'discord':
    case 'whatsapp':
      return <MessageSquare className={cls} />;
    default:
      return <Globe className={cls} />;
  }
}

export function Footer({ club, socials, onOpenAdmin, onOpenProjects }: FooterProps) {
  return (
    <footer className="border-t border-[#163c56] bg-[#051723] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#051723] ring-1 ring-[#19F8B9]/40">
                <img
                  src={club.logoUrl || '/assets/images/logo.png'}
                  alt={`${club.name} — ${club.collegeShort}`}
                  className="h-full w-full object-contain p-1"
                />
              </div>
              <div>
                <div className="font-display text-lg font-extrabold text-white">
                  {club.name}
                </div>
                <div className="text-xs font-semibold text-[#19F8B9]">{club.college}</div>
                <div className="text-xs text-[#9CB3C5]">{club.location}</div>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9CB3C5]">
              {club.tagline}
            </p>

            {/* Social Media Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${soc.label}: ${soc.handle}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#163c56] bg-[#081e2d] px-3 py-2 text-xs font-semibold text-[#CBDCE8] transition hover:border-[#19F8B9] hover:text-[#19F8B9]"
                >
                  <SocialIcon platform={soc.platform} />
                  {soc.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#19F8B9]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBDCE8]">
              <li><a href="#home" className="transition hover:text-[#19F8B9]">Home</a></li>
              <li><a href="#about" className="transition hover:text-[#19F8B9]">About SBG</a></li>
              <li><a href="#explore" className="transition hover:text-[#19F8B9]">What We Explore</a></li>
              <li><a href="#events" className="transition hover:text-[#19F8B9]">Events & Hackathons</a></li>
              <li>
                <button
                  type="button"
                  onClick={onOpenProjects}
                  className="transition hover:text-[#19F8B9]"
                >
                  Student Projects
                </button>
              </li>
              <li><a href="#resources" className="transition hover:text-[#19F8B9]">Learning Hub</a></li>
              <li><a href="#team" className="transition hover:text-[#19F8B9]">Meet the Team</a></li>
              <li><a href="#join" className="transition hover:text-[#19F8B9]">Join Community</a></li>
            </ul>
          </div>

          {/* Contact & Campus */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FF9900]">
              Chapter Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#CBDCE8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#19F8B9]" />
                <span>{club.campusAddress}</span>
              </li>
              {club.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#19F8B9]" />
                  <a href={`mailto:${club.email}`} className="transition hover:text-[#19F8B9]">
                    {club.email}
                  </a>
                </li>
              )}
              {club.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#19F8B9]" />
                  <span>{club.phone}</span>
                </li>
              )}
              {club.communityUrl && (
                <li className="flex items-center gap-2.5">
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#FF9900]" />
                  <a
                    href={club.communityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#FF9900]"
                  >
                    AWS Builder Center
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Admin Portal Trigger */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#163c56] pt-6 text-xs text-[#89a5b8] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {club.name} — {club.collegeShort}, Nashik. Student-led educational chapter.
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1a435f] bg-[#081e2d] px-3.5 py-2 text-xs font-semibold text-[#CBDCE8] transition hover:border-[#FF9900] hover:text-[#FF9900]"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin Portal
          </button>
        </div>
      </div>
    </footer>
  );
}
