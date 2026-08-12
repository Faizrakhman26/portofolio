import { personalInfo } from "../data/portfolioData";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-overlay/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left — branding */}
        <div className="text-center md:text-left">
          <p className="text-sm text-slate-500">
            Designed & Built by{" "}
            <span className="text-accent/80 font-medium">
              {personalInfo.name}
            </span>
          </p>
          <p className="text-xs text-slate-600 mt-1">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        {/* Right — socials */}
        <div className="flex items-center gap-4">
          {[
            {
              icon: FaLinkedinIn,
              href: personalInfo.linkedin,
              label: "LinkedIn",
            },
            {
              icon: HiOutlineMail,
              href: `mailto:${personalInfo.email}`,
              label: "Email",
            },
            {
              icon: FaGithub,
              href: "#",
              label: "GitHub",
            },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 rounded-lg bg-navy-800 border border-overlay/5 flex items-center justify-center text-slate-400 hover:text-accent hover:border-accent/30 transition-all duration-300"
            >
              <Icon className="text-sm" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
