import { test, expect } from "@playwright/test";

test("homepage, case-study navigation and direct links", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle("Ario Pratomo | Software Engineer");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ario Pratomo.");
  await expect(page.locator(".work-row")).toHaveCount(6);
  const memberLink = page.getByRole("link", { name: "member.ducking.id", exact: true });
  await expect(memberLink).toBeVisible();
  await expect(memberLink).toHaveAttribute("href", "https://member.ducking.id");
  await expect(memberLink).toHaveAttribute("target", "_blank");
  await expect(memberLink).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByRole("link", { name: "Read Ducking Platform case study" })).toBeVisible();
  await page.getByRole("link", { name: "Read Panggung Studio case study" }).click();
  await expect(page).toHaveURL(/project=panggung-studio/);
  await expect(page.getByRole("heading", { name: "Panggung Studio", level: 1 })).toBeVisible();
  await page.getByRole("button", { name: "Android & streaming" }).click();
  await expect(page.locator("#tech-stack").getByText("Jetpack Compose", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Android & streaming" })).toHaveAttribute("aria-pressed", "true");
  await page.locator("summary").first().click();
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
  await page.reload();
  await expect(page.getByRole("heading", { name: "Panggung Studio", level: 1 })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Ario Pratomo.", level: 1 })).toBeVisible();
  await page.goto("/?project=unknown");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ario Pratomo.");
  expect(errors).toEqual([]);
});

test("Ducking combines the member frontend and backend in one featured case study", async ({ page }) => {
  await page.goto("/");
  const ducking = page.locator(".work-featured");
  await expect(ducking.getByRole("heading", { name: "Ducking Platform" })).toBeVisible();
  await expect(ducking).toContainText("React member frontend");
  await expect(ducking.locator(".work-stack")).toContainText("React");
  await expect(ducking.locator(".work-stack")).toContainText("Go");
  await expect(ducking.locator(".work-stack")).not.toContainText("Laravel");
  const cover = ducking.getByRole("img", { name: /Ducking member product search/ });
  await expect(cover).toBeVisible();
  await expect.poll(() => cover.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(1050);
  await ducking.getByRole("link", { name: "Read Ducking Platform case study" }).click();
  await expect(page).toHaveURL(/project=ducking-platform/);
  await expect(page.getByRole("heading", { name: "Ducking Platform", level: 1 })).toBeVisible();
  await expect(page.locator(".case-image-caption")).toContainText("product discovery");
  await expect(page.getByRole("img", { name: /Public sign-in screen/ })).toBeVisible();
  await expect(page.getByRole("img", { name: /Live Tracking widget/ })).toBeVisible();
  await page.getByRole("button", { name: "Frontend", exact: true }).click();
  await expect(page.locator("#tech-stack").getByText("React", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Backend", exact: true }).click();
  await expect(page.locator("#tech-stack").getByText("Go", { exact: true })).toBeVisible();
  await expect(page.locator("#tech-stack").getByText("Laravel", { exact: true })).toHaveCount(0);
  await expect(page.locator("#architecture")).toContainText("Coalesce concurrent misses");
  await expect(page.locator("#architecture")).toContainText("Dedicated integration service");
  await expect(page.locator("#architecture")).toContainText("Normalize marketplace semantics");
  await expect(page.getByRole("heading", { name: "Grouped Cart System" })).toBeVisible();
  await expect(page.locator("main")).not.toContainText(/JWT|bcrypt|reCAPTCHA|ClamAV|Redis|Asynq|GORM|refresh rotation|Secondary PIN|CORS whitelist/);
  await expect(page.locator("#architecture")).toContainText("Security mechanisms, precise dependencies, infrastructure and private implementation details are withheld");
});

test("Checkmarking is a separate internal case study with safe public content", async ({ page }) => {
  await page.goto("/");
  const work = page.locator(".work-row");
  await expect(work.nth(1).getByRole("heading", { name: "Ducking Checkmarking" })).toBeVisible();
  await expect(work.nth(1).locator(".work-status")).toHaveText("Internal");
  await expect(work.nth(1).getByText("Operations overview")).toBeVisible();
  await expect(work.nth(1).locator(".work-stack")).toHaveCount(0);
  await expect(work.nth(1)).not.toContainText(/React|Laravel|MySQL|Redis|PHP|TanStack|Chart\.js/);
  await expect(work.nth(1).locator(".work-actions a")).toHaveCount(1);
  await work.nth(1).getByRole("link", { name: "Read Ducking Checkmarking case study" }).click();
  await expect(page).toHaveURL(/project=ducking-checkmarking/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ducking Checkmarking");
  await expect(page.locator(".case-image-caption")).toContainText("Conceptual illustration");
  await expect(page.locator(".case-intro img, .case-intro a[target='_blank']")).toHaveCount(0);
  await expect(page.locator("#tech-stack")).toHaveCount(0);
  await expect(page.getByRole("navigation").getByRole("link", { name: "Stack", exact: true })).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText(/React|Laravel|MySQL|Redis|PHP|TanStack|Chart\.js/);
  await page.getByRole("button", { name: "Command palette" }).click();
  await expect(page.getByRole("button", { name: "Go to Tech Stack" })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.locator("#challenges summary").filter({ hasText: "Historical Billing Integrity" })).toBeVisible();
  await expect(page.locator("#architecture")).toContainText("historical evidence");
  await expect(page.locator("#architecture")).toContainText("refresh dependent reports");
  await expect(page.getByRole("heading", { name: "Security Measures" })).toHaveCount(0);
  await page.goto("/?view=cv");
  await expect(page.getByRole("heading", { name: "Ducking Checkmarking" })).toBeVisible();
  await expect(page.locator(".cv-project").filter({ has: page.getByRole("heading", { name: "Ducking Checkmarking" }) })).not.toContainText(/React|Laravel|MySQL|Redis|PHP|TanStack|Chart\.js/);
});

test("marketplace integration has its own privacy-safe engineering case study", async ({ page }) => {
  await page.goto("/");
  const work = page.locator(".work-row").nth(2);
  await expect(work.getByRole("heading", { name: "Ducking Marketplace Integration" })).toBeVisible();
  await expect(work.locator(".work-status")).toHaveText("Internal");
  await expect(work.locator(".work-stack")).toHaveCount(0);
  await expect(work).not.toContainText(/Go service|Gin|Redis|SQLite|Zerolog|Docker/);
  await expect(work.locator(".work-actions a")).toHaveCount(1);
  await work.getByRole("link", { name: "Read Ducking Marketplace Integration case study" }).click();
  await expect(page).toHaveURL(/project=ducking-marketplace-integration/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ducking Marketplace Integration");
  await expect(page.locator(".case-image-caption")).toContainText("Conceptual service boundary");
  await expect(page.locator(".case-diagram")).toContainText("Member backend");
  await expect(page.locator("#architecture")).toContainText("The member backend consumes the dedicated service");
  await expect(page.locator(".case-intro img, .case-intro a[target='_blank']")).toHaveCount(0);
  await expect(page.locator("#tech-stack")).toHaveCount(0);
  await expect(page.getByRole("navigation").getByRole("link", { name: "Stack", exact: true })).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText(/Go service|Gin|Redis|SQLite|Zerolog|Docker/);
  await page.getByRole("button", { name: "Command palette" }).click();
  await expect(page.getByRole("button", { name: "Go to Tech Stack" })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.locator("#architecture")).toContainText("Classify errors by meaning");
  await expect(page.locator("#architecture")).toContainText("A retry policy is not automatically safe");
  await page.goto("/?view=cv");
  await expect(page.getByRole("heading", { name: "Ducking Marketplace Integration" })).toBeVisible();
  await expect(page.locator(".cv-project").filter({ has: page.getByRole("heading", { name: "Ducking Marketplace Integration" }) })).not.toContainText(/Go service|Gin|Redis|SQLite|Zerolog|Docker/);
});

test("light and dark themes persist, active navigation follows the section, and motion is accessible", async ({ page }) => {
  await page.goto("/");
  const theme = page.getByRole("button", { name: "Dark mode" });
  await expect(theme).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator(".focus-entry strong").first()).toHaveCSS("color", "rgb(27, 27, 23)");
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(theme).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".focus-entry strong").first()).toHaveCSS("color", "rgb(246, 243, 229)");
  await page.reload();
  await expect(theme).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("aria-current", "location");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".intro")).toHaveCSS("animation-name", "none");
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator(".brand-mark")).toHaveAttribute("src", "/favicon.svg");
  expect(await page.locator("body").evaluate(el => getComputedStyle(el).cursor)).toContain("cursor-default.svg");
});

