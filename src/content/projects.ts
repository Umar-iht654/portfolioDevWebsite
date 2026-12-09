import type { Project } from "./types";

/**
 * Projects in display order. The first project is the flagship and gets the
 * full-width feature treatment on the homepage.
 *
 * All content here is taken from the CV and each repository's README.
 */
export const projects: Project[] = [
  {
    slug: "statuswatch",
    title: "StatusWatch",
    tagline:
      "A production cloud monitoring platform for website and API uptime, latency and incidents.",
    summary:
      "Users register the websites and APIs they depend on. A background health checker in the Go API runs scheduled checks, classifies each service as Online, Slow or Down, opens and resolves incidents automatically, and emails alerts on failure and recovery. It is deployed on Oracle Cloud and publicly available.",
    context: "Personal project",
    credit: "Co-developed with Ateeq Ur Rehman",
    period: "Jul – Sep 2026",
    status: "Live",
    display: "featured",
    stack: [
      "Go",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Prometheus",
      "Grafana",
    ],
    techStack: [
      { area: "Backend", items: ["Go", "Gin", "GORM"] },
      {
        area: "Frontend",
        items: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts"],
      },
      { area: "Data", items: ["PostgreSQL"] },
      { area: "Auth", items: ["JWT", "Email verification"] },
      { area: "Observability", items: ["Prometheus", "Grafana"] },
      {
        area: "Infrastructure",
        items: [
          "Docker Compose",
          "GitHub Actions",
          "Oracle Cloud",
          "Caddy",
          "Cloudflare",
        ],
      },
    ],
    links: {
      live: "https://statuswatch.co.uk",
      github: "https://github.com/Umar-iht654/Cloud-Service-Monitoring-Dashboard",
    },
    preview: {
      src: "/projects/statuswatch/dashboard.png",
      alt: "StatusWatch service health dashboard showing online, slow and down counts, overall uptime and monitored services",
    },
    caseStudy: [
      {
        kind: "text",
        title: "Overview",
        body: [
          "StatusWatch is a full-stack monitoring platform for tracking the availability and performance of web services and APIs. Users add the services they want to monitor, and the platform runs health checks automatically, measures uptime and latency, raises downtime alerts, records incidents and produces reliability reports from a central dashboard.",
          "It was built as a production-style system rather than a demo: it runs on a cloud VM behind HTTPS, has its own CI pipeline, and monitors itself through Prometheus and Grafana.",
        ],
      },
      {
        kind: "gallery",
        title: "Screenshots",
        intro: "Taken from the deployed application.",
        images: [
          {
            src: "/projects/statuswatch/service-details.png",
            alt: "Service detail page for the StatusWatch API with uptime, average response, total and failed checks, a response-time chart against a slow threshold, and recent alerts",
            caption:
              "Service details: uptime, response-time history against the slow threshold, and recent alerts for a single service.",
            width: 1520,
            height: 1023,
          },
          {
            src: "/projects/statuswatch/reports.png",
            alt: "Monitoring reports page with 7-day and 30-day views, reliability highlights and daily uptime, response time and failed-check charts",
            caption:
              "Reports: 7- and 30-day reliability trends, with best-performing and most-at-risk services.",
            width: 1500,
            height: 1189,
          },
          {
            src: "/projects/statuswatch/alerts.png",
            alt: "Alert history page listing a critical downtime event for the StatusWatch API",
            caption:
              "Alert history: downtime transitions across all services, without duplicating repeated failed checks.",
            width: 1903,
            height: 822,
          },
          {
            src: "/projects/statuswatch/grafana-dashboard.png",
            alt: "Grafana dashboard showing backend target status, total requests, health checks, request rate by route and p95 durations",
            caption:
              "Grafana: Prometheus metrics from the Go backend, including request rates by route and p95 request and health-check durations.",
            width: 2146,
            height: 777,
          },
        ],
      },
      {
        kind: "list",
        title: "What I built",
        items: [
          "A Go/Gin backend with GORM and PostgreSQL that schedules health checks, detects failures, persists monitoring history and calculates uptime and performance metrics.",
          "JWT authentication, email verification and user-level data isolation so multiple users can securely manage their own services.",
          "DevOps tooling with Docker Compose, GitHub Actions CI/CD and Prometheus/Grafana observability for automated builds, testing and monitoring.",
          "Production deployment to Oracle Cloud Infrastructure behind Caddy and Cloudflare, with HTTPS, custom-domain routing and transactional email alerts.",
        ],
      },
      {
        kind: "definitions",
        title: "Features",
        items: [
          {
            term: "Health checks",
            detail:
              "Websites and APIs are checked at configurable intervals, recording HTTP status codes, response times, failures and timestamps.",
          },
          {
            term: "Status detection",
            detail: "Each service is classified as Online, Slow or Down.",
          },
          {
            term: "Incident management",
            detail:
              "An incident opens on the first failed check, tracks how long the outage lasts and resolves with a recovery email once the service is healthy. A per-service timeline shows downtime over the last 24 hours or 7 days.",
          },
          {
            term: "Alerts",
            detail:
              "Downtime alerts are created automatically and sent as email notifications.",
          },
          {
            term: "Reports",
            detail:
              "7-day and 30-day views of uptime, failures, latency and reliability trends.",
          },
          {
            term: "Cross-device verification",
            detail:
              "An account can be verified from a phone while sign-in completes automatically on the original browser.",
          },
        ],
      },
      {
        kind: "diagram",
        title: "Architecture",
        intro:
          "The whole stack runs on a single Oracle Cloud VM. Caddy is the only public entry point; everything else runs in a private Docker Compose network.",
        diagram: "statuswatch-architecture",
        steps: [
          "The browser requests statuswatch.co.uk over HTTPS. The domain is managed through Cloudflare, and TLS terminates at Caddy, which runs on the VM host as a systemd service.",
          "Caddy routes / to the frontend container: nginx serving the production React + Vite build.",
          "Caddy routes /api/* to the Go/Gin backend. The React app sends a JWT bearer token with each request, and protected routes only return data owned by the logged-in user.",
          "Inside the same Go process, a background health checker scans every 10 seconds for services that are due (60 s by default, 45 s minimum) and sends HTTP GET requests with a 10-second timeout, using a client that refuses private and loopback addresses.",
          "Each check result, incident change and alert is written to PostgreSQL in a single transaction via GORM. An aggregator rolls raw checks into hourly and daily summaries, and a retention cleaner deletes raw checks after a configurable window (14 days by default).",
          "Downtime, recovery and account-verification emails are sent over SMTP through Brevo. Alerts are sent asynchronously so the health-check loop is never blocked.",
          "Prometheus scrapes the backend's /metrics endpoint every 5 seconds (request rate and latency by route, health-check counts and durations), and provisioned Grafana dashboards query Prometheus.",
          "PostgreSQL and Prometheus are never published outside the Docker network. Grafana binds to 127.0.0.1 only, so an operator reaches it through an SSH tunnel.",
        ],
      },
      {
        kind: "flow",
        title: "Monitoring pipeline",
        flows: [
          {
            name: "From health check to dashboard",
            steps: [
              "Background health checker picks up a registered service",
              "HTTP request with latency measurement",
              "Online / Slow / Down classification",
              "Incident opened on failure, resolved on recovery",
              "Results persisted to PostgreSQL",
              "Dashboard, incidents, alerts and reports",
            ],
          },
        ],
      },
      {
        kind: "list",
        title: "Engineering highlights",
        items: [
          "Security: password hashing, protected routes, user-level data isolation, expiring verification tokens and rate-limited verification resends.",
          "Data retention: recent raw checks are kept for detailed analysis, while hourly and daily summaries keep long-term reliability data without the raw table growing indefinitely.",
          "CI: every change runs frontend linting and production builds, backend tests and builds, and Docker image builds for both services.",
          "Deployment: the full stack runs under Docker Compose on an Oracle Cloud VM, with PostgreSQL and Prometheus kept off the public network.",
        ],
      },
      {
        kind: "list",
        title: "What's next",
        items: [
          "A bounded worker pool and improved scheduling for large numbers of monitored services",
          "Distributed, queue-based monitoring workers",
          "Load and performance testing",
          "Public status pages and Slack or Discord notifications",
        ],
      },
    ],
  },
  {
    slug: "lecture-video-retrieval",
    title: "GenAI Lecture Video Retrieval",
    tagline:
      "Ask a question in plain English and get the relevant lecture clip, timestamped transcript evidence and a grounded AI answer.",
    summary:
      "My undergraduate dissertation. An end-to-end RAG system that transcribes lecture videos with Whisper, indexes transcript chunks in FAISS, and answers questions using only retrieved lecture content, linking each answer back to the exact moment in the video.",
    context: "BSc dissertation · University of Liverpool",
    period: "Oct 2025 – May 2026",
    status: "Completed",
    display: "row",
    outcome: "Overall A grade",
    stack: ["Python", "FastAPI", "React", "FAISS", "Whisper", "MongoDB", "OpenAI"],
    techStack: [
      { area: "Backend", items: ["Python", "FastAPI"] },
      { area: "Frontend", items: ["React", "JavaScript", "CSS"] },
      { area: "Retrieval", items: ["FAISS", "Sentence Transformers"] },
      { area: "Data", items: ["MongoDB"] },
      { area: "Speech", items: ["Whisper", "faster-whisper", "WebVTT"] },
      { area: "Generation", items: ["OpenAI API"] },
    ],
    links: {
      github: "https://github.com/Umar-iht654/GenAI-Driven-Video-Retrieval-System",
    },
    preview: { alt: "Lecture retrieval chat interface with timestamped clips" },
    caseStudy: [
      {
        kind: "text",
        title: "The problem",
        body: [
          "Lecture recording platforms usually rely on keyword search and manual scrubbing through the timeline, which makes it hard for students to find a specific explanation inside a long recording.",
          "This system lets students ask a question in plain English, for example “Explain the difference between supervised and unsupervised learning”, and returns the most relevant lecture segment with its transcript, a link to the right timestamp and a concise AI answer grounded in what the lecturer actually said.",
        ],
      },
      {
        kind: "flow",
        title: "How it works",
        flows: [
          {
            name: "Lecture ingestion",
            steps: [
              "Lecture video added to the watched folder",
              "Transcription with Whisper / faster-whisper",
              "WebVTT subtitle file parsed into timestamped segments",
              "Segments grouped into overlapping chunks",
              "Embeddings generated with sentence transformers",
              "Stored in MongoDB and indexed in FAISS",
            ],
          },
          {
            name: "Answering a question",
            steps: [
              "Question embedded",
              "FAISS vector search",
              "Matching chunks looked up in MongoDB",
              "Reranking and relevance filtering",
              "Answer and summary generated with OpenAI from retrieved context",
              "Answer, transcript evidence and timestamped clip returned",
            ],
          },
        ],
      },
      {
        kind: "diagram",
        title: "Architecture",
        intro:
          "A React frontend and a FastAPI backend, with two paths sharing the same stores: answering questions on the left, and ingesting lectures in a background thread on the right (read bottom to top).",
        diagram: "lecture-retrieval-architecture",
        steps: [
          "The React chat UI posts the question to /ask. In development, the Vite server proxies /ask and /videos to FastAPI.",
          "The question is embedded locally with the all-MiniLM-L6-v2 sentence transformer, and the in-memory FAISS index returns the 8 nearest transcript chunks by cosine similarity.",
          "FAISS stores only vectors, so each hit is mapped back to its transcript chunk in MongoDB to get the text, video ID and start and end times.",
          "Candidates are reranked by combining semantic similarity with keyword overlap, exact-phrase and definition-style signals. If the best match fails the relevance checks (rerank score, keyword overlap and a minimum cosine score), the API returns a no-match response without calling OpenAI.",
          "The top-ranked chunks (3 by default) become the only context in a prompt to gpt-4.1-mini, which returns an answer and a short summary.",
          "The response carries the answer, summary and each chunk's video ID and timestamps. The browser keeps chat history in localStorage.",
          "The video player loads the lecture from FastAPI's /videos static route, then seeks to the clip's start and pauses at its end.",
          "A watchdog observer watches the videos folder. It waits until a new or changed .mp4 has stopped growing, and an ingestion manifest skips videos that haven't changed.",
          "faster-whisper (medium) transcribes the video to WebVTT. The subtitles are parsed and merged into overlapping chunks (up to 35 s or 100 words), embedded, and written to MongoDB, replacing any earlier chunks for that video.",
          "The FAISS index is rebuilt from every stored embedding, the manifest is updated, and the search index is hot-reloaded behind a lock, so new lectures become searchable without restarting the server.",
        ],
      },
      {
        kind: "challenges",
        title: "Challenges solved",
        items: [
          {
            problem: "FAISS always returns a nearest match",
            solution:
              "Added heuristic reranking, relevance filtering and explicit no-match handling so weak or unrelated results are rejected instead of shown.",
          },
          {
            problem: "Subtitle segments were too short to carry meaning",
            solution:
              "Grouped segments into overlapping transcript chunks to preserve context across boundaries.",
          },
          {
            problem: "FAISS doesn't store transcript metadata",
            solution:
              "Used MongoDB alongside FAISS with a mapping between vector results and transcript documents.",
          },
          {
            problem: "Manual lecture processing didn't scale",
            solution:
              "Built automatic ingestion with file watching, file-stability checks, manifest tracking and deletion handling.",
          },
          {
            problem: "AI answers could be misleading without context",
            solution:
              "Used a RAG approach so answers are generated only from retrieved lecture transcript content.",
          },
        ],
      },
      {
        kind: "list",
        title: "Testing",
        intro:
          "Backend test scripts were written for each stage of the pipeline, alongside integration testing and user evaluation:",
        items: [
          "WebVTT parsing",
          "Transcript chunking",
          "Embedding generation",
          "FAISS search",
          "OpenAI integration",
          "RAG answer generation",
        ],
      },
      {
        kind: "text",
        title: "Outcome",
        body: [
          "The system met its main project requirements and the dissertation achieved an overall A grade. Natural next steps would be quantitative retrieval metrics (precision, recall, top-k accuracy), a learned cross-encoder reranker in place of heuristics, and filtering by module, lecture or topic.",
        ],
      },
    ],
  },
  {
    slug: "crm-system",
    title: "Customer Relationship Management System",
    tagline:
      "A full-stack CRM for small businesses to manage customers, contact history, follow-ups and their sales pipeline.",
    summary:
      "A project I'm currently building to replace the spreadsheets and scattered notes small businesses often rely on, centred on a relational data model, secure multi-user access and a maintainable REST API.",
    context: "Personal project",
    period: "Sep 2026 – Present",
    status: "In progress",
    display: "card",
    progressNote:
      "Currently in active development. There is no live demo yet, and this case study covers the work in progress and the planned scope rather than a finished product.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "Docker"],
    techStack: [
      { area: "Frontend", items: ["React", "Tailwind CSS", "Recharts"] },
      { area: "Backend", items: ["Node.js", "Express", "REST API"] },
      { area: "Data", items: ["PostgreSQL", "Prisma", "Supabase"] },
      { area: "Auth", items: ["JWT", "bcrypt"] },
      { area: "Infrastructure", items: ["Docker", "CI/CD"] },
    ],
    links: {
      github: "https://github.com/Umar-iht654/Customer-Relationship-Management-System",
    },
    preview: { alt: "CRM dashboard" },
    caseStudy: [
      {
        kind: "text",
        title: "The problem",
        body: [
          "Small businesses often manage customer details, conversations and follow-ups across spreadsheets, notes and messages. That makes it easy to lose track of leads, forget follow-ups and miss sales.",
          "This CRM gives them one place to manage customer relationships: add customers, record interactions, keep notes, schedule reminders and move each customer through a sales pipeline.",
        ],
      },
      {
        kind: "list",
        title: "What I'm building now",
        intro: "Current development work covers:",
        items: [
          "A React frontend and Node.js/Express REST API backed by PostgreSQL, Prisma ORM and Supabase cloud database hosting.",
          "Secure authentication, role-based access control and user-level data isolation for multi-user CRM data.",
          "Input validation, rate limiting, audit logging and consistent error handling.",
          "Docker containerisation and CI/CD workflows.",
        ],
      },
      {
        kind: "definitions",
        title: "Data model",
        intro:
          "A relational schema designed in Prisma, supporting CRUD operations and dashboard reporting:",
        items: [
          { term: "User", detail: "Account and login details." },
          { term: "Customer", detail: "Customer information and current pipeline stage." },
          { term: "Note", detail: "Notes linked to a customer." },
          { term: "ContactHistory", detail: "Calls, emails, meetings and messages." },
          { term: "Reminder", detail: "Follow-up tasks and due dates." },
        ],
      },
      {
        kind: "definitions",
        title: "Planned scope",
        items: [
          {
            term: "Customer profiles",
            detail: "Details, notes, reminders and contact history in one place.",
          },
          {
            term: "Sales pipeline",
            detail:
              "Stages from New Lead through Contacted, Interested and Proposal Sent to Won or Lost.",
          },
          {
            term: "Follow-ups",
            detail: "Scheduled reminders with upcoming and overdue tracking.",
          },
          {
            term: "Dashboard",
            detail:
              "Total customers, active leads, won customers, overdue follow-ups and recent activity.",
          },
          {
            term: "Search & filtering",
            detail: "Find customers by name, status or follow-up date.",
          },
        ],
      },
    ],
  },
  {
    slug: "flex",
    title: "FLEX",
    tagline:
      "A cross-platform fitness social app for finding training partners, joining activity groups and tracking progress.",
    summary:
      "A six-person university team project. FLEX (Fitness, Learn and Excel) combines goal tracking with social features: friends, public and private groups, real-time chat and recommendations based on location and shared interests.",
    context: "University team project",
    credit: "Team of 6",
    period: "Jan – May 2025",
    status: "Completed",
    display: "card",
    stack: ["React Native", "Expo", "FastAPI", "PostgreSQL", "WebSockets"],
    techStack: [
      { area: "Mobile", items: ["React Native", "Expo"] },
      { area: "Backend", items: ["Python", "FastAPI"] },
      { area: "Data", items: ["PostgreSQL"] },
      { area: "Real-time", items: ["WebSockets"] },
      { area: "External APIs", items: ["OpenWeather", "OpenCage", "Foursquare"] },
    ],
    links: { github: "https://github.com/Umar-iht654/FLEX" },
    preview: { alt: "FLEX mobile app screens" },
    caseStudy: [
      {
        kind: "text",
        title: "Overview",
        body: [
          "FLEX is a mobile-first social fitness application that combines goal tracking, community and real-time interaction to help people stay motivated. It was built by a team of six for a second-year group project, using React Native and Expo for Android and iOS, with a Python backend and PostgreSQL.",
        ],
      },
      {
        kind: "list",
        title: "My contributions",
        items: [
          "Developed and integrated authentication, user profiles, activity groups, friend recommendations and activity tracking.",
          "Worked across frontend/backend integration, database design, testing and debugging to deliver a working application.",
        ],
      },
      {
        kind: "definitions",
        title: "Features",
        items: [
          {
            term: "Profiles",
            detail: "Personal accounts with bios and fitness goals.",
          },
          {
            term: "Social",
            detail: "Add friends, create or join public and private groups, and chat in real time.",
          },
          {
            term: "Recommendations",
            detail:
              "Suggests users, groups and activities based on location, mutual friends and shared interests.",
          },
          {
            term: "Local data",
            detail:
              "OpenWeather, OpenCage and Foursquare integrations for nearby facilities and conditions.",
          },
          {
            term: "Tracking",
            detail: "Log workouts and visualise progress over time.",
          },
          {
            term: "Privacy",
            detail: "Encrypted passwords and secure handling of user data.",
          },
        ],
      },
      {
        kind: "text",
        title: "Team",
        body: [
          "Built with Siham Abdulkadir, Louis Selwood, Leon Kiunga, Basit Adedeji and Osaretin Ekhoragbon.",
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
