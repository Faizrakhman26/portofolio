import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo, education } from "../data/portfolioData";
import { HiOutlineAcademicCap, HiOutlineLocationMarker } from "react-icons/hi";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="section-number">01.</span>
          <h2 className="section-title">About Me</h2>
          <div className="hidden sm:block flex-1 h-px bg-slate-500/20 max-w-xs" />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10 md:gap-16">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="md:col-span-3 space-y-5"
          >
            <p className="text-slate-300 leading-relaxed text-base md:text-lg">
              {personalInfo.about}
            </p>

            <p className="text-slate-400 leading-relaxed">
              My journey spans from{" "}
              <span className="text-accent">teaching databases</span> as a
              university assistant, to crunching numbers at{" "}
              <span className="text-accent">
                Indonesia&apos;s statistics bureau (BPS)
              </span>
              , and completing a{" "}
              <span className="text-accent">
                Data Analyst program through MSIB
              </span>
              . I&apos;m comfortable working across the stack from designing
              user interfaces in Figma to building backend APIs.
            </p>

            <div className="flex items-center gap-2 text-sm text-slate-400">
              <HiOutlineLocationMarker className="text-accent" />
              {personalInfo.location}
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-2"
          >
            <div className="glass p-6 md:p-8 card-hover">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <HiOutlineAcademicCap className="text-accent text-xl" />
                </div>
                <h3 className="text-slate-100 font-semibold text-lg">
                  Education
                </h3>
              </div>

              <div className="space-y-3">
                <h4 className="text-slate-200 font-medium">
                  {education.university}
                </h4>
                <p className="text-sm text-slate-400">{education.degree}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-accent/80 bg-accent/10 px-3 py-1 rounded-full">
                    GPA {education.gpa}
                  </span>
                  <span className="text-xs text-slate-500">
                    {education.period}
                  </span>
                </div>

                <div className="border-t border-overlay/5 pt-4 mt-4">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">
                    Highlights
                  </p>
                  <ul className="space-y-2">
                    {education.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="text-sm text-slate-400 flex items-start gap-2"
                      >
                        <span className="text-accent mt-1.5 text-[6px]">
                          ▸
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