test("mobile navigation and all views fit without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("navigation").getByRole("link", { name: "Work" }).click();
  await expect(page).toHaveURL(/#projects/);
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  for (const route of ["/", "/?project=ducking-platform", "/?project=ducking-checkmarking", "/?project=ducking-marketplace-integration", "/?project=panggung-studio", "/?project=ducking-company-profile", "/?project=multi-tenant-landing-page", "/?view=cv", "/?view=resume"]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  }
});

test("AI-assisted development is described as an engineering workflow", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".intro-role")).not.toContainText(/AI/);
  await expect(page.locator("#about")).toContainText("I use AI coding agents extensively throughout my development workflow");
  const workflow = page.locator(".development-workflow");
  await expect(workflow.getByRole("heading", { name: "How I work" })).toBeVisible();
  await expect(workflow).toContainText("Coding agents handle most of the implementation");
  await expect(workflow).toContainText("distinguish practical project experience from independent proficiency");
  await expect(page.locator("#skills")).toContainText("AI-Assisted Development");
  await expect(page.locator("#skills")).toContainText("Go (foundational; AI-assisted projects)");
  await expect(page.locator("#skills")).not.toContainText("Node.js");
  await expect(page.locator("#about")).toContainText("My Go knowledge is foundational");
  await page.goto("/?view=cv");
  await expect(page.locator(".public-cv")).toContainText("I use AI coding agents extensively throughout my development workflow");
  await expect(page.locator(".public-cv")).toContainText("AI-Assisted Development");
  await expect(page.locator(".public-cv")).not.toContainText("Coding agents handle most of the implementation");
  await page.goto("/?view=resume");
  await page.getByRole("button", { name: "Load Ario’s résumé" }).click();
  await expect(page.getByLabel("Summary", { exact: true })).toHaveValue(/I use AI coding agents extensively throughout my development workflow/);
});

