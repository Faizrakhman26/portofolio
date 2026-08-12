import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects } from "../data/portfolioData";
import { HiOutlineExternalLink, HiOutlineCode } from "react-icons/hi";

const categories = ["All", "Web Dev", "Data", "UI/UX"];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="section-number">03.</span>
          <h2 className="section-title">Projects</h2>
          <div className="hidden sm:block flex-1 h-px bg-slate-500/20 max-w-xs" />
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-accent/15 text-accent border border-accent/30"
                  : "bg-navy-800/60 text-slate-400 border border-overlay/5 hover:text-slate-200 hover:border-overlay/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid — uniform 2-column */}
        <motion.div layout className="grid sm:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <div className="glass p-6 h-full flex flex-col card-hover group relative overflow-hidden">
                  {/* Header row: icon + category + link */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                        <HiOutlineCode className="text-accent text-lg" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-accent/60 bg-accent/5 px-2.5 py-1 rounded-md">
                        {project.category}
                      </span>
                    </div>
                    <HiOutlineExternalLink className="text-slate-500 group-hover:text-accent transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-semibold text-slate-100 group-hover:text-accent transition-colors mb-1.5 leading-snug">
                    {project.title}
                  </h3>

                  {/* Meta: date + role */}
                  <div className="flex items-center gap-2 mb-3 text-xs text-slate-500">
                    <span className="font-mono">{project.date}</span>
                    <span className="text-slate-500/40">|</span>
                    <span>{project.role}</span>
                  </div>

                  {/* Description — clamped to 3 lines for uniformity */}
                  <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-1 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Course */}
                  <p className="text-[11px] text-slate-500 mb-3 italic">
                    {project.course}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-overlay/5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono text-accent/70 bg-accent/5 px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
