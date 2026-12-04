/**
 * CUSTOMIZE: Add, edit, or reorder your projects below.
 * Categories supported by the filter bar: "systems" | "fullstack" | "tooling"
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "pulse-log-indexer",
    title: "Pulse — Edge Telemetry & Log Indexer",
    category: "systems",
    categoryLabel: "Systems & Backend",
    year: "2026",
    summary:
      "Lightweight log ingestion pipeline and inverted-index search engine written in Go, designed for low-memory edge nodes.",
    metric: "Processes 45,000 log lines/sec on a single 512MB container with sub-40ms query latency.",
    stack: ["Go", "BoltDB", "gRPC", "Docker"],
    repoUrl: "https://github.com/yourusername/pulse-log-indexer",
    liveUrl: "",
    problem:
      "Traditional observability stacks are too heavy for small single-node deployments and student lab VMs.",
    architecture: [
      "Implemented a segmented write-ahead log (WAL) with background compaction to bound disk usage.",
      "Built a custom inverted token index over structured JSON log fields with roaring-style posting lists.",
      "Exposed a streaming gRPC tail endpoint and a minimal HTTP query API."
    ]
  },
  {
    id: "campus-study-commons",
    title: "StudyCommons — Collaborative Course Hub",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    year: "2026",
    summary:
      "Full-stack web app for university study groups to share annotated notes, schedule review sessions, and track syllabus milestones.",
    metric: "Adopted by 180+ students across 4 computer science courses during spring pilot.",
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Prisma"],
    repoUrl: "https://github.com/yourusername/study-commons",
    liveUrl: "https://yourusername.github.io/study-commons",
    problem:
      "Course resources and review schedules were scattered across group chats, PDFs, and shared drives.",
    architecture: [
      "Designed normalized PostgreSQL schemas with row-level permission checks for course workspaces.",
      "Added optimistic UI updates and keyboard-first navigation for fast note tagging.",
      "Automated end-to-end smoke checks in GitHub Actions on every pull request."
    ]
  },
  {
    id: "diffcheck-cli",
    title: "DiffCheck — API Schema Regression CLI",
    category: "tooling",
    categoryLabel: "Developer Tools",
    year: "2025",
    summary:
      "Command-line linter that compares OpenAPI specifications across git commits and flags breaking contract changes in CI.",
    metric: "Catches 14 breaking change patterns including narrowed enums, removed fields, and type shifts.",
    stack: ["Python", "Click", "OpenAPI 3.1", "Pytest"],
    repoUrl: "https://github.com/yourusername/diffcheck-cli",
    liveUrl: "",
    problem:
      "Silent backend response changes frequently broke frontend clients before integration tests ran.",
    architecture: [
      "Normalized OpenAPI YAML/JSON trees into deterministic ASTs before structural diffing.",
      "Supported dual output modes: colorized terminal reports for humans and SARIF/JSON for GitHub PR annotations.",
      "Packaged as a zero-config GitHub Action and pipx-installable CLI."
    ]
  },
  {
    id: "kv-raft-sim",
    title: "RaftLab — Consensus Visualizer & KV Store",
    category: "systems",
    categoryLabel: "Systems & Backend",
    year: "2025",
    summary:
      "Educational implementation of the Raft consensus protocol paired with an interactive browser timeline to inspect leader elections and network partitions.",
    metric: "Simulates 5-node clusters with deterministic fault injection and packet drop replay.",
    stack: ["Go", "WebSockets", "Vanilla JS", "HTML5 Canvas"],
    repoUrl: "https://github.com/yourusername/raft-lab",
    liveUrl: "https://yourusername.github.io/raft-lab",
    problem:
      "Distributed consensus edge cases like split votes and stale leaders are hard to reason about from logs alone.",
    architecture: [
      "Separated deterministic state-machine transitions from network transport for reproducible unit tests.",
      "Streamed state snapshots over WebSockets to render term changes and commit indices in real time.",
      "Added preset partition scenarios for teaching distributed systems labs."
    ]
  }
];
