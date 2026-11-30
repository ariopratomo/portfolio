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
    {project.links?.length ? <div className="action-row">{project.links.map(link => <a key={link.url} className="action secondary" href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={17}/></a>)}</div> : null}
    {project.coverImage && <figure className="case-cover"><img className="case-image" src={project.coverImage} alt={project.coverImageAlt || project.title} width={project.coverImageSize?.width} height={project.coverImageSize?.height} />{project.coverImageCaption && <figcaption className="case-image-caption">{project.coverImageCaption}</figcaption>}</figure>}
    {project.diagram && <figure className="case-cover">
      <div className="project-diagram case-diagram">
        <div className="diagram-label">{project.diagram.label}</div>
        {project.diagram.nodes.map((name, i) => <div key={name} className="diagram-node">{i > 0 && <span aria-hidden="true" className="diagram-connector"/>}{name}</div>)}
      </div>
      <figcaption className="case-image-caption">{project.diagram.caption}</figcaption>
    </figure>}
    {project.gallery?.length ? <div className="case-gallery" aria-label="Additional interface previews">
      {project.gallery.map(image => <figure key={image.src}>
        <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${image.caption} image`}><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" /></a>
        <figcaption>{image.caption}</figcaption>
      </figure>)}
    </div> : null}
  </section>;
}
