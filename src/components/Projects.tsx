import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolio';

/**
 * Interactive 3D dark folder cards with fanning document sheets on hover
 * and a detailed Case Study Modal on click.
 */
export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const githubLink =
    PORTFOLIO_DATA.contact.socials.find((s) => s.label === 'GitHub')?.href || '#contact';

  return (
    <section
      id="projects"
      className="border-t border-white/5 bg-[#0e0e0e] px-6 py-24 sm:px-10 sm:py-28 md:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.02] text-white">
              Featured
              <br />
              Projects
            </h2>
            <p className="mt-4 max-w-md text-xs sm:text-sm leading-relaxed text-zinc-400">
              Enterprise backend platforms and workflow automation. Open a folder to
              explore each system case study.
            </p>
          </div>

          <a
            href={githubLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white transition-colors self-start sm:self-end"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group cursor-pointer"
              onClick={() => setSelected(project)}
            >
              {/* Folder container matching reference video */}
              <div className="relative pt-3.5">
                {/* Seamless top-left folder tab */}
                <div className="relative z-0 -mb-px ml-0.5 h-3.5 w-24 rounded-t-xl border-x border-t border-white/15 bg-[#151518]" />

                {/* Back pocket */}
                <div className="relative h-44 rounded-b-2xl rounded-tr-2xl border border-white/15 bg-[#151518]/90 p-3 shadow-2xl transition-colors duration-300 group-hover:border-white/30">
                  {/* 3 layered paper sheets tucked low at rest; fan upward on hover */}
                  <div className="pointer-events-none absolute inset-x-3.5 top-8 bottom-3">
                    {/* Left fanned card */}
                    <div className="absolute left-1 right-6 top-2 h-28 rounded-lg border border-black/10 bg-zinc-300/90 p-2.5 text-[9px] font-mono text-zinc-800 shadow-md transition-all duration-300 ease-out group-hover:-translate-x-1.5 group-hover:-translate-y-10 group-hover:-rotate-6">
                      <span className="block font-bold uppercase tracking-wider text-zinc-600 truncate">
                        {project.stack.slice(0, 2).join(' • ')}
                      </span>
                      <span className="mt-1 block truncate text-zinc-700">
                        {project.previewLines[0]}
                      </span>
                    </div>

                    {/* Right fanned card */}
                    <div className="absolute left-6 right-1 top-2.5 h-28 rounded-lg border border-black/10 bg-zinc-200/95 p-2.5 text-[9px] font-mono text-zinc-800 shadow-md transition-all duration-300 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-10 group-hover:rotate-6">
                      <span className="block text-right font-bold uppercase tracking-wider text-zinc-500">
                        {project.period}
                      </span>
                      <span className="mt-1 block truncate text-zinc-700">
                        {project.previewLines[2] || project.previewLines[1]}
                      </span>
                    </div>

                    {/* Center main sheet */}
                    <div className="absolute inset-x-2 top-3 h-28 rounded-lg border border-black/10 bg-white p-2.5 text-[9px] font-mono text-zinc-900 shadow-lg transition-all duration-300 ease-out group-hover:-translate-y-12 group-hover:scale-[1.02]">
                      <div className="flex items-center justify-between text-[8px] text-zinc-500">
                        <span className="truncate">{project.clientOrDomain}</span>
                        <span>CASE</span>
                      </div>
                      <p className="mt-1.5 font-semibold text-black truncate">
                        {project.impactMetric}
                      </p>
                      <p className="mt-0.5 truncate text-zinc-600">{project.previewLines[1]}</p>
                    </div>
                  </div>

                  {/* Translucent frosted-glass front flap (clean title + white arrow button) */}
                  <div className="relative z-10 mt-8 flex h-[8.1rem] flex-col justify-end rounded-xl border border-white/15 bg-[#121215]/60 p-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_-8px_24px_rgba(0,0,0,0.4)] transition-all duration-300 group-hover:bg-[#121215]/50 group-hover:border-white/25">
                    <div className="flex items-end justify-between gap-3">
                      <h3 className="text-base sm:text-[17px] font-bold leading-snug text-white">
                        {project.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-md transition-transform duration-200 group-hover:scale-110"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Meta below folder */}
              <div className="mt-3 flex items-center justify-between px-0.5 text-xs">
                <span className="text-zinc-400 truncate pr-2">{project.subtitle}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(project);
                  }}
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-zinc-200 hover:text-white transition-colors"
                >
                  <span>View project</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#101013] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 hover:bg-white hover:text-black transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                {selected.clientOrDomain} • {selected.period}
              </p>
              <h3
                id="modal-project-title"
                className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
              >
                {selected.title}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
                  {selected.impactMetric}
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-300">
                  {selected.role}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                {selected.summary}
              </p>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {selected.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Stack &amp; Architecture
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/15 bg-[#18181d] px-2.5 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