test("production operations are prominent without exposing employer infrastructure", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".intro-aside")).toContainText("DevOps & reliability");
  await page.getByRole("navigation").getByRole("link", { name: "Operations", exact: true }).click();
  await expect(page).toHaveURL(/#operations/);
  await expect(page.locator("#operations .operations-card")).toHaveCount(6);
  await expect(page.locator("#operations")).toContainText("database backups");
  await expect(page.locator("#operations")).toContainText("monitor application behavior");
  await expect(page.locator("#operations")).toContainText("Employer-specific deployment topology and configuration are intentionally withheld");
  await page.getByRole("button", { name: "Command palette" }).click();
  await expect(page.getByRole("button", { name: "Go to Operations" })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.goto("/?view=cv");
  await expect(page.locator(".public-cv")).toContainText("Production Troubleshooting");
  await expect(page.locator(".public-cv")).toContainText("Own production operations");
  await page.goto("/?view=resume");
  await page.getByRole("button", { name: "Load Ario’s résumé" }).click();
  await expect(page.getByLabel("Summary", { exact: true })).toHaveValue(/server administration, CI\/CD, cloud infrastructure, backups, monitoring and incident resolution/);
});

test("application security is a distinct professional focus across themes and viewport sizes", async ({ page }) => {
  await page.goto("/");
  const focus = page.locator(".intro-aside .focus-entry");
  await expect(focus).toHaveCount(5);
  await expect(focus.nth(2)).toContainText("DevOps & reliability");
  const security = focus.nth(3);
  await expect(security).toContainText("Engineering practice");
  await expect(security.locator("strong")).toHaveText("Application Security");
  await expect(security).toContainText("Secure development, vulnerability remediation & API security");
  await expect(focus.nth(4)).toContainText("Open-source systems");
  await expect(page.locator(".intro-description")).toContainText("secure API development");
  await expect(page.locator(".intro-role")).toContainText("Software Engineer");
  for (const width of [1280, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(security).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  }
  await page.getByRole("button", { name: "Dark mode" }).click();
  await expect(security.locator("strong")).toHaveCSS("color", "rgb(246, 243, 229)");
});

test("public marketing case studies omit precise administration and proxy configuration", async ({ page }) => {
  await page.goto("/?project=multi-tenant-landing-page");
  await expect(page.locator(".case-diagram")).toContainText("Shared publishing workflow");
  await expect(page.locator("main")).not.toContainText(/X-Real-IP|X-Forwarded-For|TLS 1\.2|path-based rewrite|brand-specific path prefixes|single instance/i);
  await expect(page.getByRole("heading", { name: "Web Delivery Integration" })).toBeVisible();
  await page.goto("/?project=ducking-company-profile");
  await expect(page.locator("main")).not.toContainText(/Laravel Filemanager|Intervention Image|Cache::remember|RBAC admin permissions/);
  await expect(page.getByRole("heading", { name: "CMS Admin Panel" })).toBeVisible();
});

test("public CV is factual and printable", async ({ page }) => {
  await page.goto("/?view=cv");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ario Pratomo");
  await expect(page.getByText("August 2020 – Present")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Panggung Studio" })).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".public-cv")).toBeVisible();
  await expect(page.locator(".quick-tools")).toBeHidden();
});

test("builder stays local, exports edited data and supports accessible reorder", async ({ page }) => {
  const externalRequests: string[] = [];
  page.on("request", request => { if (!request.url().startsWith("http://127.0.0.1:4173") && !request.url().startsWith("blob:")) externalRequests.push(request.url()); });
  await page.goto("/?view=resume");
  await expect(page.getByRole("heading", { name: "Résumé builder" })).toBeVisible();
  await page.getByRole("button", { name: "Load Ario’s résumé" }).click();
  await expect(page.getByLabel("Name", { exact: true }).first()).toHaveValue("Ario Pratomo");
  await page.getByLabel("Name", { exact: true }).first().fill("<script>alert(1)</script>");
  await page.getByRole("button", { name: "Move Skills down" }).click();
  await expect(page.getByRole("button", { name: "Move Skills up" })).toBeEnabled();
  await page.getByRole("button", { name: "Short (ATS)" }).click();
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "JSON", exact: true }).click()]);
  expect(download.suggestedFilename()).toBe("resume.json");
  const stream = await download.createReadStream();
  expect(stream).not.toBeNull();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  const data = JSON.parse(Buffer.concat(chunks).toString());
  expect(data.name).toBe("<script>alert(1)</script>");
  expect(data.summary).toContain("Software Engineer");
  expect(externalRequests).toEqual([]);
});

