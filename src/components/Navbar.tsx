import { useState } from "react";
import { Menu, X, ArrowLeft } from "lucide-react";
import type { Page } from "../navigation";

const homeLinks = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
const projectLinks = [
  { label: "Stack", href: "#tech-stack" }, { label: "Features", href: "#features" },
  { label: "Challenges", href: "#challenges" }, { label: "Architecture", href: "#architecture" },
];
const resumeLinks = [{ label: "Editor", href: "#resume-form" }, { label: "Preview", href: "#resume-preview" }];

export function Navbar({ page }: { page: Page["type"] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const links = page === "project" ? projectLinks : page === "resume-builder" ? resumeLinks : page === "cv" ? [] : homeLinks;
  return <header className="site-header">
    <nav className="shell nav-inner" aria-label="Main navigation">
      <a className="brand" href="./" aria-label="Ario Pratomo homepage">{page !== "home" && <ArrowLeft size={17}/>}<span>AP<span className="brand-dot">.</span></span><span className="brand-name">Ario Pratomo</span></a>
      <button className="menu-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="nav-links" onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? <X size={23} /> : <Menu size={23}/>}</button>
      <div id="nav-links" className={`nav-links ${mobileOpen ? "open" : ""}`} onKeyDown={e => { if (e.key === "Escape") setMobileOpen(false); }}>
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>{link.label}</a>)}
        <a href="?view=cv" aria-current={page === "cv" ? "page" : undefined}>Résumé</a>
        <a className="nav-tool" href="?view=resume" aria-current={page === "resume-builder" ? "page" : undefined}>Builder</a>
      </div>
    </nav>
  </header>;
}
