// ===== Types =====
export interface TechItem {
  name: string;
  version?: string;
  category: string;
  variant?: string;
}

export interface Feature {
  name: string;
  description: string;
  tags: string[];
}

export interface Challenge {
  title: string;
  problem: string;
  solution: string;
}

export interface ProjectMetrics {
  [key: string]: number;
}

export interface ProjectArchitecture {
  [key: string]: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  duration: string;
  status: string;
  color: string; // accent color for project card
  coverImage?: string;
  coverImageAlt?: string;
  coverImageSize?: { width: number; height: number };
  coverImageCaption?: string;
  diagram?: { label: string; nodes: string[]; caption: string };
  gallery?: { src: string; alt: string; caption: string; width: number; height: number }[];
  featuredTech?: string[];
  techStack: Record<string, TechItem[]>;
  features: Feature[];
  challenges: Challenge[];
  metrics: ProjectMetrics;
  security: string[];
  architecture: ProjectArchitecture;
  lessons?: string[];
  links?: { label: string; url: string }[];
}

// ===== Resume / Profile Data =====
export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  description?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  issued: string;
  expires?: string;
  expired?: boolean;
}

export function certificationPeriod(cert: Certification): string {
  if (!cert.expires) return cert.issued;
  return `${cert.issued} · ${cert.expired ? "Expired" : "Valid until"} ${cert.expires}`;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  about: string;
  developmentWorkflow: string[];
  productionOperations: { title: string; description: string }[];
  location: string;
  email: string;
  github: string;
  linkedin: string;
  skills: Record<string, string[]>;
  certifications: Certification[];
  experience: Experience[];
  education: Education[];
}

