import type { Project } from "../data/portfolio";
import { ArrowUpRight } from "lucide-react";

export function Hero({ project }: { project: Project }) {
  return <section className="shell case-intro">
    <a className="text-link" href="./#projects">← All work</a>
    <div className="case-title">
      <div><p className="work-meta"><span className="status-dot"/>{project.status}</p><h1>{project.title}</h1><p className="intro-role">{project.subtitle}</p></div>
      <dl className="case-details"><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>Timeline</dt><dd>{project.duration}</dd></div></dl>
    </div>
    <p className="lead-text">{project.description.replace(/\*\*/g, "")}</p>
    <div className="action-row">{project.links?.map(link => <a key={link.url} className="action secondary" href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={17}/></a>)}</div>
    {project.coverImage && <figure><img className="case-image" src={project.coverImage} alt={project.coverImageAlt || project.title} width={project.coverImageSize?.width} height={project.coverImageSize?.height} />{project.coverImageCaption && <figcaption className="case-image-caption">{project.coverImageCaption}</figcaption>}</figure>}
  </section>;
}
