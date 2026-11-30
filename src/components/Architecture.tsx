import type { ProjectMetrics, ProjectArchitecture } from "../data/portfolio";
import { Section, SectionTitle } from "./Section";
import { Shield, Lightbulb } from "lucide-react";

export function Architecture({ metrics, architecture, security, lessons }: {
  metrics: ProjectMetrics;
  architecture: ProjectArchitecture;
  security: string[];
  lessons?: string[];
}) {
  const metricItems = Object.entries(metrics);
  return <Section id="architecture">
    <SectionTitle subtitle={security.length ? "Design decisions, security considerations and lessons from implementation." : "Design decisions and lessons from implementation."}>{security.length ? "Architecture & Security" : "Architecture & Lessons"}</SectionTitle>
    {metricItems.length > 0 && <dl className="architecture-metrics">
      {metricItems.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>}
    <div className={`architecture-grid${security.length ? "" : " architecture-single"}`}>
      <section className="architecture-panel">
        <h3>Architecture Decisions</h3>
        <dl>{Object.entries(architecture).map(([key, value]) => <div key={key}>
          <dt>{key.replace(/([A-Z])/g, " $1").trim()}</dt><dd>{value}</dd>
        </div>)}</dl>
      </section>
      {security.length > 0 && <section className="architecture-panel">
        <h3><Shield size={18} aria-hidden="true"/> Security Measures</h3>
        <ul>{security.map(item => <li key={item}>{item}</li>)}</ul>
      </section>}
    </div>
    {lessons?.length ? <section className="architecture-panel architecture-lessons">
      <h3><Lightbulb size={18} aria-hidden="true"/> Lessons Learned</h3>
      <ul>{lessons.map(lesson => <li key={lesson}>{lesson}</li>)}</ul>
    </section> : null}
  </Section>;
}
