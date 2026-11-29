import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Globe } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

// Alternating wave node coordinates in a 1000x120 SVG coordinate space
const WAVE_POINTS = [
  { x: 100, y: 28 },
  { x: 300, y: 92 },
  { x: 500, y: 28 },
  { x: 700, y: 92 },
  { x: 900, y: 28 },
];

const WAVE_PATH =
  'M 100 28 C 200 28, 200 92, 300 92 C 400 92, 400 28, 500 28 C 600 28, 600 92, 700 92 C 800 92, 800 28, 900 28';

/**
 * Interactive SVG sine-wave Experience & Education timeline
 * matching the horizontal curved milestone layout in the reference video.
 */
export function Experience() {
  const [activeId, setActiveId] = useState(PORTFOLIO_DATA.timeline[0].id);
  const activeItem =
    PORTFOLIO_DATA.timeline.find((item) => item.id === activeId) ||
    PORTFOLIO_DATA.timeline[0];

  return (
    <section
      id="experience"
      className="border-t border-white/5 bg-[#0e0e0e] px-6 py-24 sm:px-10 sm:py-28 md:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Experience.
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Current work.
            <br className="hidden sm:inline" /> Back to the foundations.
          </p>
        </div>

        {/* Desktop Curved SVG Wave + 5 Columns */}
        <div className="mt-14 hidden lg:block">
          <div className="relative">
            <svg
              viewBox="0 0 1000 120"
              className="h-28 w-full overflow-visible"
              aria-hidden="true"
            >
              <motion.path
                d={WAVE_PATH}
                fill="none"
                stroke="#3f3f46"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.1, ease: 'easeInOut' }}
              />
              {WAVE_POINTS.map((pt, idx) => {
                const milestone = PORTFOLIO_DATA.timeline[idx];
                const isActive = milestone.id === activeId;
                return (
                  <g
                    key={milestone.id}
                    className="cursor-pointer"
                    onClick={() => setActiveId(milestone.id)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 14 : 10}
                      fill="transparent"
                      stroke={isActive ? 'rgba(255,255,255,0.28)' : 'transparent'}
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 6.5 : 5}
                      fill={isActive ? '#ffffff' : '#a1a1aa'}
                      className="transition-all duration-200"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-6 grid grid-cols-5 gap-6">
            {PORTFOLIO_DATA.timeline.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`group text-left rounded-xl border p-4 transition-all ${
                    isActive
                      ? 'border-white/25 bg-[#121216]'
                      : 'border-transparent hover:border-white/10 hover:bg-[#0e0e11]'
                  }`}
                >
                  <p className="font-mono text-[10px] text-zinc-400">{item.period}</p>
                  <h3 className="mt-2 text-base font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-zinc-300">
                    {item.organization}
                  </p>
                  <p className="text-[11px] text-zinc-500">{item.locationOrNote}</p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="mt-10 space-y-4 border-l border-white/15 pl-5 lg:hidden">
          {PORTFOLIO_DATA.timeline.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`relative block w-full rounded-xl border p-4 text-left transition-colors ${
                  isActive
                    ? 'border-white/25 bg-[#121216]'
                    : 'border-white/10 bg-[#0d0d10]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-6 h-2.5 w-2.5 rounded-full ${
                    isActive ? 'bg-white ring-4 ring-white/20' : 'bg-zinc-500'
                  }`}
                />
                <p className="font-mono text-[10px] text-zinc-400">{item.period}</p>
                <h3 className="mt-1 text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs font-medium text-zinc-300">
                  {item.organization} • {item.locationOrNote}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {item.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Expanded Highlights + Certifications Bar */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-xl border border-white/10 bg-[#101013] p-5 sm:p-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Selected Role Details — {activeItem.period}
                  </span>
                  <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-zinc-300">
                    {activeItem.locationOrNote}
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-zinc-300">
                  {activeItem.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#101013] p-5 sm:p-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Award className="h-4 w-4 text-zinc-300" />
                <span>Certifications</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {PORTFOLIO_DATA.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-md border border-white/15 bg-[#18181d] px-2.5 py-1 text-xs font-medium text-zinc-200"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Globe className="h-4 w-4 text-zinc-300" />
                <span>Languages</span>
              </div>
              <p className="mt-1.5 text-xs text-zinc-400">
                {PORTFOLIO_DATA.languages.join(' • ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
