window.PORTFOLIO_PROJECTS = [
  {
    id: "quantum-workflow-orchestrator",
    title: "Quantum Workflow Orchestrator",
    category: "systems",
    categoryLabel: "Systems & Backend",
    year: "February 2025",
    summary:
      "Cloud-native orchestration platform for defining, scheduling, and executing reproducible multi-stage quantum computing workflows across distributed infrastructure.",
    metric: "Supports parallel containerized job execution with Kubernetes horizontal scaling and full experiment tracking.",
    stack: ["Python", "Django REST", "Qiskit", "Docker", "Kubernetes"],
    repoUrl: "https://github.com/AlhamAlham",
    liveUrl: "",
    problem:
      "Multi-stage quantum experiments—spanning circuit generation, transpilation, execution, and post-processing—are difficult to reproduce reliably when scripts and backends are run manually.",
    architecture: [
      "Implemented RESTful APIs with Django REST Framework to define, submit, and monitor multi-stage workflow pipelines.",
      "Integrated Qiskit simulators and backend abstractions so workloads remain portable across simulated and hardware targets.",
      "Containerized individual workflow stages with Docker and orchestrated parallel execution on Kubernetes for fault tolerance.",
      "Added structured workflow tracking and logging to benchmark runtime performance and ensure experiment reproducibility."
    ]
  },
  {
    id: "ai-security-camera",
    title: "AI-Powered Security Camera",
    category: "systems",
    categoryLabel: "Applied AI & Vision",
    year: "Aug 2024 – Jan 2025",
    summary:
      "Collaborative project with Lenovo developing an intelligent retail security camera system featuring customer pathway heat-mapping and loss-prevention analysis.",
    metric: "Generates spatial movement heat-maps from video streams and establishes a detection framework for store theft.",
    stack: ["Python", "TensorFlow", "KaiduAI"],
    repoUrl: "https://github.com/AlhamAlham",
    liveUrl: "",
    problem:
      "Traditional retail surveillance requires manual review and provides little spatial insight into store traffic patterns or anomalous behavior.",
    architecture: [
      "Collaborated with Lenovo engineers to design an intelligent camera workflow tailored for retail environments.",
      "Implemented Python computer-vision pipelines to aggregate trajectories into common customer pathway heat-maps.",
      "Developed a TensorFlow and KaiduAI-based analytical framework to flag potential in-store theft behaviors."
    ]
  },
  {
    id: "3d-portfolio",
    title: "Interactive 3D Portfolio Application",
    category: "fullstack",
    categoryLabel: "Full-Stack & Web",
    year: "June 2024",
    summary:
      "Full-stack interactive web application combining real-time 3D rendering, animated UI transitions, and serverless contact workflows.",
    metric: "Delivers real-time form submissions with automated email alerts and interactive 3D scenes in the browser.",
    stack: ["Three.js", "React", "Tailwind CSS", "Framer Motion", "EmailJS"],
    repoUrl: "https://github.com/AlhamAlham",
    liveUrl: "",
    problem:
      "Static portfolios rarely demonstrate real-time graphics programming and interactive frontend engineering in a single cohesive experience.",
    architecture: [
      "Built modular React views styled with Tailwind CSS and animated via Framer Motion.",
      "Rendered interactive 3D objects directly in the browser using Three.js.",
      "Integrated EmailJS for real-time contact form handling and email notifications without maintaining a separate mail server."
    ]
  },
  {
    id: "soliton-wave-simulation",
    title: "Waves in Motion: 1D Soliton & Nonlinear Simulation",
    category: "tooling",
    categoryLabel: "Computational Physics",
    year: "2026 (Proposed)",
    summary:
      "Hybrid Python and Fortran finite-difference time-domain solver studying soliton collisions, energy conservation, and phase shifts under nonlinear damping.",
    metric: "Accompanied by an undergraduate research proposal mentored by Dr. Costas Efthimiou at UCF.",
    stack: ["Fortran", "Python", "FDTD", "Veusz", "LaTeX"],
    repoUrl: "proposal.html",
    liveUrl: "proposal.html",
    problem:
      "Realistic nonlinear wave equations with damping—unlike idealized textbook linear wave equations—lack closed-form analytical solutions and require stable numerical simulation.",
    architecture: [
      "Applies von Neumann stability analysis and the Courant-Friedrichs-Lewy (CFL) condition to bound numerical error.",
      "Pairs high-speed Fortran grid time-stepping kernels with Python batch-runner and initialization scripts.",
      "Validates numerical solvers against exact Korteweg-de Vries (KdV) soliton solutions before analyzing damped collisions."
    ]
  }
];
