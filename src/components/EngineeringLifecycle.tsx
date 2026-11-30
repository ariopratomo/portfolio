import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";

const stages = [
  { label: "Design", detail: "Define the problem, system boundaries and acceptance criteria." },
  { label: "Build", detail: "Implement software with maintainable architecture, reviews and tests." },
  { label: "Secure", detail: "Review security boundaries, validate inputs and address vulnerabilities." },
  { label: "Deploy", detail: "Ship validated changes through repeatable delivery workflows." },
  { label: "Operate", detail: "Monitor production, resolve incidents and feed lessons back into design." },
] as const;

const PULSE_DURATION = 480;
const DWELL_DURATION = PULSE_DURATION * 3;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

type Point = { x: number; y: number };
type Rail = {
  points: Point[];
  stops: number[];
  length: number;
  runner: SVGGElement;
  dot: SVGCircleElement;
  bulge: SVGPathElement;
};
type Clock = { stage: number; elapsed: number };

function roundedRoute(points: Point[]) {
  const start = points[0];
  let d = `M ${start.x} ${start.y}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [before, at, after] = [points[i - 1], points[i], points[i + 1]];
    const incoming = Math.hypot(at.x - before.x, at.y - before.y);
    const outgoing = Math.hypot(after.x - at.x, after.y - at.y);
    const radius = Math.min(9, incoming / 2, outgoing / 2);
    if (!radius) continue;
    const entry = { x: at.x + (before.x - at.x) * radius / incoming, y: at.y + (before.y - at.y) * radius / incoming };
    const exit = { x: at.x + (after.x - at.x) * radius / outgoing, y: at.y + (after.y - at.y) * radius / outgoing };
    d += ` L ${entry.x} ${entry.y} Q ${at.x} ${at.y} ${exit.x} ${exit.y}`;
  }
  const end = points[points.length - 1];
  return d + ` L ${end.x} ${end.y}`;
}

function measureRail(element: HTMLDivElement): Rail {
  const bounds = element.getBoundingClientRect();
  const anchors = Array.from(element.querySelectorAll<HTMLElement>(".lifecycle-dot"), dot => {
    const rect = dot.getBoundingClientRect();
    return { x: rect.left - bounds.left + rect.width / 2, y: rect.top - bounds.top + rect.height / 2 };
  });
  const paths = Array.from(element.querySelectorAll<SVGPathElement>(".lifecycle-rail-piece"));
  const stops = [0];
  const lengths = paths.map((path, i) => {
    const a = anchors[i], b = anchors[i + 1];
    // On narrow screens the second row runs right-to-left so the pipe turns once.
    const route = Math.abs(a.y - b.y) < 2 ? [a, b] : [
      a, { x: bounds.width - 9, y: a.y },
      { x: bounds.width - 9, y: b.y }, b,
    ];
    path.setAttribute("d", roundedRoute(route));
    const length = path.getTotalLength();
    stops.push(stops[i] + length);
    return length;
  });
  const length = stops[stops.length - 1];
  // Cache arc-length samples only when the layout changes, not on every frame.
  const count = Math.max(1, Math.ceil(length / 1.5));
  const points = Array.from({ length: count + 1 }, (_, i) => {
    const distance = length * i / count;
    const end = stops.findIndex((stop, j) => j > 0 && stop >= distance);
    const index = end === -1 ? paths.length - 1 : end - 1;
    const point = paths[index].getPointAtLength(Math.min(lengths[index], Math.max(0, distance - stops[index])));
    return { x: point.x, y: point.y };
  });
  return {
    points, stops, length,
    runner: element.querySelector<SVGGElement>(".lifecycle-runner")!,
    dot: element.querySelector<SVGCircleElement>(".lifecycle-runner-dot")!,
    bulge: element.querySelector<SVGPathElement>(".lifecycle-bulge")!,
  };
}

function pointAt(rail: Rail, distance: number): Point {
  if (rail.length <= 0) return rail.points[0];
  const index = Math.max(0, Math.min(rail.points.length - 1, distance / rail.length * (rail.points.length - 1)));
  const a = rail.points[Math.floor(index)], b = rail.points[Math.ceil(index)];
  const t = index % 1;
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function travelDuration(rail: Rail, stage: number) {
  const next = (stage + 1) % stages.length;
  const distance = Math.abs(rail.stops[next] - rail.stops[stage]);
  return Math.max(820, Math.min(1850, distance * 6));
}

function paintRail(rail: Rail, clock: Clock) {
  const { stage, elapsed } = clock;
  const phase = elapsed < DWELL_DURATION ? "dwell" : "travel";
  const next = (stage + 1) % stages.length;
  const progress = Math.min(1, Math.max(0, (elapsed - DWELL_DURATION) / travelDuration(rail, stage)));
  const eased = progress * progress * (3 - 2 * progress);
  const position = rail.stops[stage] + (rail.stops[next] - rail.stops[stage]) * eased;
  const p = pointAt(rail, position);
  const pulse = phase === "dwell" ? Math.sin(Math.PI * elapsed / PULSE_DURATION) ** 2 : 0;
  rail.runner.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
  rail.runner.dataset.phase = phase;
  rail.dot.setAttribute("opacity", (1 - .65 * pulse).toFixed(3));

  // At rest the marker is a normal rail dot. The moving envelope expands
  // and contracts gently when leaving or arriving at a stage.
  if (phase === "dwell") {
    rail.bulge.removeAttribute("d");
    return;
  }
  const ramp = Math.min(1, progress * 9, (1 - progress) * 9);
  const strength = ramp * ramp * (3 - 2 * ramp);

  // A compact, tapered envelope around the moving point. The rest of the pipe
  // never changes width, and the envelope follows bends using the same rail.
  const halfLength = 17;
  const left: Point[] = [], right: Point[] = [];
  for (let i = 0; i <= 20; i++) {
    const offset = (i / 20 * 2 - 1) * halfLength;
    const d = position + offset;
    const center = pointAt(rail, d);
    const before = pointAt(rail, d - 1.5), after = pointAt(rail, d + 1.5);
    let dx = after.x - before.x, dy = after.y - before.y;
    if (Math.hypot(dx, dy) < .01) {
      const a = pointAt(rail, Math.max(0, Math.min(rail.length, d)) - 1.5);
      const b = pointAt(rail, Math.max(0, Math.min(rail.length, d)) + 1.5);
      dx = b.x - a.x; dy = b.y - a.y;
    }
    const magnitude = Math.hypot(dx, dy) || 1;
    // Extend the tangent at endpoints so the bulge still surrounds the first/last dot.
    const extension = d - Math.max(0, Math.min(rail.length, d));
    const x = center.x + dx / magnitude * extension, y = center.y + dy / magnitude * extension;
    const width = 1.25 + 4.2 * strength * Math.cos(offset / halfLength * Math.PI / 2) ** 2;
    const nx = -dy / magnitude * width, ny = dx / magnitude * width;
    left.push({ x: x + nx, y: y + ny });
    right.push({ x: x - nx, y: y - ny });
  }
  const outline = [...left, ...right.reverse()];
  rail.bulge.setAttribute("d", "M " + outline.map(({ x, y }) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L ") + " Z");
}

export function EngineeringLifecycle() {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [inView, setInView] = useState(false);
  const section = useRef<HTMLElement>(null);
  const diagram = useRef<HTMLDivElement>(null);
  const rail = useRef<Rail | null>(null);
  const clock = useRef<Clock>({ stage: 0, elapsed: 0 });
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
    let frame = 0;
    let previous: number | null = null;
    const tick = (now: number) => {
      if (rail.current) {
        if (previous !== null) clock.current.elapsed += Math.min(64, now - previous);
        if (clock.current.elapsed >= DWELL_DURATION + travelDuration(rail.current, clock.current.stage)) {
          clock.current = { stage: (clock.current.stage + 1) % stages.length, elapsed: 0 };
          setSelected(clock.current.stage);
        }
        paintRail(rail.current, clock.current);
      }
      previous = now;
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [running]);

  useLayoutEffect(() => {
    const element = diagram.current;
    if (!element) return;
    const measure = () => {
      rail.current = measureRail(element);
      paintRail(rail.current, clock.current);
      element.dataset.measured = "true";
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    element.querySelectorAll(".lifecycle-step").forEach(step => observer.observe(step));
    return () => {
      observer.disconnect();
      rail.current = null;
    };
  }, []);

  useEffect(() => {
    if (!reducedMotion) return;
    clock.current.elapsed = 0;
    if (rail.current) paintRail(rail.current, clock.current);
  }, [reducedMotion]);

  function selectStage(index: number) {
    setPlaying(false);
    setSelected(index);
    clock.current = { stage: index, elapsed: 0 };
    if (rail.current) paintRail(rail.current, clock.current);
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
        <svg className="lifecycle-rail" aria-hidden="true">
          {stages.slice(1).map(stage => <path key={stage.label} className="lifecycle-rail-piece" />)}
          <path className="lifecycle-bulge" />
          <g className="lifecycle-runner" data-stage={selected}>
            <circle className="lifecycle-runner-dot" r="3.4" />
          </g>
        </svg>
      </div>
      <p className="lifecycle-detail" aria-live={playing && !reducedMotion ? "off" : "polite"} aria-atomic="true">
        <strong>{stages[selected].label}:</strong> {stages[selected].detail}
      </p>
    </section>
  );
}
