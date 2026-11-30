import type { Feature } from "../data/portfolio";
import { Section, SectionTitle } from "./Section";

export function Features({ features }: { features: Feature[] }) {
  return <Section id="features">
    <SectionTitle subtitle="What the system enables.">Key features</SectionTitle>
    <div className="feature-list">{features.map(feature => <article key={feature.name} className="feature-item">
      <h3>{feature.name}</h3><p>{feature.description}</p><div className="work-stack">{feature.tags.map(tag => <span key={tag}>{tag.replaceAll("-", " ")}</span>)}</div>
    </article>)}</div>
  </Section>;
}
