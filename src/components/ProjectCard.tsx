import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useAnimations'
import type { Project } from '@/data/portfolio'

/* ===== Monochrome + Single Accent Engineering Schematic Previews ===== */

function CvPlatformSchematic() {
  return (
    <div
      className="relative flex h-[220px] w-full flex-col justify-between overflow-hidden border border-[var(--border)] bg-[var(--schematic-bg)] p-3 sm:h-[240px]"
      role="img"
      aria-label="Conceptual wireframe schematic of a real-time computer vision surveillance dashboard showing bounding boxes and telemetry"
    >
      {/* Top schematic bar */}
      <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-[var(--schematic-text)]">
        <span>FIG 01 / CV-PIPELINE</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span>CONCEPTUAL SCHEMATIC</span>
        </span>
      </div>

      {/* Main wireframe viewport */}
      <svg
        className="my-auto h-[168px] w-full"
        viewBox="0 0 420 168"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="cv-blueprint-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--schematic-grid)" strokeWidth="0.75" />
          </pattern>
        </defs>

        {/* Video Frame */}
        <rect x="4" y="6" width="276" height="156" fill="var(--schematic-panel)" stroke="var(--schematic-line)" strokeWidth="1" />
        <rect x="4" y="6" width="276" height="156" fill="url(#cv-blueprint-grid)" />

        {/* Crosshair center marker */}
        <line x1="136" y1="84" x2="148" y2="84" stroke="var(--schematic-line)" strokeWidth="0.75" />
        <line x1="142" y1="78" x2="142" y2="90" stroke="var(--schematic-line)" strokeWidth="0.75" />

        {/* Detection box 1 — Person with pose skeleton */}
        <rect x="34" y="34" width="60" height="96" fill="var(--accent-tint)" stroke="var(--accent)" strokeWidth="1.25" strokeDasharray="4 2" />
        <rect x="34" y="21" width="60" height="13" fill="var(--accent)" />
        <text x="38" y="30" fill="var(--accent-ink)" fontSize="7" fontFamily="JetBrains Mono, monospace" fontWeight="600">ID:01 PERSON</text>
        {/* Pose skeleton */}
        <circle cx="64" cy="52" r="5" stroke="var(--accent)" strokeWidth="1" fill="none" />
        <line x1="64" y1="57" x2="64" y2="88" stroke="var(--accent)" strokeWidth="1" />
        <line x1="48" y1="68" x2="80" y2="68" stroke="var(--accent)" strokeWidth="1" />
        <line x1="64" y1="88" x2="52" y2="116" stroke="var(--accent)" strokeWidth="1" />
        <line x1="64" y1="88" x2="76" y2="116" stroke="var(--accent)" strokeWidth="1" />
        <circle cx="48" cy="68" r="1.5" fill="var(--accent)" />
        <circle cx="80" cy="68" r="1.5" fill="var(--accent)" />
        <circle cx="52" cy="116" r="1.5" fill="var(--accent)" />
        <circle cx="76" cy="116" r="1.5" fill="var(--accent)" />

        {/* Detection box 2 — Unattended Bag */}
        <rect x="130" y="92" width="52" height="38" fill="var(--schematic-fill)" stroke="var(--ink-primary)" strokeWidth="1" strokeDasharray="3 2" />
        <rect x="130" y="79" width="44" height="13" fill="var(--ink-primary)" />
        <text x="134" y="88" fill="var(--bg-primary)" fontSize="7" fontFamily="JetBrains Mono, monospace" fontWeight="600">OBJ:BAG</text>

        {/* Detection box 3 — Person */}
        <rect x="206" y="42" width="50" height="86" fill="var(--schematic-fill)" stroke="var(--schematic-line)" strokeWidth="1" strokeDasharray="4 2" />
        <rect x="206" y="29" width="48" height="13" fill="var(--schematic-fill-strong)" stroke="var(--schematic-line)" strokeWidth="0.75" />
        <text x="210" y="38" fill="var(--schematic-text)" fontSize="7" fontFamily="JetBrains Mono, monospace">ID:02</text>

        {/* Frame footer coordinates */}
        <text x="12" y="154" fill="var(--schematic-text)" fontSize="7" fontFamily="JetBrains Mono, monospace">CAM-01 · 1920x1080 · ASYNC STREAM</text>

        {/* Right Telemetry Panel */}
        <rect x="292" y="6" width="124" height="156" fill="var(--schematic-panel)" stroke="var(--schematic-line)" strokeWidth="1" />
        <text x="302" y="22" fill="var(--ink-primary)" fontSize="7" fontFamily="JetBrains Mono, monospace" fontWeight="600">EVENT MONITOR</text>
        <line x1="292" y1="30" x2="416" y2="30" stroke="var(--schematic-grid)" strokeWidth="1" />

        {/* Metric rows */}
        <text x="302" y="45" fill="var(--schematic-text)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">PIPELINE</text>
        <rect x="366" y="38" width="40" height="10" fill="var(--accent-tint)" stroke="var(--accent)" strokeWidth="0.75" />
        <text x="372" y="45" fill="var(--accent)" fontSize="6" fontFamily="JetBrains Mono, monospace">YOLOv8</text>

        <text x="302" y="63" fill="var(--schematic-text)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">POSE EST.</text>
        <text x="372" y="63" fill="var(--ink-primary)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">ACTIVE</text>

        <text x="302" y="81" fill="var(--schematic-text)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">BACKEND</text>
        <text x="370" y="81" fill="var(--ink-primary)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">FastAPI</text>

        <line x1="302" y1="92" x2="406" y2="92" stroke="var(--schematic-grid)" strokeWidth="1" />
        <text x="302" y="106" fill="var(--schematic-text)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">ACTIVITY TRACE</text>

        {/* Minimal activity sparkline */}
        <polyline
          points="302,138 318,132 334,136 350,122 366,127 382,115 398,120 406,112"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.25"
        />
        <line x1="302" y1="144" x2="406" y2="144" stroke="var(--schematic-line)" strokeWidth="0.75" />
        <text x="302" y="154" fill="var(--schematic-text)" fontSize="6" fontFamily="JetBrains Mono, monospace">T-60s</text>
        <text x="392" y="154" fill="var(--schematic-text)" fontSize="6" fontFamily="JetBrains Mono, monospace">NOW</text>
      </svg>

      {/* Bottom meta bar */}
      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--schematic-text)]">
        <span>OVERLAY: HTML5 CANVAS</span>
        <span>OPENCV · REST API</span>
      </div>
    </div>
  )
}

