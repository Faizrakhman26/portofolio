import { useState, useEffect } from "react";
import { navLinks } from "../data/portfolioData";
import { useTheme } from "../hooks/useTheme";
import { HiMenuAlt3, HiX, HiOutlineSun, HiOutlineMoon } from "react-icons/hi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section via Intersection Observer
  useEffect(() => {
    const observers = [];
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-900/80 backdrop-blur-xl shadow-lg shadow-overlay/5 border-b border-overlay/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <button
          onClick={() => scrollTo("home")}
          className="text-accent font-mono text-lg font-bold tracking-tight hover:text-accent/80 transition-colors"
        >
          {"<Faiz />"}
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ id, label }, i) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
                  activeSection === id
                    ? "text-accent"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <span className="text-accent/70 font-mono text-xs mr-1">
                  0{i + 1}.
                </span>
                {label}
                {activeSection === id && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-accent rounded-full" />
                )}
              </button>
            </li>
          ))}

          {/* Theme Toggle */}
          <li className="ml-2">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full bg-navy-800 border border-overlay/10 flex items-center justify-center text-slate-300 hover:text-accent hover:border-accent/30 transition-all duration-300"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <HiOutlineSun className="text-lg" />
              ) : (
                <HiOutlineMoon className="text-lg" />
              )}
            </button>
          </li>

          <li className="ml-2">
            <a
              href="/CV_Mohammad_Faiz_Rakhman_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-5 py-2 text-sm font-medium text-accent border border-accent rounded-lg hover:bg-accent/10 transition-colors"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile Right Side */}
        <div className="md:hidden flex items-center gap-3">
          {/* Theme Toggle (Mobile) */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full bg-navy-800 border border-overlay/10 flex items-center justify-center text-slate-300 hover:text-accent transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <HiOutlineSun className="text-lg" />
            ) : (
              <HiOutlineMoon className="text-lg" />
            )}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="text-slate-300 text-2xl"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 top-16 bg-navy-900/95 backdrop-blur-xl transition-all duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center justify-center gap-6 pt-20">
          {navLinks.map(({ id, label }, i) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className="text-lg text-slate-300 hover:text-accent transition-colors"
              >
                <span className="text-accent/70 font-mono text-sm mr-2">
                  0{i + 1}.
                </span>
                {label}
              </button>
            </li>
          ))}
          <li className="mt-4">
            <a
              href="/CV_Mohammad_Faiz_Rakhman_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 text-accent border border-accent rounded-lg hover:bg-accent/10 transition-colors"
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
