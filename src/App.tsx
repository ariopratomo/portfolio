import { lazy, Suspense, useEffect, useLayoutEffect, useState } from "react";
import { profile } from "./data/portfolio";
import { Navbar } from "./components/Navbar";
import { Homepage } from "./components/Homepage";
import { Hero } from "./components/Hero";
import { TechStack } from "./components/TechStack";
import { Features } from "./components/Features";
import { Challenges } from "./components/Challenges";
import { Architecture } from "./components/Architecture";
import { Footer } from "./components/Footer";
import { QuickTools } from "./components/QuickTools";
import { PublicResume } from "./components/PublicResume";
import { readTheme, themeStorageKey } from "./theme";
import { readPage, type Page } from "./navigation";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";

export type { Page } from "./navigation";
const ResumeBuilder = lazy(() => import("./features/resume/ResumeBuilder").then(m => ({ default: m.ResumeBuilder })));

function App() {
  const [page] = useState<Page>(() => readPage(window.location.search));
  const [theme, setTheme] = useState(readTheme);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#1d1d19" : "#fbf7eb");
    try { localStorage.setItem(themeStorageKey, theme); } catch { /* Theme remains available for this session. */ }
  }, [theme]);
  useEffect(() => {
    document.title = page.type === "project" ? `${page.project.title} | ${profile.name}` :
      page.type === "resume-builder" ? "Resume Builder | Ario Pratomo" :
      page.type === "cv" ? "Résumé | Ario Pratomo" : "Ario Pratomo | Software Engineer";
    if (window.location.hash) {
      requestAnimationFrame(() => {
        try { document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView(); } catch { /* Ignore malformed URL fragments. */ }
      });
    }
  }, [page]);

  return (
    <div className="min-h-screen font-sans app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar page={page} theme={theme} onToggleTheme={() => setTheme(current => current === "light" ? "dark" : "light")} />
      <main id="main-content" tabIndex={-1}>
        {page.type === "home" && <Homepage />}
        {page.type === "project" && <>
          <Hero project={page.project} />
          {Object.keys(page.project.techStack).length > 0 && <TechStack techStack={page.project.techStack} />}
          <Features features={page.project.features} />
          <Challenges challenges={page.project.challenges} />
          <Architecture metrics={page.project.metrics} architecture={page.project.architecture} security={page.project.security} lessons={page.project.lessons} />
        </>}
        {page.type === "cv" && <PublicResume />}
        {page.type === "resume-builder" && <Suspense fallback={<p className="shell py-16" role="status">Loading résumé editor…</p>}><ResumeBuilder /></Suspense>}
      </main>
      <Footer />
      <QuickTools page={page} onGoHome={() => window.location.assign("./")} />
      {import.meta.env.PROD && import.meta.env.VITE_VERCEL_ANALYTICS === "1" && page.type !== "resume-builder" && <><SpeedInsights /><Analytics /></>}
    </div>
  );
}
export default App;
