import { lazy, Suspense, useEffect, useState } from "react";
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
import { readPage, type Page } from "./navigation";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";

export type { Page } from "./navigation";
const ResumeBuilder = lazy(() => import("./features/resume/ResumeBuilder").then(m => ({ default: m.ResumeBuilder })));

function App() {
  const [page] = useState<Page>(() => readPage(window.location.search));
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
      <Navbar page={page.type} />
      <main id="main-content" tabIndex={-1}>
        {page.type === "home" && <Homepage />}
        {page.type === "project" && <>
          <Hero project={page.project} />
          <TechStack techStack={page.project.techStack} />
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
