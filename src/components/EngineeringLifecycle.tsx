import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";

const stages = [
  { label: "Design", detail: "Define the problem, system boundaries and acceptance criteria." },
  { label: "Build", detail: "Implement software with maintainable architecture, reviews and tests." },
  { label: "Secure", detail: "Review security boundaries, validate inputs and address vulnerabilities." },
  { label: "Deploy", detail: "Ship validated changes through repeatable delivery workflows." },
  { label: "Operate", detail: "Monitor production, resolve incidents and feed lessons back into design." },
] as const;

const STEP_DURATION = 2000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function EngineeringLifecycle() {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [inView, setInView] = useState(false);
  const section = useRef<HTMLElement>(null);
  const diagram = useRef<HTMLDivElement>(null);
  const running = playing && !reducedMotion && pageVisible && inView;

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION);
    const onMotionChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    const onVisibilityChange = () => setPageVisible(!document.hidden);
    media.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 });
    if (section.current) observer.observe(section.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => setSelected(current => (current + 1) % stages.length), STEP_DURATION);
    return () => window.clearInterval(interval);
  }, [running]);

  useLayoutEffect(() => {
    const element = diagram.current;
    if (!element) return;
    const dots = Array.from(element.querySelectorAll<HTMLElement>(".lifecycle-dot"));
    const measure = () => {
      const bounds = element.getBoundingClientRect();
      dots.forEach((dot, index) => {
        const point = dot.getBoundingClientRect();
        element.style.setProperty(`--stage-x-${index}`, `${point.left - bounds.left + point.width / 2}px`);
        element.style.setProperty(`--stage-y-${index}`, `${point.top - bounds.top + point.height / 2}px`);
      });
      element.dataset.measured = "true";
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    element.querySelectorAll(".lifecycle-step").forEach(step => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  function selectStage(index: number) {
    setPlaying(false);
    setSelected(index);
  }

  return (
    <section ref={section} className="lifecycle" aria-label="Engineering lifecycle" data-running={running}>
      <div className="lifecycle-heading">
        <h2>Engineering lifecycle</h2>
        <div className="lifecycle-heading-actions">
          <span>Explore each stage</span>
          <button
            className="lifecycle-playback"
            type="button"
            onClick={() => setPlaying(current => !current)}
            disabled={reducedMotion}
            aria-label={reducedMotion ? "Animation disabled by reduced motion" : playing ? "Pause lifecycle animation" : "Play lifecycle animation"}
          >
            {playing && !reducedMotion ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
            {reducedMotion ? "Motion off" : playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
      <div className="lifecycle-diagram" ref={diagram}>
        <ol className="lifecycle-steps">
          {stages.map((stage, index) => (
            <li key={stage.label} className="lifecycle-step">
              <button
                type="button"
                className={stage.label === "Secure" ? "lifecycle-security" : undefined}
                aria-pressed={selected === index}
                onClick={() => selectStage(index)}
              >
                {stage.label}
                <svg className="lifecycle-outline" aria-hidden="true">
                  <rect x="1.5" y="1.5" />
                </svg>
              </button>
              {index < stages.length - 1 && <ArrowRight className="lifecycle-arrow" size={15} aria-hidden="true" />}
              <span className="lifecycle-track" aria-hidden="true">
                <span className="lifecycle-dot" />
                <span className="lifecycle-number">{String(index + 1).padStart(2, "0")}</span>
              </span>
            </li>
          ))}
        </ol>
        <span
          className="lifecycle-runner"
          data-stage={selected}
          aria-hidden="true"
          style={{ transform: `translate(var(--stage-x-${selected}, 0px), var(--stage-y-${selected}, 0px)) translate(-50%, -50%)` }}
        >
          <span className="lifecycle-runner-dot" />
        </span>
      </div>
      <p className="lifecycle-detail" aria-live={playing && !reducedMotion ? "off" : "polite"} aria-atomic="true">
        <strong>{stages[selected].label}:</strong> {stages[selected].detail}
      </p>
    </section>
  );
}
