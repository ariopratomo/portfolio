import { useState } from "react";
import { ArrowRight } from "lucide-react";

const stages = [
  { label: "Design", detail: "Define the problem, system boundaries and acceptance criteria." },
  { label: "Build", detail: "Implement software with maintainable architecture, reviews and tests." },
  { label: "Secure", detail: "Review security boundaries, validate inputs and address vulnerabilities." },
  { label: "Deploy", detail: "Ship validated changes through repeatable delivery workflows." },
  { label: "Operate", detail: "Monitor production, resolve incidents and feed lessons back into design." },
] as const;

export function EngineeringLifecycle() {
  const [selected, setSelected] = useState(0);

  return (
    <section className="lifecycle" aria-label="Engineering lifecycle">
      <div className="lifecycle-heading">
        <h2>Engineering lifecycle</h2>
        <span>Explore each stage</span>
      </div>
      <ol className="lifecycle-steps">
        {stages.map((stage, index) => (
          <li key={stage.label} className="lifecycle-step">
            <button
              type="button"
              className={stage.label === "Secure" ? "lifecycle-security" : undefined}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {stage.label}
            </button>
            {index < stages.length - 1 && <ArrowRight className="lifecycle-arrow" size={15} aria-hidden="true" />}
            <span className="lifecycle-track" aria-hidden="true">
              <span className="lifecycle-dot" />
              <span className="lifecycle-number">{String(index + 1).padStart(2, "0")}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="lifecycle-detail" aria-live="polite" aria-atomic="true">
        <strong>{stages[selected].label}:</strong> {stages[selected].detail}
      </p>
    </section>
  );
}
