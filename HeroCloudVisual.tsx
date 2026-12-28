import { useState } from 'react';
import { Cpu, Activity } from 'lucide-react';

interface CloudNode {
  id: string;
  label: string;
  service: string;
  az: string;
  role: string;
  latency: string;
  x: number;
  y: number;
  accent: 'mint' | 'orange';
}

const NODES: CloudNode[] = [
  {
    id: 'lambda',
    label: 'Lambda',
    service: 'AWS Lambda',
    az: 'ap-south-1a',
    role: 'Event-driven API & async compute',
    latency: '18ms',
    x: 112,
    y: 92,
    accent: 'orange',
  },
  {
    id: 'bedrock',
    label: 'Bedrock',
    service: 'Amazon Bedrock',
    az: 'ap-south-1b',
    role: 'Campus RAG & GenAI copilots',
    latency: '142ms',
    x: 388,
    y: 92,
    accent: 'mint',
  },
  {
    id: 's3',
    label: 'S3 + CDN',
    service: 'Amazon S3 & CloudFront',
    az: 'Edge · Mumbai',
    role: 'Static hosting & knowledge assets',
    latency: '11ms',
    x: 68,
    y: 235,
    accent: 'mint',
  },
  {
    id: 'ecs',
    label: 'Fargate',
    service: 'Amazon ECS Fargate',
    az: 'ap-south-1c',
    role: 'Containerized student microservices',
    latency: '24ms',
    x: 432,
    y: 235,
    accent: 'orange',
  },
  {
    id: 'dynamo',
    label: 'DynamoDB',
    service: 'Amazon DynamoDB',
    az: 'Multi-AZ',
    role: 'Single-digit ms RSVP & notice store',
    latency: '6ms',
    x: 122,
    y: 368,
    accent: 'mint',
  },
  {
    id: 'iam',
    label: 'IAM / KMS',
    service: 'AWS IAM & KMS',
    az: 'Global Guardrail',
    role: 'Least-privilege auth & encryption',
    latency: '4ms',
    x: 378,
    y: 368,
    accent: 'orange',
  },
];