function GroceryStoreSchematic() {
  return (
    <div
      className="relative flex h-[220px] w-full flex-col justify-between overflow-hidden border border-[var(--border)] bg-[var(--schematic-bg)] p-3 sm:h-[240px]"
      role="img"
      aria-label="Conceptual wireframe schematic of Market Buddy grocery storefront and admin inventory CRUD interface"
    >
      <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-[var(--schematic-text)]">
        <span>FIG 02 / STOREFRONT-UI</span>
        <span>CONCEPTUAL SCHEMATIC</span>
      </div>

      <svg
        className="my-auto h-[168px] w-full"
        viewBox="0 0 420 168"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Browser chrome header */}
        <rect x="4" y="6" width="412" height="24" fill="var(--schematic-panel)" stroke="var(--schematic-line)" strokeWidth="1" />
        <rect x="14" y="14" width="54" height="8" fill="var(--ink-primary)" />
        {/* Nav pills */}
        <rect x="92" y="13" width="38" height="10" fill="var(--accent-tint)" stroke="var(--accent)" strokeWidth="0.75" />
        <text x="100" y="20" fill="var(--accent)" fontSize="6" fontFamily="JetBrains Mono, monospace">ALL</text>
        <rect x="136" y="13" width="46" height="10" stroke="var(--schematic-line)" strokeWidth="0.75" />
        <text x="142" y="20" fill="var(--schematic-text)" fontSize="6" fontFamily="JetBrains Mono, monospace">FRESH</text>
        <rect x="188" y="13" width="46" height="10" stroke="var(--schematic-line)" strokeWidth="0.75" />
        <text x="194" y="20" fill="var(--schematic-text)" fontSize="6" fontFamily="JetBrains Mono, monospace">DAIRY</text>

        {/* Cart counter */}
        <rect x="352" y="12" width="54" height="12" fill="var(--ink-primary)" />
        <text x="360" y="20" fill="var(--bg-primary)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">CART [02]</text>

        {/* 3 Product cards */}
        {[
          { x: 4, label: 'ITEM-A1', tag: 'IN STOCK' },
          { x: 102, label: 'ITEM-B4', tag: 'IN STOCK' },
          { x: 200, label: 'ITEM-C2', tag: 'LOW QTY' },
        ].map((item, idx) => (
          <g key={item.label}>
            <rect x={item.x} y="38" width="90" height="124" fill="var(--schematic-panel)" stroke="var(--schematic-line)" strokeWidth="1" />
            <rect x={item.x + 8} y="46" width="74" height="48" fill="var(--schematic-fill)" stroke="var(--schematic-grid)" strokeWidth="1" />
            <line x1={item.x + 8} y1="46" x2={item.x + 82} y2="94" stroke="var(--schematic-grid)" strokeWidth="0.75" />
            <line x1={item.x + 82} y1="46" x2={item.x + 8} y2="94" stroke="var(--schematic-grid)" strokeWidth="0.75" />
            <text x={item.x + 8} y="108" fill="var(--ink-primary)" fontSize="7" fontFamily="JetBrains Mono, monospace" fontWeight="600">{item.label}</text>
            <rect x={item.x + 8} y="114" width="50" height="5" fill="var(--schematic-fill-strong)" />
            <text x={item.x + 8} y="130" fill={idx === 2 ? 'var(--accent)' : 'var(--schematic-text)'} fontSize="6" fontFamily="JetBrains Mono, monospace">{item.tag}</text>
            <rect x={item.x + 8} y="138" width="74" height="16" fill={idx === 0 ? 'var(--accent)' : 'none'} stroke={idx === 0 ? 'var(--accent)' : 'var(--schematic-line)'} strokeWidth="0.75" />
            <text x={item.x + 28} y="148" fill={idx === 0 ? 'var(--accent-ink)' : 'var(--ink-primary)'} fontSize="6" fontFamily="JetBrains Mono, monospace">+ CART</text>
          </g>
        ))}

        {/* Right Admin CRUD Panel */}
        <rect x="298" y="38" width="118" height="124" fill="var(--schematic-panel)" stroke="var(--schematic-line)" strokeWidth="1" />
        <text x="308" y="54" fill="var(--ink-primary)" fontSize="7" fontFamily="JetBrains Mono, monospace" fontWeight="600">ADMIN / CRUD</text>
        <line x1="298" y1="62" x2="416" y2="62" stroke="var(--schematic-grid)" strokeWidth="1" />

        {['CREATE', 'READ', 'UPDATE', 'DELETE'].map((op, i) => (
          <g key={op}>
            <rect
              x="308"
              y={72 + i * 20}
              width="98"
              height="14"
              fill={i === 0 ? 'var(--accent-tint)' : 'var(--schematic-fill)'}
              stroke={i === 0 ? 'var(--accent)' : 'var(--schematic-grid)'}
              strokeWidth="0.75"
            />
            <text x="314" y={81 + i * 20} fill={i === 0 ? 'var(--accent)' : 'var(--schematic-text)'} fontSize="6" fontFamily="JetBrains Mono, monospace">
              {op}
            </text>
            <text x="380" y={81 + i * 20} fill="var(--schematic-text)" fontSize="6" fontFamily="JetBrains Mono, monospace">
              SQL
            </text>
          </g>
        ))}
      </svg>

      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--schematic-text)]">
        <span>STATE: HOOKS + TYPESCRIPT</span>
        <span>BACKEND: SUPABASE</span>
      </div>
    </div>
  )
}