export const profile: Profile = {
  name: "Ario Pratomo",
  title: "Software Engineer | Go, Laravel & React | Backend Architecture, APIs & Application Security",
  tagline: "I build production software from scratch and own its technical direction, from system architecture and secure API development to deployment, reliability, and production support.",
  about:
    "I’m a software engineer in Jakarta with over six years of experience building and operating production applications. I built Ducking ID’s cross-border e-commerce platform from scratch and take primary responsibility for its technical direction within a small engineering team. My core focus is Go and Laravel backend engineering, supported by React, relational databases, third-party APIs and cloud infrastructure. I migrated the customer-facing backend from Laravel to Go, maintain separate internal operations tooling, and integrate Taobao and 1688 through a dedicated service consumed by the member backend. I also own production operations, including server administration, CI/CD, cloud infrastructure, backups, monitoring and incident resolution. I incorporate AI coding agents into my development workflow, with a focus on technical design, implementation oversight, code review, testing, and debugging. I also remediate reported vulnerabilities and improve secure application workflows. Outside work, I develop Panggung Studio, an open-source Android broadcasting studio. I’m open to software engineering opportunities involving reliable backend systems, product development and technical ownership.",
  developmentWorkflow: [
    "I start with the business problem, define requirements and acceptance criteria, and decide how a change fits the existing system. Coding agents handle much of the implementation, from exploring codebases and breaking down tasks to writing code, generating tests, debugging failures and drafting documentation.",
    "I review the resulting changes against the intended behavior and architecture, run relevant checks, investigate regressions, and revise the approach when needed. I use AI to speed up execution while retaining responsibility for technical decisions, security, maintainability and production readiness.",
  ],
  productionOperations: [
    { title: "CI/CD & deployment", description: "Maintain automated build and deployment workflows, coordinate application releases, and check deployed behavior before and after changes." },
    { title: "Server & cloud administration", description: "Provision and maintain Linux environments, containerized applications and cloud resources needed to run production services." },
    { title: "Networking & web delivery", description: "Configure reverse proxies, HTTPS and routing for web applications and shared publishing platforms, balancing integration and operational simplicity." },
    { title: "Data & storage", description: "Administer relational databases, manage database backups and maintain object storage for application files and media." },
    { title: "Monitoring & reliability", description: "Investigate production errors, review logs and monitor application behavior to diagnose incidents, restore service and improve reliability." },
    { title: "Security & maintenance", description: "Remediate reported vulnerabilities, maintain secure application workflows and consider deployment security and long-term maintainability when changing systems." },
  ],
  location: "Jakarta, Indonesia",
  email: "ariopratomo123@gmail.com",
  github: "https://github.com/ariopratomo",
  linkedin: "https://www.linkedin.com/in/arioprtmo",
  skills: {
    Backend: ["Go", "Laravel", "REST APIs", "MySQL", "Redis", "Clean Architecture", "Node.js"],
    Frontend: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "Zustand", "TanStack Query", "Vite", "Responsive Web Design", "Progressive Web Applications"],
    "DevOps & infrastructure": ["CI/CD", "GitHub Actions", "Jenkins", "Linux System Administration", "Cloud Provisioning", "Docker", "Nginx", "Traefik", "Reverse Proxy", "TLS / HTTPS", "S3-Compatible Object Storage"],
    "Production operations": ["Database Administration", "Database Backups", "Monitoring", "Structured Logging", "Production Troubleshooting", "Incident Resolution"],
    Security: ["Application Security", "API Security", "Cybersecurity", "Vulnerability Remediation", "JWT", "bcrypt", "Rate Limiting", "reCAPTCHA", "ClamAV"],
    Practices: ["Software Development", "Web Development", "System Design", "Git", "GitHub", "API Documentation"],
    "Development workflow": ["AI-Assisted Development", "Coding Agent Orchestration", "Requirements and Technical Planning", "Code Review", "Testing and Debugging", "Generated Code Validation"],
    "Open-source development": ["Rust", "Android", "Jetpack Compose", "libobs", "OpenGL ES", "MediaCodec"],
  },
  certifications: [
    { name: "Pre Security Certificate", issuer: "TryHackMe", issued: "May 2026", expires: "May 2029" },
    { name: "Setting Up Server dengan Alibaba Cloud Elastic Compute Service", issuer: "CODEPOLITAN", issued: "January 2021" },
    { name: "Studi Kasus Web Geolocation dengan Laravel dan HERE Maps", issuer: "CODEPOLITAN", issued: "May 2020" },
    { name: "Membangun Progressive Web Apps", issuer: "Dicoding Indonesia", issued: "December 2019", expires: "December 2022", expired: true },
    { name: "Full-Stack Website Designer", issuer: "BuildWithAngga", issued: "September 2019" },
    { name: "Belajar Dasar Pemrograman Web", issuer: "Dicoding Indonesia", issued: "August 2019", expires: "August 2022", expired: true },
  ],
  experience: [
    {
      company: "Ducking ID",
      role: "Fullstack Engineer",
      period: "August 2020 – Present",
      description:
        "Built Ducking ID’s cross-border e-commerce platform from the ground up and lead its technical direction as the primary engineer within a small team.",
      highlights: [
        "Translate business requirements into system designs and technical decisions, coordinating implementation, deployment and production support across customer-facing and internal applications.",
        "Migrated the customer-facing member backend from Laravel to Go using a feature-based modular monolith; the member application now runs on React and Go.",
        "Build and maintain a dedicated marketplace integration service consumed by the member backend for Taobao and 1688 product discovery, order workflows and provider reliability.",
        "Develop and maintain Checkmarking, a separate internal operations platform supporting customer management, procurement, billing, fulfillment and reporting.",
        "Own production operations: Linux server administration, cloud provisioning, containerization, CI/CD and application deployments.",
        "Manage database backups, object storage and production monitoring; troubleshoot incidents and support service recovery.",
        "Remediate reported vulnerabilities, strengthen access controls and resolve business-logic and secure file-handling issues.",
        "Contribute to other Wigatha Group systems, including backend work for Printidea and shared landing-page infrastructure across Ducking, Ethcargo and Printidea.",
      ],
    },
  ],
  education: [
    {
      institution: "STMIK Nusa Mandiri Jakarta",
      degree: "Bachelor’s degree, Information Systems",
      period: "2016 – 2020",
      description: "GPA: 3.71",
    },
    {
      institution: "Universitas Bina Sarana Informatika",
      degree: "Diploma, Information Systems",
      period: "2016 – 2019",
      description: "GPA: 3.69",
    },
  ],
};