test("keyboard command search types normally and closes with Escape", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Command palette" })).toBeVisible();
  await page.getByRole("button", { name: "Command palette" }).focus();
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("textbox").pressSequentially("projects");
  await expect(dialog.getByRole("textbox")).toHaveValue("projects");
  await expect(dialog.getByRole("button", { name: "Go to Projects" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await page.getByRole("button", { name: "Share", exact: true }).click();
  await expect(page.getByRole("button", { name: "Copy link" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Copy link" })).toBeHidden();
});

test("sharing copies the correct project URL and résumé print escapes text", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/?project=panggung-studio");
  await page.getByRole("button", { name: "Share", exact: true }).click();
  await page.getByRole("button", { name: "Copy link" }).click();
  await expect(page.getByRole("status")).toHaveText("Link copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("?project=panggung-studio");

  await page.goto("/?view=resume");
  await page.getByLabel("Name", { exact: true }).fill("<script>window.__unexpected = true</script>");
  // Capture the print document without opening a native browser print dialog.
  await page.evaluate(() => {
    const open = window.open.bind(window);
    window.open = (...args) => {
      const target = open(...args);
      if (target) target.print = () => {};
      return target;
    };
  });
  const [popup] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "PDF", exact: true }).click()]);
  await expect(popup.locator("h1")).toHaveText("<script>window.__unexpected = true</script>");
  expect(await popup.locator("body script").count()).toBe(0);
  await popup.close();
});

test("LinkedIn-aligned profile, completed education and certification validity", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".intro-role")).toContainText("Web Applications, APIs & Production Operations");
  await expect(page.locator("#experience")).toContainText("from the ground up");
  await expect(page.locator("#experience")).toContainText("Printidea");
  await expect(page.locator("#education")).toContainText("GPA: 3.71");
  await expect(page.locator("#education")).toContainText("GPA: 3.69");
  await expect(page.locator("#certifications .credential")).toHaveCount(6);
  await expect(page.locator("#certifications")).toContainText("Pre Security Certificate");
  await expect(page.locator("#certifications")).toContainText("Valid until May 2029");
  await expect(page.locator("#certifications")).toContainText("Expired December 2022");
  await page.goto("/?view=cv");
  await expect(page.locator(".cv-title")).toHaveText("Software Engineer | Web Applications, APIs & Production Operations");
  await expect(page.locator(".public-cv")).toContainText("Pre Security Certificate — TryHackMe (May 2026 · Valid until May 2029)");
  await expect(page.locator(".public-cv")).toContainText("Expired August 2022");
  await expect(page.locator(".public-cv")).toContainText("GPA: 3.71");
  await page.goto("/?view=resume");
  await page.getByRole("button", { name: "Load Ario’s résumé" }).click();
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "JSON", exact: true }).click()]);
  const stream = await download.createReadStream();
  expect(stream).not.toBeNull();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  const data = JSON.parse(Buffer.concat(chunks).toString());
  expect(data.certifications).toHaveLength(6);
  expect(data.certifications[0]).toEqual({ name: "Pre Security Certificate", issuer: "TryHackMe", year: "May 2026 · Valid until May 2029" });
  expect(data.education[0].detail).toBe("GPA: 3.71");
  expect(data.experiences[0].role).toBe("Fullstack Engineer");
  expect(data.openSource[0].bullets.join(" ")).toContain("AI-assisted development");
  expect(data.projects.find((p: { name: string }) => p.name === "Ducking Marketplace Integration")).toMatchObject({ name: "Ducking Marketplace Integration" });
  const internalProject = data.projects.find((p: { name: string }) => p.name === "Ducking Checkmarking");
  expect(internalProject).toMatchObject({ name: "Ducking Checkmarking", bullets: expect.arrayContaining([expect.stringContaining("Internal operations")]) });
  expect(JSON.stringify(internalProject)).not.toMatch(/React|Laravel|MySQL|Redis|PHP|TanStack|Chart\.js/);
});

