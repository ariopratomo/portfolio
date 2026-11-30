import { useState } from "react";
import type { TechItem } from "../data/portfolio";
import { Section, SectionTitle } from "./Section";

export function TechStack({ techStack }: { techStack: Record<string, TechItem[]> }) {
  const categories = Object.keys(techStack);
  const [active, setActive] = useState(categories[0]);
  return <Section id="tech-stack">
    <SectionTitle subtitle="Technologies grouped by their role in the system.">Tech stack</SectionTitle>
    <div className="stack-tabs" aria-label="Technology categories">{categories.map(category => <button key={category} type="button" aria-pressed={category === active} onClick={() => setActive(category)}>{category}</button>)}</div>
    <dl className="stack-grid">{(techStack[active] || []).map(tech => <div key={tech.name}><dt>{tech.name}{tech.version && <span> v{tech.version}</span>}</dt><dd>{tech.variant ? `${tech.category} — ${tech.variant}` : tech.category}</dd></div>)}</dl>
  </Section>;
}
