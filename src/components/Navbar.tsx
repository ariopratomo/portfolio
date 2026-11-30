import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import type { Page } from "../navigation";
import type { Theme } from "../theme";

const homeLinks = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Operations", href: "#operations" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
const projectLinks = [
  { label: "Stack", href: "#tech-stack" }, { label: "Features", href: "#features" },
  { label: "Challenges", href: "#challenges" }, { label: "Architecture", href: "#architecture" },
];
const projectLinksWithoutStack = projectLinks.filter(link => link.href !== "#tech-stack");
const resumeLinks = [{ label: "Editor", href: "#resume-form" }, { label: "Preview", href: "#resume-preview" }];
const noLinks: typeof homeLinks = [];

export function Navbar({ page, theme, onToggleTheme }: { page: Page; theme: Theme; onToggleTheme: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const links = page.type === "project" ? (Object.keys(page.project.techStack).length ? projectLinks : projectLinksWithoutStack) : page.type === "resume-builder" ? resumeLinks : page.type === "cv" ? noLinks : homeLinks;

  useEffect(() => {
    if (!links.length) return;
    let frame: number | undefined;
    const update = () => {
      const header = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 76;
      const offset = header + 56;
      let current = "";
      for (const link of links) {
        const section = document.getElementById(link.href.slice(1));
        if (section && section.getBoundingClientRect().top <= offset) current = link.href;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = links.at(-1)?.href ?? current;
      }
      setActiveSection(current);
    };
    const schedule = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    const main = document.getElementById("main-content");
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(schedule);
    if (main) observer?.observe(main);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      observer?.disconnect();
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [links]);

  return <header className="site-header">
    <nav className="shell nav-inner" aria-label="Main navigation">
      <a className="brand" href="./" aria-label="Ario Pratomo homepage">
        <img className="brand-mark" src="/favicon.svg" width="40" height="40" alt="" />
        <span className="brand-name">Ario<br/>Pratomo.</span>
      </a>
      <div id="nav-links" className={`nav-links ${mobileOpen ? "open" : ""}`} onKeyDown={e => { if (e.key === "Escape") setMobileOpen(false); }}>
        {links.map(link => <a key={link.href} href={link.href} aria-current={activeSection === link.href ? "location" : undefined} onClick={() => { setActiveSection(link.href); setMobileOpen(false); }}>{link.label}</a>)}
        <a className="nav-tool" href="?view=cv" aria-current={page.type === "cv" ? "page" : undefined}>Résumé</a>
        <a href="?view=resume" aria-current={page.type === "resume-builder" ? "page" : undefined}>Builder</a>
      </div>
      <div className="nav-controls">
        <button className="theme-toggle" type="button" aria-label="Dark mode" aria-pressed={theme === "dark"} title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} onClick={onToggleTheme}>
          {theme === "dark" ? <Sun size={21} aria-hidden="true"/> : <Moon size={21} aria-hidden="true"/>}
        </button>
        <button className="menu-toggle" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="nav-links" onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? <X size={23} /> : <Menu size={23}/>}</button>
      </div>
    </nav>
  </header>;
}
