import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "../data/portfolioData";
import {
  SiJavascript,
  SiPython,
  SiPhp,
  SiCplusplus,
  SiHtml5,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiReact,
  SiTailwindcss,
  SiFigma,
  SiGit,
  SiPandas,
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";
import { HiOutlineCode, HiOutlineChartBar } from "react-icons/hi";
import {
  HiOutlineTranslate,
  HiOutlineLightningBolt,
  HiOutlineUserGroup,
  HiOutlineRefresh,
  HiOutlineShieldCheck,
} from "react-icons/hi";

// Icon mapping
const iconMap = {
  JavaScript: SiJavascript,
  Python: SiPython,
  PHP: SiPhp,
  Java: FaJava,
  "C++": SiCplusplus,
  "C#": HiOutlineCode,
  "HTML/CSS": SiHtml5,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  "MS Access": FaDatabase,
  React: SiReact,
  "Tailwind CSS": SiTailwindcss,
  Figma: SiFigma,
  Tableau: HiOutlineChartBar,
  Git: SiGit,
  Pandas: SiPandas,
};

const softIconMap = {
  "Bahasa Indonesia (Native)": HiOutlineTranslate,
  "English (Passive)": HiOutlineTranslate,
  "Fast Learner": HiOutlineLightningBolt,
  "Works Under Pressure": HiOutlineShieldCheck,
  Adaptable: HiOutlineRefresh,
  "Team Player": HiOutlineUserGroup,
};

function SkillPill({ skill, index }) {
  const Icon = iconMap[skill.name];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      className="group flex items-center gap-2.5 bg-navy-800/50 border border-overlay/5 rounded-lg px-3.5 py-2.5 hover:border-accent/25 hover:bg-navy-800/70 transition-all duration-200"
    >
      {Icon && (
        <Icon className="text-base text-slate-400 group-hover:text-accent transition-colors shrink-0" />
      )}
      <span className="text-sm text-slate-200 font-medium">{skill.name}</span>
    </motion.div>
  );
}

function SoftSkillChip({ label, index }) {
  const Icon = softIconMap[label] || HiOutlineLightningBolt;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.25, delay: index * 0.06 }}
      className="flex items-center gap-2.5 bg-navy-800/50 border border-overlay/5 rounded-lg px-3.5 py-2.5 hover:border-accent/25 transition-all duration-200"
    >
      <Icon className="text-accent/60 text-base shrink-0" />
      <span className="text-sm text-slate-300">{label}</span>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const categories = [
    {
      title: "Languages",
      data: skills.programming,
    },
    {
      title: "Databases",
      data: skills.database,
    },
    {
      title: "Frameworks & Tools",
      data: skills.tools,
    },
  ];

  return (
    <section id="skills" className="section-padding bg-navy-800/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-14"
        >
          <span className="section-number">04.</span>
          <h2 className="section-title">Skills & Tools</h2>
          <div className="hidden sm:block flex-1 h-px bg-slate-500/20 max-w-xs" />
        </motion.div>

        {/* Technical Skills */}
        <div className="grid md:grid-cols-3 gap-x-6 gap-y-10 mb-12">
          {categories.map((cat) => (
            <div key={cat.title}>
              <h3 className="text-xs font-mono text-accent/60 uppercase tracking-widest mb-3 pb-2 border-b border-overlay/5">
                {cat.title}
              </h3>
              <div className="space-y-2">
                {cat.data.map((skill, i) => (
                  <SkillPill key={skill.name} skill={skill} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="text-xs font-mono text-accent/60 uppercase tracking-widest mb-3 pb-2 border-b border-overlay/5">
            Soft Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {skills.soft.map((label, i) => (
              <SoftSkillChip key={label} label={label} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