export function HeroCloudVisual() {
  const [selectedId, setSelectedId] = useState<string>('bedrock');
  const activeNode = NODES.find((n) => n.id === selectedId) ?? NODES[0];

  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      {/* Ambient radial glow matching logo navy + mint + orange */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(25,248,185,0.22),rgba(255,153,0,0.08)_48%,transparent_72%)] blur-2xl"
      />

      <div className="relative overflow-hidden rounded-3xl border border-[#19F8B9]/25 bg-[#061824]/90 p-3 shadow-[0_24px_70px_-20px_rgba(4,17,26,0.9)] backdrop-blur-md sm:p-4">
        {/* Top telemetry strip */}
        <div className="mb-2 flex items-center justify-between px-2 pt-1 text-[11px] font-medium text-[#9CB3C5]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#19F8B9] animate-pulse" />
            VPC Mesh · <span className="font-semibold text-white">ap-south-1</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#163c56] bg-[#081e2d] px-2.5 py-0.5 text-[10px] tracking-wide text-[#19F8B9]">
            <Activity className="h-3 w-3" />
            3 AZs ACTIVE
          </span>
        </div>

        {/* Interactive Circuit + Cloud-Node SVG */}
        <svg
          viewBox="0 0 500 445"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Interactive cloud architecture microchip diagram showing AWS services connected to the central SBG core"
        >
          <defs>
            <linearGradient id="mintTrace" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#19F8B9" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0bd198" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="orangeTrace" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF9900" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFB038" stopOpacity="0.35" />
            </linearGradient>
            <radialGradient id="chipBg" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#0d3349" />
              <stop offset="100%" stopColor="#051723" />
            </radialGradient>
          </defs>

          {/* Outer AZ rings */}
          <circle
            cx="250"
            cy="228"
            r="178"
            fill="none"
            stroke="#163c56"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="250"
            cy="228"
            r="128"
            fill="none"
            stroke="#19F8B9"
            strokeOpacity="0.2"
            strokeWidth="1.2"
            className="animate-sbg-ring"
          />
          <circle
            cx="250"
            cy="228"
            r="96"
            fill="none"
            stroke="#163c56"
            strokeWidth="1.2"
          />

          {/* Subtle AZ labels */}
          <text x="250" y="38" textAnchor="middle" fill="#6f90a8" fontSize="10" fontWeight="600" letterSpacing="1.6">
            AVAILABILITY ZONES · NASHIK LABS
          </text>
          <text x="250" y="425" textAnchor="middle" fill="#6f90a8" fontSize="10" fontWeight="600" letterSpacing="1.4">
            CLICK ANY NODE TO INSPECT
          </text>

          {/* Circuit PCB corner lines echoing the logo's processor vibe */}
          <path
            d="M 22 60 H 54 L 74 80 M 478 60 H 446 L 426 80 M 22 396 H 54 L 74 376 M 478 396 H 446 L 426 376"
            fill="none"
            stroke="#19F8B9"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Connections from central microchip to each node */}
          {NODES.map((node) => {
            const isSelected = node.id === activeNode.id;
            const traceColor = node.accent === 'mint' ? '#19F8B9' : '#FF9900';
            const d = `M 250 228 L ${(250 + node.x) / 2} ${(228 + node.y) / 2} L ${node.x} ${node.y}`;
            return (
              <g key={`trace-${node.id}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={traceColor}
                  strokeOpacity={isSelected ? 0.45 : 0.16}
                  strokeWidth={isSelected ? 2.5 : 1.5}
                />
                <path
                  d={d}
                  fill="none"
                  stroke={traceColor}
                  strokeWidth={isSelected ? 2.5 : 1.8}
                  strokeDasharray="6 18"
                  strokeLinecap="round"
                  strokeOpacity={isSelected ? 1 : 0.65}
                  className={node.accent === 'mint' ? 'animate-sbg-dash' : 'animate-sbg-dash-slow'}
                />
              </g>
            );
          })}

          {/* Central Microchip Emblem (echoing the exact SBG logo processor icon) */}
          <g className="animate-sbg-float">
            {/* Processor pins - top */}
            {[-28, 0, 28].map((offset) => (
              <rect key={`pt-${offset}`} x={250 + offset - 5} y={162} width="10" height="22" rx="4" fill="#19F8B9" />
            ))}
            {/* bottom */}
            {[-28, 0, 28].map((offset) => (
              <rect key={`pb-${offset}`} x={250 + offset - 5} y={272} width="10" height="22" rx="4" fill="#19F8B9" />
            ))}
            {/* left */}
            {[-28, 0, 28].map((offset) => (
              <rect key={`pl-${offset}`} x={184} y={228 + offset - 5} width="22" height="10" rx="4" fill="#19F8B9" />
            ))}
            {/* right */}
            {[-28, 0, 28].map((offset) => (
              <rect key={`pr-${offset}`} x={294} y={228 + offset - 5} width="22" height="10" rx="4" fill="#19F8B9" />
            ))}

            {/* Outer neon-mint chip frame */}
            <rect
              x="202"
              y="180"
              width="96"
              height="96"
              rx="18"
              fill="url(#chipBg)"
              stroke="#19F8B9"
              strokeWidth="6"
            />
            {/* Inner core */}
            <rect
              x="217"
              y="195"
              width="66"
              height="66"
              rx="10"
              fill="#051723"
              stroke="#19F8B9"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <text
              x="250"
              y="224"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="15"
              fontWeight="800"
              fontFamily="Sora, Inter, sans-serif"
            >
              AWS
            </text>
            {/* Orange smile arc inside chip */}
            <path
              d="M 227 234 Q 250 247 273 233"
              fill="none"
              stroke="#FF9900"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 268 231 L 275 232 L 272 239"
              fill="none"
              stroke="#FF9900"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="250"
              y="252"
              textAnchor="middle"
              fill="#19F8B9"
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="1.6"
            >
              SBG CORE
            </text>
          </g>

          {/* Interactive Service Nodes */}
          {NODES.map((node) => {
            const isSelected = node.id === activeNode.id;
            const color = node.accent === 'mint' ? '#19F8B9' : '#FF9900';
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.service}: ${node.role}`}
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={node.x - 46}
                  y={node.y - 23}
                  width="92"
                  height="46"
                  rx="12"
                  fill={isSelected ? '#0d2e42' : '#081e2d'}
                  stroke={color}
                  strokeWidth={isSelected ? 2.4 : 1.3}
                  strokeOpacity={isSelected ? 1 : 0.6}
                />
                <circle cx={node.x - 31} cy={node.y - 6} r="3.5" fill={color} />
                <text
                  x={node.x + 4}
                  y={node.y - 2}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={node.x}
                  y={node.y + 13}
                  textAnchor="middle"
                  fill={color}
                  fontSize="9"
                  fontWeight="600"
                >
                  {node.latency}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Live Selected Node Inspector */}
        <div className="mt-1 flex items-center justify-between gap-3 rounded-2xl border border-[#163c56] bg-[#081e2d]/95 px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                activeNode.accent === 'mint'
                  ? 'bg-[#19F8B9]/15 text-[#19F8B9]'
                  : 'bg-[#FF9900]/15 text-[#FF9900]'
              }`}
            >
              <Cpu className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate font-display text-sm font-semibold text-white">
                  {activeNode.service}
                </span>
                <span className="hidden rounded-full bg-[#0c293c] px-2 py-0.5 text-[10px] font-medium text-[#9CB3C5] sm:inline-block">
                  {activeNode.az}
                </span>
              </div>
              <p className="truncate text-xs text-[#9CB3C5]">{activeNode.role}</p>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${
              activeNode.accent === 'mint'
                ? 'bg-[#19F8B9]/15 text-[#19F8B9]'
                : 'bg-[#FF9900]/15 text-[#FF9900]'
            }`}
          >
            {activeNode.latency}
          </span>
        </div>
      </div>
    </div>
  );
}
