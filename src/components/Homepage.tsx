import { useEffect, useRef } from "react";
import { certificationPeriod, profile, projects } from "../data/portfolio";
import { pageHref } from "../navigation";
import { EngineeringLifecycle } from "./EngineeringLifecycle";
import { ArrowUpRight, ArrowRight, MapPin, Code2, Briefcase, Mail, FileText } from "lucide-react";

export function Homepage() {
  const workList = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = workList.current;
    if (!list || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("work-revealed");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    list.querySelectorAll(".work-row").forEach(row => observer.observe(row));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="shell home">
      <section className="intro" aria-labelledby="intro-title">
        <div className="intro-copy">
          <p className="location"><MapPin size={15} /> {profile.location}</p>
          <h1 id="intro-title">{profile.name}<span>.</span></h1>
          <p className="intro-role">{profile.title.split(" | ")[0]}.<br /><span>{profile.title.split(" | ").slice(1).join(" · ")}</span></p>
          <p className="intro-description">{profile.tagline}</p>
          <div className="action-row">
            <a className="action primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
            <a className="action secondary" href="?view=cv"><FileText size={17} /> View résumé</a>
          </div>
          <div className="social-row">
            <a href={profile.github} target="_blank" rel="noopener noreferrer"><Code2 size={17} /> GitHub <ArrowUpRight size={13} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Briefcase size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
            <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
          </div>
          <EngineeringLifecycle />
        </div>
        <aside className="intro-aside" aria-label="Professional focus">
          <div className="availability"><span /> Production engineering · 6+ years</div>
          <div className="focus-entry"><span>Currently</span><strong>{profile.experience[0].role}</strong><p>{profile.experience[0].company} · {profile.experience[0].period}</p></div>
          <div className="focus-entry"><span>Web applications &amp; APIs</span><strong>Go · Laravel · React</strong><p>Production web applications, REST APIs &amp; integrations</p></div>
          <div className="focus-entry"><span>Production operations</span><strong>DevOps & reliability</strong><p>CI/CD, Linux, cloud, monitoring</p></div>
          <div className="focus-entry"><span>Engineering practice</span><strong>Application Security</strong><p>Secure development, vulnerability remediation &amp; API security</p></div>
          <div className="focus-entry"><span>Outside work</span><strong>Panggung Studio</strong><p>AI-assisted Android broadcasting project</p></div>
        </aside>
      </section>

      <section id="projects" className="portfolio-section">
        <div className="section-heading"><h2>Selected work</h2><p>Production platforms and independent open-source projects. Technologies shown describe the systems, not independent mastery.</p></div>
        <div ref={workList} className="work-list">
          {projects.map((project, index) => (
            <article key={project.id} className={`work-row ${index === 0 ? "work-featured" : ""} ${index > 3 ? "work-compact" : ""}`}>
              <div className="work-band">
                <span>Project {String(index + 1).padStart(2, "0")}</span>
                <span className="work-status"><span className="status-dot" aria-hidden="true"/>{project.status}</span>
              </div>
              <div className={`work-visual${project.diagram ? " work-diagram-visual" : ""}${project.id === "panggung-studio" ? " work-studio-visual" : ""}`}>
                {project.coverImage ? <img src={project.coverImage} alt={project.coverImageAlt || project.title} loading="lazy" width={project.coverImageSize?.width} height={project.coverImageSize?.height} /> :
                  <div className="project-diagram">
                    <div className="diagram-label">{project.diagram?.label ?? "Shared content platform"}</div>
                    {(project.diagram?.nodes ?? ["Content", "Application", "Public experience"]).map((name, i) => <div key={name} className="diagram-node">{i > 0 && <span aria-hidden="true" className="diagram-connector"/>}{name}</div>)}
                  </div>}
              </div>
              <div className="work-copy">
                <div className="work-meta">{project.role}</div>
                <h3>{project.title}</h3>
                <p className="work-subtitle">{project.subtitle}</p>
                <p>{project.description.replace(/\*\*/g, "")}</p>
                {Object.keys(project.techStack).length > 0 && <div className="work-stack">{(project.featuredTech ?? Object.values(project.techStack).flat().slice(0, 5).map(tech => tech.name)).map(tech => <span key={tech}>{tech}</span>)}</div>}
                <div className="work-actions">
                  <a className="text-link" href={pageHref({ type: "project", project })} aria-label={`Read ${project.title} case study`}>Read case study <ArrowRight size={15}/></a>
                  {project.links?.[0] && <a className="text-link" href={project.links[0].url} target="_blank" rel="noopener noreferrer">{project.links[0].label} <ArrowUpRight size={15}/></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="portfolio-section">
        <div className="section-heading"><h2>Experience</h2><p>From first implementation to day-to-day production ownership.</p></div>
        {profile.experience.map(exp => <article className="experience-row" key={exp.company}>
          <div><p className="work-meta">{exp.period}</p><h3>{exp.role}</h3><p className="company-name">{exp.company}</p></div>
          <div><p className="lead-text">{exp.description}</p><ul className="detail-list">{exp.highlights.map(h => <li key={h}>{h}</li>)}</ul></div>
        </article>)}
      </section>

      <section id="operations" className="portfolio-section" aria-labelledby="operations-title">
        <div className="section-heading"><h2 id="operations-title">Production operations &amp; reliability</h2><p>Engineering ownership continues after a feature is shipped.</p></div>
        <div className="operations-grid">
          {profile.productionOperations.map((area, index) => <article className="operations-card" key={area.title}>
            <span className="work-meta">Operations {String(index + 1).padStart(2, "0")}</span>
            <h3>{area.title}</h3>
            <p>{area.description}</p>
          </article>)}
        </div>
        <p className="operations-note">Capabilities reflect my engineering experience. Employer-specific deployment topology and configuration are intentionally withheld.</p>
      </section>

      <section id="about" className="portfolio-section split-section">
        <div className="section-heading"><h2>About me</h2><p>How I approach engineering.</p></div>
        <div className="about-copy">
          <p className="lead-text">{profile.about}</p>
          <div className="development-workflow">
            <h3>How I work</h3>
            {profile.developmentWorkflow.map(paragraph => <p className="lead-text" key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>
      <section id="skills" className="portfolio-section">
        <div className="section-heading"><h2>Technical toolkit</h2><p>Practical experience, development workflow and explicitly labeled project technologies.</p></div>
        <dl className="skills-list">{Object.entries(profile.skills).map(([category, skills]) => <div key={category}><dt>{category}</dt><dd>{skills.join(" · ")}</dd></div>)}</dl>
      </section>
      <div className="credentials-grid">
        <section id="education" className="portfolio-section">
          <div className="section-heading"><h2>Education</h2></div>
          {profile.education.map(edu => <article key={edu.institution} className="credential"><h3>{edu.degree}</h3><p>{edu.institution}</p><p className="work-meta">{edu.period}{edu.description && ` · ${edu.description}`}</p></article>)}
        </section>
        <section id="certifications" className="portfolio-section">
          <div className="section-heading"><h2>Certifications</h2></div>{profile.certifications.map(cert => <article className="credential" key={cert.name}><h3>{cert.name}</h3><p>{cert.issuer}</p><p className="work-meta">{certificationPeriod(cert)}</p></article>)}
        </section>
      </div>
      <section id="contact" className="contact-section">
        <div><h2>Let’s talk engineering.</h2><p>Interested in software engineering opportunities involving backend systems, product development and technical ownership.</p></div>
        <a className="action primary" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={17}/></a>
      </section>
    </div>
  );
}
