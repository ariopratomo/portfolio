import { projects, type Project } from "./data/portfolio";

export type Page = { type: "home" } | { type: "project"; project: Project } | { type: "resume-builder" } | { type: "cv" };

export function readPage(search: string): Page {
  const params = new URLSearchParams(search);
  const project = projects.find((item) => item.id === params.get("project"));
  if (project) return { type: "project", project };
  if (params.get("view") === "resume") return { type: "resume-builder" };
  if (params.get("view") === "cv") return { type: "cv" };
  return { type: "home" };
}

export function pageHref(page: Page): string {
  if (page.type === "project") return `?project=${encodeURIComponent(page.project.id)}`;
  if (page.type === "resume-builder") return "?view=resume";
  if (page.type === "cv") return "?view=cv";
  return "./";
}
