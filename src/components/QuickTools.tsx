import { useEffect, useRef, useState } from "react";
import { Check, Clipboard, Command, Link2, Search, Share, X } from "lucide-react";
import type { Page } from "../navigation";
import { profile } from "../data/portfolio";

const homeSections = ["About", "Experience", "Operations", "Projects", "Skills", "Education", "Certifications", "Contact"];
const projectSections = ["Features", "Challenges", "Architecture"];
const builderSections = ["Resume Form", "Resume Preview"];
const sectionId = (label: string) => label.toLowerCase().replaceAll(" ", "-");

export function QuickTools({ page, onGoHome }: { page: Page; onGoHome: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOnline(navigator.onLine);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOnline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOnline);
    };
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  function openPalette() {
    setQuery("");
    setShareOpen(false);
    dialog.current?.showModal();
    search.current?.focus();
  }

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && (event.key.toLowerCase() === "k" || (event.shiftKey && event.key.toLowerCase() === "p"))) {
        event.preventDefault();
        setQuery("");
        setShareOpen(false);
        if (!dialog.current?.open) dialog.current?.showModal();
        search.current?.focus();
      }
      if (event.key === "Escape") setShareOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  async function copy(kind: "link" | "snippet") {
    const url = window.location.href;
    const description = page.type === "project" ? `${page.project.title} — ${page.project.subtitle}` : `${profile.name} — ${profile.tagline}`;
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(kind === "link" ? url : `${description}\n${url}`);
      setNotice(kind === "link" ? "Link copied" : "Snippet copied");
    } catch {
      setNotice("Could not copy. Use the address bar to share this page.");
    }
    setShareOpen(false);
  }

  const sections = page.type === "home" ? homeSections : page.type === "project" ? (Object.keys(page.project.techStack).length ? ["Tech Stack", ...projectSections] : projectSections) : page.type === "resume-builder" ? builderSections : [];
  const actions = [
    { label: "Copy current link", run: () => void copy("link") },
    { label: "Copy share snippet", run: () => void copy("snippet") },
    { label: "Scroll to top", run: () => window.scrollTo({ top: 0, behavior: "instant" }) },
    ...(page.type !== "home" ? [{ label: "Back to homepage", run: onGoHome }] : []),
    ...sections.map(label => ({ label: `Go to ${label}`, run: () => {
      const target = document.getElementById(sectionId(label));
      if (target) { window.location.hash = target.id; target.scrollIntoView(); }
    }})),
  ].filter(action => action.label.toLowerCase().includes(query.trim().toLowerCase()));

  return <div className="quick-tools">
    <div className="quick-tools-float">
      {!online && <p className="quick-notice" role="status">Offline connection</p>}
      {notice && <p className="quick-notice" role="status"><Check size={15}/>{notice}</p>}
      {shareOpen && <div className="quick-share" id="share-options">
        <button onClick={() => void copy("link")}><Link2 size={16}/> Copy link</button>
        <button onClick={() => void copy("snippet")}><Clipboard size={16}/> Copy snippet</button>
      </div>}
      <div className="quick-buttons">
        <button aria-label="Share" title="Share" aria-expanded={shareOpen} aria-controls={shareOpen ? "share-options" : undefined} onClick={() => setShareOpen(open => !open)}><Share size={17}/></button>
        <button aria-label="Command palette" title="Command palette (Ctrl / Cmd + K)" onClick={openPalette}><Command size={17}/><span>Commands</span></button>
      </div>
    </div>
    <dialog ref={dialog} className="command-dialog" aria-labelledby="command-title">
      <header><h2 id="command-title">Quick commands</h2><button aria-label="Close commands" onClick={() => dialog.current?.close()}><X size={20}/></button></header>
      <label><Search size={18}/><input ref={search} aria-label="Search commands" placeholder="Search commands or sections" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => {
        if (e.key === "Enter" && actions[0]) { dialog.current?.close(); actions[0].run(); }
      }}/></label>
      <div className="command-results">{actions.length ? actions.map(action => <button key={action.label} onClick={() => { dialog.current?.close(); action.run(); }}>{action.label}</button>) : <p>No matching commands.</p>}</div>
    </dialog>
  </div>;
}