test("engineering lifecycle keeps five stages visible and supports optional interaction", async ({ page }) => {
  await page.goto("/");
  const lifecycle = page.getByRole("region", { name: "Engineering lifecycle" });
  await lifecycle.getByRole("button", { name: "Pause lifecycle animation" }).click();
  const stepButtons = lifecycle.locator(".lifecycle-steps").getByRole("button");
  await expect(stepButtons).toHaveCount(5);
  await lifecycle.getByRole("button", { name: "Design" }).click();
  await expect(lifecycle.getByRole("button", { name: "Design" })).toHaveAttribute("aria-pressed", "true");
  const stages = ["Build", "Secure", "Deploy", "Operate"];
  for (const stage of stages) {
    const previous = await lifecycle.locator("[aria-live]").innerText();
    const button = lifecycle.getByRole("button", { name: stage, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(lifecycle.locator('button[aria-pressed="true"]')).toHaveCount(1);
    await expect(lifecycle.locator("[aria-live]")).not.toHaveText(previous);
  }
  await lifecycle.getByRole("button", { name: "Secure", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(lifecycle.getByRole("button", { name: "Secure" })).toHaveAttribute("aria-pressed", "true");
  await expect(lifecycle.locator("[aria-live]")).toContainText("security");
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(stepButtons).toHaveCount(5);
    expect(await lifecycle.evaluate(el => el.scrollWidth <= el.clientWidth)).toBeTruthy();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  }
  await page.getByRole("button", { name: "Dark mode" }).click();
  await expect(lifecycle.getByRole("button", { name: "Secure" })).toHaveAttribute("aria-pressed", "true");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(lifecycle.locator(".lifecycle-runner-dot")).toHaveCSS("animation-name", "none");
  await expect(lifecycle.locator("button[aria-pressed=true] .lifecycle-outline rect")).toHaveCSS("animation-name", "none");
});

test("lifecycle signal traverses the stages, pulses, marches the border and pauses", async ({ page }) => {
  await page.goto("/");
  const lifecycle = page.getByRole("region", { name: "Engineering lifecycle" });
  await lifecycle.scrollIntoViewIfNeeded();
  await lifecycle.getByRole("button", { name: "Design", exact: true }).click();
  await lifecycle.getByRole("button", { name: "Play lifecycle animation" }).click();
  const runner = lifecycle.locator(".lifecycle-runner");
  const signal = lifecycle.locator(".lifecycle-runner-dot");
  await expect(lifecycle).toHaveAttribute("data-running", "true");
  await expect(runner).toHaveAttribute("data-phase", "dwell");
  await expect(lifecycle.locator(".lifecycle-bulge")).not.toHaveAttribute("d", /^M /);
  await expect(lifecycle.locator("button[aria-pressed=true] .lifecycle-outline rect")).toHaveCSS("animation-name", "lifecycle-march");
  for (const [index, stage] of ["Build", "Secure", "Deploy", "Operate", "Design"].entries()) {
    await expect(runner).toHaveAttribute("data-phase", "travel", { timeout: 4000 });
    await expect(lifecycle.locator(".lifecycle-bulge")).toHaveAttribute("d", /^M /);
    // Still on the previous stage during transit; only activate when the signal arrives.
    await expect(runner).toHaveAttribute("data-stage", String(index));
    await expect(runner).toHaveAttribute("data-stage", String((index + 1) % 5), { timeout: 4500 });
    await expect(lifecycle.getByRole("button", { name: stage, exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(lifecycle.locator(".lifecycle-detail")).toContainText(stage + ":");
    // The moving signal arrives over the matching rail dot after the travel transition.
    await expect.poll(async () => {
      const [marker, anchor] = await Promise.all([
        runner.boundingBox(),
        lifecycle.locator(".lifecycle-dot").nth((index + 1) % 5).boundingBox(),
      ]);
      if (!marker || !anchor) return Infinity;
      return Math.hypot(marker.x + marker.width / 2 - anchor.x - anchor.width / 2, marker.y + marker.height / 2 - anchor.y - anchor.height / 2);
    }).toBeLessThan(2);
  }
  await lifecycle.getByRole("button", { name: "Secure", exact: true }).click();
  await expect(lifecycle).toHaveAttribute("data-running", "false");
  await expect(runner).toHaveAttribute("data-stage", "2");
  await expect(signal).toHaveCSS("animation-name", "none");
  await lifecycle.getByRole("button", { name: "Play lifecycle animation" }).click();
  await expect(runner).toHaveAttribute("data-stage", "3", { timeout: 5000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(lifecycle).toHaveAttribute("data-running", "false");
  await expect(signal).toHaveCSS("animation-name", "none");
});
