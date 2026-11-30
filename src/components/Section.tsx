import type { ReactNode } from "react";

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={`case-section ${className}`}><div className="shell">{children}</div></section>;
}

export function SectionTitle({ children, subtitle }: { children: ReactNode; subtitle?: string }) {
  return <div className="section-heading"><h2>{children}</h2>{subtitle && <p>{subtitle}</p>}</div>;
}
