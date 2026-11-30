import { certificationPeriod, profile, projects } from "../data/portfolio";
import { Printer, ArrowUpRight } from "lucide-react";

export function PublicResume() {
  return <div className="shell resume-page">
    <div className="cv-toolbar"><a className="text-link" href="./">Back to portfolio</a><button className="action secondary" onClick={() => window.print()}><Printer size={17}/> Print / Save PDF</button></div>
    <article className="public-cv">
      <header><h1>{profile.name}</h1><p className="cv-title">{profile.title}</p><p>{profile.location} · <a href={`mailto:${profile.email}`}>{profile.email}</a></p><p><a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a></p></header>
      <section><h2>Summary</h2><p>{profile.about}</p></section>
      <section><h2>Experience</h2>{profile.experience.map(exp => <div key={exp.company}><h3>{exp.role} — {exp.company}</h3><p>{exp.period}</p><ul>{exp.highlights.map(h => <li key={h}>{h}</li>)}</ul></div>)}</section>
      <section><h2>Selected projects</h2>{projects.map(p => <div className="cv-project" key={p.id}><h3>{p.title}</h3><p>{p.subtitle} · {p.status}</p><p>{p.description}</p>{p.links?.map(link => <a key={link.url} href={link.url}>{link.label} <ArrowUpRight size={12}/></a>)}</div>)}</section>
      <section><h2>Skills</h2>{Object.entries(profile.skills).map(([category, skills]) => <p key={category}><strong>{category}:</strong> {skills.join(", ")}</p>)}</section>
      <section><h2>Education</h2>{profile.education.map(edu => <p key={edu.institution}><strong>{edu.degree}</strong> — {edu.institution} ({edu.period}){edu.description && ` · ${edu.description}`}</p>)}</section>
      <section><h2>Certifications</h2><ul>{profile.certifications.map(c => <li key={c.name}>{c.name} — {c.issuer} ({certificationPeriod(c)})</li>)}</ul></section>
    </article>
  </div>;
}