function FileSharingSchematic() {
  return (
    <div
      className="relative flex h-[220px] w-full flex-col justify-between overflow-hidden border border-[var(--border)] bg-[var(--schematic-bg)] p-3 sm:h-[240px]"
      role="img"
      aria-label="Conceptual wireframe schematic of a cloud-native micro file sharing platform showing authentication, upload queue, and SQL query optimization"
    >
      <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-[var(--schematic-text)]">
        <span>FIG 03 / FILE-API-SCHEMA</span>
        <span>CONCEPTUAL SCHEMATIC</span>
      </div>

      <svg
        className="my-auto h-[168px] w-full"
        viewBox="0 0 420 168"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Left Auth & Sidebar rail */}
        <rect x="4" y="6" width="106" height="156" fill="var(--schematic-panel)" stroke="var(--schematic-line)" strokeWidth="1" />
        <text x="14" y="22" fill="var(--ink-primary)" fontSize="7" fontFamily="JetBrains Mono, monospace" fontWeight="600">ACCESS / AUTH</text>
        <line x1="4" y1="30" x2="110" y2="30" stroke="var(--schematic-grid)" strokeWidth="1" />

        <rect x="14" y="40" width="86" height="18" fill="var(--accent-tint)" stroke="var(--accent)" strokeWidth="0.75" />
        <text x="20" y="51" fill="var(--accent)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">TOKEN VERIFIED</text>

        <text x="14" y="76" fill="var(--schematic-text)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">CAPACITY</text>
        <text x="14" y="88" fill="var(--ink-primary)" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">100+ REQ</text>

        <line x1="14" y1="100" x2="100" y2="100" stroke="var(--schematic-grid)" strokeWidth="1" />
        <text x="14" y="116" fill="var(--schematic-text)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">QUERY LATENCY</text>
        <text x="14" y="128" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">~25% FASTER</text>

        <rect x="14" y="138" width="86" height="12" fill="var(--schematic-fill)" stroke="var(--schematic-grid)" strokeWidth="0.75" />
        <rect x="14" y="138" width="60" height="12" fill="var(--accent)" />

        {/* Right File & Upload Area */}
        <rect x="122" y="6" width="294" height="156" fill="var(--schematic-panel)" stroke="var(--schematic-line)" strokeWidth="1" />

        {/* Upload Dropzone */}
        <rect x="134" y="18" width="270" height="36" fill="var(--schematic-fill)" stroke="var(--schematic-line)" strokeWidth="1" strokeDasharray="4 3" />
        <text x="148" y="34" fill="var(--ink-primary)" fontSize="7" fontFamily="JetBrains Mono, monospace" fontWeight="600">POST /api/files/upload</text>
        <text x="148" y="45" fill="var(--schematic-text)" fontSize="6" fontFamily="JetBrains Mono, monospace">Authenticated Multipart Stream → SQL Metadata Index</text>

        {/* Table Header */}
        <text x="134" y="72" fill="var(--schematic-text)" fontSize="6" fontFamily="JetBrains Mono, monospace">OBJECT</text>
        <text x="276" y="72" fill="var(--schematic-text)" fontSize="6" fontFamily="JetBrains Mono, monospace">PERMISSION</text>
        <text x="364" y="72" fill="var(--schematic-text)" fontSize="6" fontFamily="JetBrains Mono, monospace">STATUS</text>
        <line x1="134" y1="78" x2="404" y2="78" stroke="var(--schematic-line)" strokeWidth="0.75" />

        {[
          { name: 'architecture-spec.pdf', perm: 'SHARED', status: '200 OK', accent: true },
          { name: 'dataset-index.sql', perm: 'PRIVATE', status: '200 OK', accent: false },
          { name: 'release-notes.md', perm: 'SHARED', status: '200 OK', accent: false },
        ].map((row, idx) => (
          <g key={row.name}>
            <rect
              x="134"
              y={86 + idx * 23}
              width="270"
              height="18"
              fill={idx === 0 ? 'var(--accent-tint)' : 'none'}
              stroke="var(--schematic-grid)"
              strokeWidth="0.75"
            />
            <text x="142" y={97 + idx * 23} fill="var(--ink-primary)" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
              {row.name}
            </text>
            <text x="276" y={97 + idx * 23} fill={row.accent ? 'var(--accent)' : 'var(--schematic-text)'} fontSize="6" fontFamily="JetBrains Mono, monospace">
              {row.perm}
            </text>
            <text x="364" y={97 + idx * 23} fill="var(--schematic-text)" fontSize="6" fontFamily="JetBrains Mono, monospace">
              {row.status}
            </text>
          </g>
        ))}
      </svg>

      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--schematic-text)]">
        <span>API: FASTAPI + PYTHON</span>
        <span>OPTIMIZATION: SQL QUERIES</span>
      </div>
    </div>
  )
}

