import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "../data/portfolioData";
import { HiOutlineBriefcase, HiOutlineCalendar } from "react-icons/hi";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding bg-navy-800/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="section-number">02.</span>
          <h2 className="section-title">Experience</h2>
          <div className="hidden sm:block flex-1 h-px bg-slate-500/20 max-w-xs" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent" />

          {experiences.map((exp, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 * i }}
                className={`relative flex flex-col md:flex-row items-start mb-12 last:mb-0 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-4 border-navy-900 z-10 mt-6" />

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${
                    isLeft ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <div className="glass p-6 card-hover group">
                    {/* Badge */}
                    <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-accent/80 bg-accent/10 px-3 py-1 rounded-full mb-3">
                      {exp.type}
                    </span>

                    <h3 className="text-lg font-semibold text-slate-100 group-hover:text-accent transition-colors">
                      {exp.role}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 mb-4">
                      <span className="flex items-center gap-1.5 text-sm text-slate-400">
                        <HiOutlineBriefcase className="text-accent/60" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1.5 text-sm text-slate-500">
                        <HiOutlineCalendar className="text-accent/60" />
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {exp.points.map((point, j) => (
                        <li
                          key={j}
                          className="text-sm text-slate-400 flex items-start gap-2.5"
                        >
                          <span className="text-accent mt-1 shrink-0">▸</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