// ===== Projects Data =====
export const projects: Project[] = [
  {
    id: "ducking-platform",
    title: "Ducking Platform",
    subtitle: "Cross-border e-commerce · React member frontend · Go backend",
    description:
      "I built Ducking ID’s cross-border e-commerce platform from scratch and remain its primary engineer. On member.ducking.id, I develop the React and TypeScript customer-facing frontend, including product search, grouped carts, purchase orders, messaging and dashboards. I migrated the member-facing backend from Laravel to Go for concurrency and maintainability. The current member application uses React and Go; internal operational systems are maintained separately. The member backend consumes a dedicated marketplace integration service for Taobao and 1688. The work spans frontend architecture, backend engineering, security and deployment.",
    role: "Primary engineer · Fullstack Engineer",
    duration: "August 2020 – Present",
    status: "Production",
    color: "indigo",
    coverImage: "/ducking-member-products.webp",
    coverImageAlt: "Ducking member product search with marketplace selector, visual search and product catalog",
    coverImageSize: { width: 1050, height: 780 },
    coverImageCaption: "Member product discovery — captured in the development environment, cropped to exclude account information.",
    gallery: [
      { src: "/ducking-member-login.webp", alt: "Public sign-in screen of the Ducking member web application", caption: "Public sign-in screen", width: 1363, height: 936 },
      { src: "/ducking-member-tracking.webp", alt: "Live Tracking widget on the member dashboard with an empty case ID field", caption: "Dashboard · Live Tracking empty state (development environment)", width: 478, height: 593 },
    ],
    featuredTech: ["React", "TypeScript", "Go", "REST APIs"],
    links: [
      { label: "member.ducking.id", url: "https://member.ducking.id" },
    ],
    techStack: {
      Frontend: [
        { name: "React", category: "UI Framework" },
        { name: "TypeScript", category: "Language" },
      ],
      Backend: [
        { name: "Go", category: "Language" },
        { name: "REST APIs", category: "Service Interfaces" },
      ],
    },
    features: [
      {
        name: "Multi-Marketplace Product Search",
        description:
          "Unified search across Taobao and 1688 via a dedicated integration service, with image search, provider-supported pagination, and currency conversion.",
        tags: ["full-stack", "search", "api-integration", "e-commerce"],
      },
      {
        name: "Grouped Cart System",
        description:
          "Hierarchical cart grouped by marketplace, seller, and product with cascading selection logic and optimized state management.",
        tags: ["full-stack", "state-management", "data-modeling"],
      },
      {
        name: "Purchase Order Lifecycle",
        description:
          "End-to-end order management with document tracking, Excel import, in-app chat, and photo reviews.",
        tags: ["full-stack", "order-management", "file-upload"],
      },
      {
        name: "In-App Messaging",
        description:
          "Real-time messaging with conversation history and attachment handling.",
        tags: ["full-stack", "messaging", "security"],
      },
      {
        name: "Cascading Address System",
        description:
          "Hierarchical address selection with responsive address lookup.",
        tags: ["full-stack", "geolocation", "caching"],
      },
      {
        name: "Account & Session Management",
        description:
          "Account access and session management with an emphasis on consistent user experience and secure handling.",
        tags: ["security", "account-management"],
      },
      {
        name: "Rate Limiting & Account Protection",
        description:
          "Account protection and abuse prevention for customer-facing workflows.",
        tags: ["security", "reliability"],
      },
      {
        name: "Async Email Queue",
        description:
          "Background processing for transactional email delivery and failure handling.",
        tags: ["queue", "async", "email", "reliability"],
      },
      {
        name: "Cloud Storage with File Validation",
        description:
          "Application file and media handling with validation and appropriate storage lifecycle management.",
        tags: ["design-pattern", "storage", "security"],
      },
      {
        name: "Dashboard & Analytics",
        description:
          "Operational dashboard with stat cards, transaction charts, live tracking, and onboarding tour.",
        tags: ["analytics", "charts", "onboarding"],
      },
      {
        name: "Membership Tier System",
        description:
          "Multi-tier comparison with feature matrix, progress visualization, and localized currency formatting.",
        tags: ["membership", "i18n", "data-display"],
      },
    ],
    challenges: [
      {
        title: "Concurrent Rate Limiting",
        problem:
          "Enforcing rate limits consistently under concurrent traffic.",
        solution:
          "Keep abuse-prevention decisions consistent under concurrent requests and test expected failure behavior.",
      },
      {
        title: "File Upload Security",
        problem:
          "Uploaded files must be handled safely even when client-supplied metadata is unreliable.",
        solution:
          "Validate uploads on the server and test invalid or unexpected inputs.",
      },
      {
        title: "Account Session Lifecycle",
        problem:
          "Account and session changes must remain consistent throughout the user lifecycle.",
        solution:
          "Define expected session behavior and regression-test account lifecycle transitions.",
      },
      {
        title: "Cache Stampedes & Upstream Reliability",
        problem: "Concurrent cache misses could multiply supplier API requests and put unnecessary pressure on the application and upstream services.",
        solution: "Coalesce concurrent misses and design recoverable failure handling to reduce upstream pressure.",
      },
      {
        title: "Concurrent Account Changes",
        problem: "Overlapping account changes can produce inconsistent outcomes if lifecycle transitions are not coordinated.",
        solution: "Model concurrent transitions explicitly and use regression tests to validate consistent outcomes.",
      },
      {
        title: "Marketplace Failure Handling",
        problem: "External services can return transient failures, rate limits or permanent errors; treating them identically amplifies load and confuses clients.",
        solution: "Use bounded retries for transient errors, circuit breakers, and distinct client-facing failure responses.",
      },
      {
        title: "Multi-Marketplace API Normalization",
        problem:
          "Marketplace providers differ in response structures, units, pagination and supported capabilities, but the frontend needs a consistent interface.",
        solution:
          "Use provider-specific adapters to a dedicated integration service and normalize response semantics at the customer-facing boundary, retaining compatibility during provider changes.",
      },
      {
        title: "Hierarchical Cart State",
        problem:
          "Multi-level cart grouping needs consistent behavior and acceptable performance in both application layers.",
        solution:
          "Group data at appropriate boundaries and test cascading selection behavior.",
      },
      {
        title: "Email Delivery Reliability",
        problem:
          "Synchronous email sending caused multi-second response delays and silent failures when the email service was slow.",
        solution:
          "Decouple slow delivery from request handling and make retries and failures observable.",
      },
    ],
    metrics: {},
    security: [
      "Secure account lifecycle and access management",
      "Abuse prevention and input validation",
      "Safe handling of uploads and application data",
      "Regression testing for security-sensitive workflows",
    ],
    architecture: {
      frontendPattern: "Feature-oriented customer interface",
      backendPattern: "Modular backend with explicit business boundaries",
      apiDesign: "Documented service contracts and consistent application responses",
      marketplaceIntegration: "Dedicated integration service consumed by the member backend, with a normalized customer-facing contract",
      dataIntegrity: "Clear responsibility boundaries between customer-facing and operational systems",
      disclosure: "Public product capabilities and broad engineering decisions only. Security mechanisms, precise dependencies, infrastructure and private implementation details are withheld.",
    },
    lessons: [
      "Migrating a backend is more than replacing a language: retain stable product and data contracts while moving business modules into clearer Go boundaries.",
      "Caching alone does not prevent a stampede. Coalesce concurrent misses, make stale fallback deliberate, and surface cache-write failures so they cannot silently multiply upstream traffic.",
      "Background work must not mutate data already being returned to clients; give asynchronous enrichment its own copy.",
      "Treat session lifecycle consistency as a design invariant. Define expected behavior for account changes and test overlapping transitions.",
      "Treat dependency failures according to their meaning: retry transient problems within limits, respect upstream throttling, and distinguish supplier failures from customer authentication failures.",
      "Normalize marketplace semantics, not just response shapes. Price units, paging capabilities and legacy response formats need explicit handling at the integration boundary.",
      "Optimize read-heavy views without weakening consistency: maintain derived data in the same transaction as its source and test the resulting query behavior.",
      "Move slow side effects off the request path only when their retry and failure behavior is explicit. A queue is not a guarantee of delivery.",
      "Validate uploaded content rather than trusting client-provided metadata; security decisions belong on the server.",
      "Shared business rules need the same meaning across customer and staff systems. Test selection, validation, boundary dates and failed transactions rather than assuming two implementations agree.",
    ],
  },
  {
    id: "ducking-checkmarking",
    title: "Ducking Checkmarking",
    subtitle: "Internal operations · Business workflows & data integrity",
    description: "Checkmarking is Ducking’s internal operations platform, separate from the customer-facing member application. My work spans the workflows and engineering behind customer management, procurement, billing, fulfillment and reporting. This case study covers the business scope and engineering lessons; the technology stack and implementation details are intentionally withheld.",
    role: "Primary engineer · Fullstack Engineer",
    duration: "Ongoing",
    status: "Internal",
    color: "blue",
    diagram: {
      label: "Operations overview",
      nodes: ["Customer & order management", "Procurement & billing", "Fulfillment & reporting"],
      caption: "Conceptual illustration of operational domains; not an internal screen or system architecture.",
    },
    techStack: {},
    features: [
      { name: "Customer & Lead Management", description: "Internal tools for maintaining customer records, managing leads and coordinating staff workflows.", tags: ["CRM", "operations"] },
      { name: "Procurement & Order Management", description: "Interfaces and backend workflows supporting order review, purchasing and operational coordination.", tags: ["procurement", "workflow"] },
      { name: "Billing & Payment Records", description: "Manage billing records and their history alongside payment verification and accounting workflows.", tags: ["billing", "data-integrity"] },
      { name: "Fulfillment & Reporting", description: "Support fulfillment, refund management and operational reporting across the order lifecycle.", tags: ["fulfillment", "reporting"] },
      { name: "Document & File Management", description: "Manage business documents and attachments through backend-managed storage.", tags: ["storage", "documents"] },
    ],
    challenges: [
      { title: "Historical Billing Integrity", problem: "Recalculating financial history from mutable order data can make past records inconsistent.", solution: "Use versioned billing snapshots and associate historical records with the relevant version, rather than treating current order values as historical truth." },
      { title: "Concurrent Operational Changes", problem: "Background processing and staff edits can overlap while a record is being revised.", solution: "Use transactional updates with version checks so outdated work does not overwrite the current state." },
      { title: "Preview Without Side Effects", problem: "An invoice preview needs the same calculation behavior as issuance without creating a financial record.", solution: "Share the calculation path while separating preview from persistence; test that previews perform no writes." },
      { title: "Historical Views vs. Live Editing", problem: "Staff need to inspect issued records without accidentally recalculating or changing them, including older records with incomplete historical data.", solution: "Separate read-only history from editable workflows, label missing historical evidence honestly, and exercise both paths in browser regression tests." },
      { title: "Large Historical Records", problem: "Sorting large document snapshots directly can add avoidable database memory pressure.", solution: "Select the relevant record identity before loading its full data, and regression-test large historical records." },
    ],
    metrics: {},
    security: [],
    architecture: {
      scope: "Staff-facing operational workflows and business process support",
      dataIntegrity: "Relational data with transaction boundaries and versioned historical records",
      quality: "Targeted regression tests for calculation, record history and state transitions",
      disclosure: "Internal application. Technology choices, private URLs, source code, screenshots, business rules and operational records are intentionally excluded.",
    },
    lessons: [
      "A billing record is historical evidence, not a live calculation. Preserve the version that was issued rather than rewriting history after a later edit.",
      "Asynchronous work must carry the version it was based on. Check that version and the current state inside a transaction before accepting its result.",
      "Keep preview and submission consistent in their calculations, but deliberately different in their side effects; use regression tests to enforce the boundary.",
      "Optimize large-record queries by separating record selection from payload retrieval; test with representative record sizes rather than only small fixtures.",
      "Keep operational views consistent after edits: update the affected query state and refresh dependent reports instead of assuming one successful mutation updates every screen.",
      "Design internal tools around business workflows and data correctness, not just CRUD screens. Keep customer-facing and staff-facing responsibilities explicit.",
      "Historical screens are not live editors. Reuse saved records without triggering new provider calls or writes, and never substitute a current value for a missing historical value.",
      "Display state and validation deliberately in the UI, but leave authoritative authorization, version checks and calculations to the backend.",
    ],
  },
  {
    id: "ducking-marketplace-integration",
    title: "Ducking Marketplace Integration",
    subtitle: "Marketplace integration · Taobao & 1688 APIs",
    description: "A dedicated service consumed by Ducking’s member backend to connect to Taobao and 1688 provider APIs. It isolates marketplace-specific request handling, product discovery, order integration and credential lifecycle from the member backend’s core business logic. This case study describes engineering decisions; its technology stack and private implementation details are intentionally withheld.",
    role: "Software Engineer",
    duration: "Ongoing",
    status: "Internal",
    color: "indigo",
    diagram: {
      label: "Marketplace integration overview",
      nodes: ["Member backend", "Marketplace integration service", "Taobao · 1688"],
      caption: "Conceptual service boundary; not a deployment or network diagram.",
    },
    techStack: {},
    features: [
      { name: "Direct Marketplace APIs", description: "Provider-specific clients for Taobao and 1688 behind a dedicated internal service.", tags: ["integration", "HTTP"] },
      { name: "Product Discovery", description: "Support keyword and image search, product details and other provider-supported discovery capabilities.", tags: ["catalog", "search"] },
      { name: "Order Integration", description: "Support provider-specific order previews and trade operations where available.", tags: ["orders", "integration"] },
      { name: "Response Normalization", description: "Translate provider response structures and compatibility differences into a consistent service contract.", tags: ["contracts", "compatibility"] },
      { name: "Credential Lifecycle", description: "Manage the lifecycle of provider access and operational continuity.", tags: ["lifecycle", "operations"] },
      { name: "Upstream Reliability", description: "Handle provider failures and monitor integration reliability.", tags: ["resilience", "observability"] },
    ],
    challenges: [
      { title: "Provider Contract Compatibility", problem: "Providers use different identifiers, request encodings and response structures; their contracts also evolve independently.", solution: "Keep provider-specific clients and normalization at the integration boundary, and regression-test compatibility cases." },
      { title: "Transport vs. Business Errors", problem: "A successful HTTP response can contain a business failure, while a provider server error can actually represent invalid input or a quota limit.", solution: "Classify the provider response before deciding whether to retry, report a client error or apply upstream backpressure." },
      { title: "Credential Renewal", problem: "Provider credentials expire on their own schedules, and the supported renewal mechanisms differ.", solution: "Treat access renewal as an operational process, with explicit failure handling and validation." },
      { title: "Observable Operations", problem: "Integrations must communicate whether their dependencies are ready, not just whether an HTTP process is running.", solution: "Use meaningful health information, diagnostics and lifecycle testing to support dependable operations." },
    ],
    metrics: {},
    security: [],
    architecture: {
      boundary: "The member backend consumes the dedicated service for external marketplace integration",
      providers: "Provider-specific clients and request/response adapters",
      contracts: "Normalized product and trade responses with documented API interfaces",
      reliability: "Classify upstream failures and design recovery behavior deliberately",
      operations: "Operational monitoring, lifecycle management and compatibility tests",
      disclosure: "Internal service. Technology choices, private source code, endpoints, access configuration, quotas and operational data are intentionally excluded.",
    },
    lessons: [
      "Separate provider-specific integration concerns from product workflows. A provider contract change should not require every consumer to understand upstream quirks.",
      "Classify errors by meaning, not HTTP status alone. Invalid inputs and quota responses must not be treated as generic outages; test that permanent errors do not cause pointless retries.",
      "Compatibility fixes need realistic contract fixtures: nested responses, alternate field names and changed product identifier formats can all break consumers.",
      "Validate external request contracts with representative cases instead of relying on documentation examples alone.",
      "Provider access renewal is an operational workflow. Plan for failures and verify continuity without exposing sensitive information.",
      "A retry policy is not automatically safe for operations with side effects. Distinguish read-only calls from order creation and design for ambiguous outcomes before retrying writes.",
      "A healthy process and a ready dependency are different states. Make readiness explicit and plan how the service shuts down its background work.",
    ],
  },
  {
    id: "panggung-studio",
    title: "Panggung Studio",
    subtitle: "Standalone Android live streaming & recording studio",
    description: "A standalone, open-source Android broadcasting studio powered by libobs, Rust, OpenGL ES 3.2 and Jetpack Compose. It brings multi-source composition, screen and camera capture, audio mixing, hardware-accelerated encoding, local recording and RTMP/SRT streaming to phones without a PC. Built with AI-assisted development and hands-on device testing.",
    role: "Creator & maintainer",
    duration: "Active development",
    status: "Open source",
    color: "cyan",
    coverImage: "/panggung-studio.png",
    coverImageAlt: "Panggung Studio landscape preview from the project README",
    coverImageSize: { width: 1280, height: 640 },
    links: [
      { label: "Source code", url: "https://github.com/a-clowndev/panggung-studio" },
      { label: "Releases", url: "https://github.com/a-clowndev/panggung-studio/releases" },
    ],
    techStack: {
      "Native engine": [
        { name: "libobs", category: "Broadcast engine" },
        { name: "Rust", category: "Native core" },
        { name: "OpenGL ES 3.2", category: "GPU compositing" },
        { name: "MediaCodec", category: "Hardware encoding" },
      ],
      "Android & streaming": [
        { name: "Jetpack Compose", category: "Adaptive interface" },
        { name: "RTMP / SRT", category: "Streaming transports" },
        { name: "FFmpeg", category: "Media processing" },
      ],
    },
    features: [
      { name: "Native scene compositing", description: "Combine screen capture, camera, images and other sources using the OBS engine on Android.", tags: ["libobs", "GPU"] },
      { name: "Live broadcast & local recording", description: "Hardware-accelerated MediaCodec encoding, including supported 10-bit HDR modes, RTMP/RTMPS and SRT outputs, and separate local recording.", tags: ["MediaCodec", "SRT"] },
      { name: "Production safeguards", description: "Network reconnection, adaptive streaming and thermal and storage safeguards; capability depends on the device and configuration.", tags: ["reliability", "Android"] },
      { name: "Adaptive studio interface", description: "Jetpack Compose workspace for portrait phones, landscape phones and tablets.", tags: ["Android", "Compose"] },
      { name: "Opt-in remote control", description: "OBS WebSocket-compatible and web remote controls, with documented TLS and authentication features.", tags: ["networking", "security"] },
    ],
    challenges: [
      { title: "Running OBS on mobile", problem: "Desktop-oriented native code must work within Android graphics and lifecycle constraints.", solution: "Cross-compiled libobs, a custom GLES compositor and native Android integration." },
      { title: "Unstable mobile networks", problem: "Live streaming and local recording have different reliability requirements.", solution: "Separate adaptive streaming bitrate from recording and support network reconnect." },
    ],
    metrics: {},
    security: ["Remote access is opt-in", "Authentication and TLS support are documented in the public repository", "Device-specific behavior remains subject to testing"],
    architecture: { engine: "libobs + custom OpenGL ES compositor", core: "Rust native engine", UI: "Jetpack Compose", transport: "RTMP / SRT", license: "GPL-2.0-or-later" },
  },
  {
    id: "ducking-company-profile",
    title: "Ducking Company Profile",
    subtitle: "Corporate Website with CMS",
    description:
      "Public-facing company profile and content management system for Ducking ID. Built with Laravel monolith — featuring a full CMS admin panel, blog/article system, dynamic service pages, marketing landing pages, SEO optimization with XML sitemaps, and bilingual support (ID/EN).",
    role: "Fullstack Engineer",
    duration: "Ongoing (since 2020)",
    status: "Production",
    color: "emerald",
    coverImage: "/ducking-id.png",
    coverImageAlt: "Landing page Ducking company profile",
    coverImageSize: { width: 1902, height: 867 },
    links: [
      { label: "Live Site", url: "https://ducking.id" },
    ],
    techStack: {
      Backend: [
        { name: "Laravel", category: "PHP Framework" },
        { name: "PHP", category: "Language" },
        { name: "MySQL", category: "Database" },
        { name: "Eloquent ORM", category: "ORM" },
      ],
      Frontend: [
        { name: "Blade Templates", category: "Templating" },
        { name: "Tailwind CSS", category: "CSS Framework" },
        { name: "JavaScript", category: "Interactivity" },
      ],
      "Content & delivery": [
        { name: "Search engine optimization", category: "SEO" },
        { name: "Media management", category: "Content Workflow" },
      ],
    },
    features: [
      {
        name: "CMS Admin Panel",
        description:
          "Full content management system with admin dashboard for managing all website content — articles, pages, services, FAQs, sliders, testimonials, promotions, and site settings.",
        tags: ["cms", "admin", "crud"],
      },
      {
        name: "Blog & Article System",
        description:
          "Article management with categories, tags, published/draft status, slug-based URLs, related articles, and category-filtered listing pages.",
        tags: ["blog", "content", "seo"],
      },
      {
        name: "Dynamic Service Pages",
        description:
          "Configurable service (layanan) pages with custom content, images, meta tags, and display ordering via admin panel.",
        tags: ["cms", "services", "content"],
      },
      {
        name: "Homepage CMS",
        description:
          "Fully configurable homepage — hero banner with customizable colors/CTA/promo code, slider carousel, testimonials, warehouse locations, reviews, and product recommendations.",
        tags: ["cms", "homepage", "dynamic"],
      },
      {
        name: "SEO & Sitemap",
        description:
          "Per-page meta tags (keywords, description), OpenGraph, TwitterCard, JSON-LD structured data, canonical URLs, and auto-generated XML sitemaps for pages and articles.",
        tags: ["seo", "sitemap", "structured-data"],
      },
      {
        name: "FAQ System",
        description:
          "Categorized FAQ with drag-and-drop ordering, managed through CMS admin panel.",
        tags: ["faq", "cms", "content"],
      },
      {
        name: "Media & Content Ordering",
        description:
          "Drag-and-drop position ordering for sliders, testimonials, FAQs, photos, reviews, and warehouses. File manager for media uploads with WebP thumbnail generation.",
        tags: ["media", "ux", "admin"],
      },
      {
        name: "Bilingual Support (ID/EN)",
        description:
          "Language switcher between Indonesian and English with session and cookie persistence.",
        tags: ["i18n", "localization"],
      },
      {
        name: "Dynamic CMS Pages",
        description:
          "Slug-based dynamic pages — about us, cargo info, import guide, transfer service — all editable from CMS admin.",
        tags: ["cms", "pages", "content"],
      },
    ],
    challenges: [
      {
        title: "Content Flexibility vs Structure",
        problem:
          "The website needs to support various content types (articles, services, FAQs, landing pages) each with different layouts, but all manageable from a single admin panel.",
        solution:
          "Dedicated models and admin CRUD for each content type with shared patterns — slug-based routing, position ordering, status toggles, and SEO fields. Reusable Blade components for consistent frontend rendering.",
      },
      {
        title: "Performance with Dynamic Content",
        problem:
          "Homepage loads data from multiple models (sliders, testimonials, warehouses, reviews, services, hero, popup) which could slow down response times.",
        solution:
          "Cache frequently accessed content and defer selected non-critical content to improve initial loading.",
      },
    ],
    metrics: {},
    security: [
      "Access-controlled publishing workflows",
      "Input and content validation",
      "Secure web delivery",
    ],
    architecture: {
      pattern: "Content-oriented server-rendered web application",
      rendering: "Reusable page templates",
      caching: "Cache frequently accessed content",
      contentManagement: "Structured, self-service content editing",
      seo: "Metadata, structured data and sitemap generation",
      disclosure: "Public website capabilities only; private administration and infrastructure configuration is withheld.",
    },
  },
  {
    id: "multi-tenant-landing-page",
    title: "Multi-Tenant Landing Page",
    subtitle: "Shared publishing workflow · Multiple brands",
    description:
      "Shared landing page publishing platform using WordPress and Elementor for three brands. I designed the publishing and web delivery workflow to let the SEO specialist create and manage pages independently, reducing dependence on developer availability.",
    role: "Fullstack Engineer",
    duration: "Ongoing",
    status: "Production",
    color: "amber",
    diagram: {
      label: "Publishing workflow",
      nodes: ["Brand content", "Shared publishing workflow", "Public landing pages"],
      caption: "Conceptual publishing workflow; not a hosting or network diagram.",
    },
    links: [
      { label: "Ducking Landing", url: "https://ducking.id/landing" },
    ],
    techStack: {
      CMS: [
        { name: "WordPress", category: "Content Management" },
        { name: "Elementor", category: "Page Builder" },
      ],
    },
    features: [
      {
        name: "Multi-Brand Publishing",
        description:
          "Support landing pages for three brands, each with its own content and branding, through a shared publishing workflow.",
        tags: ["multi-tenant", "wordpress", "efficiency"],
      },
      {
        name: "Self-Service for Non-Developers",
        description:
          "SEO specialist can create and publish new landing pages independently using Elementor — no developer involvement needed. Eliminates the bottleneck of waiting for developer availability.",
        tags: ["elementor", "self-service", "workflow"],
      },
      {
        name: "Web Delivery Integration",
        description:
          "Coordinate web delivery so each brand can publish content under its own public identity without exposing private routing configuration.",
        tags: ["web-delivery", "integration"],
      },
    ],
    challenges: [
      {
        title: "Developer Bottleneck on Landing Pages",
        problem:
          "New landing page requests kept getting delayed because the sole developer was occupied with core platform work. The SEO specialist had to wait for developer availability.",
        solution:
          "Set up WordPress and Elementor so the SEO specialist can create and update landing pages independently after engineering setup.",
      },
      {
        title: "Multi-Brand Publishing Consistency",
        problem:
          "Multiple brands need separate branding without repeating the same publishing workflow.",
        solution:
          "Standardize content publishing while preserving each brand’s public identity and independent content management.",
      },
    ],
    metrics: {
      "Brands Served": 3,
    },
    security: [
      "Secure web delivery",
      "Access-controlled publishing",
    ],
    architecture: {
      pattern: "Shared content publishing workflow",
      delivery: "Brand-specific public experience",
      disclosure: "Private hosting, topology, routing rules and proxy configuration are intentionally excluded.",
    },
  },
];