const visualComponents: Record<Project['visual'], React.FC> = {
  'cv-platform': CvPlatformSchematic,
  'grocery-store': GroceryStoreSchematic,
  'file-sharing': FileSharingSchematic,
}

/* ===== Case Study ProjectCard ===== */

interface ProjectCardProps {
  project: Project
  index?: number
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const reduced = useReducedMotion()
  const VisualComponent = visualComponents[project.visual]

  return (
    <article
      className="border border-[var(--border)] bg-[var(--bg-surface)] p-5 sm:p-7 transition-colors duration-150 hover:border-[var(--border-strong)]"
      aria-label={`Project: ${project.title}`}
    >
      {/* Meta header row */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-medium text-[var(--accent)] tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="mono-label text-[var(--ink-muted)]">
            {project.category}
          </span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-1" title="Demo URL not yet published">
            <span>Live Demo</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            <span className="sr-only">coming soon</span>
          </span>
          <span className="inline-flex items-center gap-1" title="Source code URL not yet published">
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            <span className="sr-only">coming soon</span>
          </span>
        </div>
      </div>

      {/* Content layout: title/copy + schematic visual */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 xl:gap-8 items-start">
        <div className="xl:col-span-5 flex flex-col">
          <h3 className="text-xl font-semibold tracking-tight leading-snug text-[var(--ink-primary)] sm:text-[1.35rem]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] max-w-[60ch]">
            {project.description}
          </p>

          {/* Tech tags — restrained monochrome bordered */}
          <ul
            className="mt-5 flex flex-wrap gap-1.5"
            aria-label="Technologies used"
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-[3px] border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
              >
                {tag}
              </li>
            ))}
          </ul>

          {/* Action / Details Toggle */}
          <div className="mt-5 flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-controls={`contributions-${project.id}`}
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              Demo &amp; source coming soon
            </span>
          </div>
        </div>

        {/* Schematic preview */}
        <div className="xl:col-span-7">
          <VisualComponent />
        </div>
      </div>

      {/* Expandable Key Contributions Breakdown */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={`contributions-${project.id}`}
            role="region"
            aria-label={`Key contributions for ${project.title}`}
            initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <p className="mono-label mb-3 text-[var(--ink-muted)]">
                Key Contributions
              </p>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.contributions.map((contribution, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                  >
                    <span
                      className="mt-0.5 font-mono text-[11px] text-[var(--accent)] tabular-nums shrink-0"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{contribution.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}
