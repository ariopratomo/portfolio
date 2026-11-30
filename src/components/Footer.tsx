import { profile } from "../data/portfolio";

export function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-inner"><p>© {new Date().getFullYear()} {profile.name} · Jakarta, Indonesia</p>
      <div><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={`mailto:${profile.email}`}>Email</a></div>
    </div>
  </footer>;
}
