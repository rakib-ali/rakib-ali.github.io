import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';

/** Three-column categorized Tech Stack section with staggered badge reveals. */
export function TechStack() {
  return (
    <section
      id="skills"
      className="border-t border-white/5 bg-[#0e0e0e] px-6 py-24 sm:px-10 sm:py-28 md:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Tech Stack
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            The tools behind my work.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
          {PORTFOLIO_DATA.skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`flex flex-col ${
                idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
              }`}
            >
              <h3 className="text-xl font-bold tracking-tight text-white">
                {category.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400 min-h-[2.25rem]">
                {category.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {category.items.map((skill, skillIdx) => (
                  <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.25, delay: idx * 0.08 + skillIdx * 0.03 }}
                    whileHover={{ y: -2, scale: 1.03 }}
                    className={`cursor-default rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      skill.highlighted
                        ? 'bg-white text-black shadow-sm'
                        : 'border border-white/15 bg-[#121215] text-zinc-200 hover:border-white/40 hover:bg-[#1c1c21]'
                    }`}
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
