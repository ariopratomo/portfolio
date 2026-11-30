import type { Challenge } from "../data/portfolio";
import { Section, SectionTitle } from "./Section";
import { ChevronDown } from "lucide-react";

export function Challenges({ challenges }: { challenges: Challenge[] }) {
  return <Section id="challenges">
    <SectionTitle subtitle="The constraints and implementation decisions behind this project.">Technical challenges</SectionTitle>
    <div className="challenge-list">
      {challenges.map(challenge => <details key={challenge.title} className="challenge">
        <summary>{challenge.title}<ChevronDown size={19} aria-hidden="true"/></summary>
        <div className="challenge-content"><div><h3>Problem</h3><p>{challenge.problem}</p></div><div><h3>Solution</h3><p>{challenge.solution}</p></div></div>
      </details>)}
    </div>
  </Section>;
}
