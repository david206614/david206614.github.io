/**
 * Single source of truth for the CV content.
 * Edit this file to update personal info, projects, experience, education, and skills.
 * Empty optional arrays (such as experience or certifications) are hidden automatically.
 */
window.CV_DATA = {
  profile: {
    name: "Bryner David Zuñiga Valencia",
    headline: "Systems Engineering Student (7th Semester) | Full-Stack & Systems Developer",
    location: "Cali, Colombia",
    email: "davidzuva@gmail.com",
    github: {
      label: "github.com/david206614",
      url: "https://github.com/david206614",
    },
    // Optional fields — fill in when ready and they will appear automatically:
    linkedin: null, // Example: { label: "linkedin.com/in/your-handle", url: "https://linkedin.com/in/your-handle" }
    phone: null, // Example: "+57 300 000 0000"
    website: null, // Example: { label: "david206614.github.io", url: "https://david206614.github.io" }
  },

  summary:
    "Engineering student focused on building reliable, security-conscious web and desktop software. Experienced in full-stack TypeScript/React applications backed by PostgreSQL/Supabase, local-first encrypted desktop applications in Rust and Tauri, and from-scratch numerical computing in Python.",

  // Add internships, freelance work, or roles here:
  experience: [
    // {
    //   role: "Software Developer",
    //   company: "Company Name",
    //   period: "2026 — Present",
    //   location: "Cali, Colombia",
    //   bullets: [
    //     "Built and maintained ...",
    //   ],
    // },
  ],

  projects: [
    {
      name: "LocalVault",
      subtitle: "Local-First Encrypted Password Manager for Linux",
      period: "2026",
      url: "https://github.com/david206614/localvault",
      bullets: [
        "Engineered an offline desktop password manager with Rust and Tauri 2 using SQLCipher (AES-256) at-rest encryption and Argon2id key derivation.",
        "Implemented a zero-knowledge architecture with in-memory key zeroization on lock, non-leaking authentication errors, and async KDF execution to keep the UI responsive.",
        "Built a React + TypeScript frontend with live light/dark theming, English/Spanish i18n, and Arch Linux PKGBUILD distribution scripts.",
      ],
      stack: ["Rust", "Tauri 2", "SQLCipher", "Argon2id", "React", "TypeScript", "Vite"],
    },
    {
      name: "LogistiX (DropFlow)",
      subtitle: "Multitenant Last-Mile Logistics SaaS Platform",
      period: "2026",
      url: "https://github.com/david206614/LogistiX",
      bullets: [
        "Designed and developed a multitenant SaaS platform for dispatch management, QR shipping label generation, and last-mile delivery tracking.",
        "Applied Software Engineering III architectural practices, Agile/Scrum workflows, and microservice-oriented separation of concerns.",
      ],
      stack: ["Multitenant SaaS", "QR Tracking", "Microservices", "Scrum"],
    },
    {
      name: "Copy Camacho — Virtual Catalog",
      subtitle: "Mobile-First E-Commerce Catalog & WhatsApp Checkout",
      period: "2026",
      url: "https://github.com/david206614/Catalogo-copy-camacho",
      bullets: [
        "Built a responsive catalog for a local stationery business in Cali to streamline product discovery and eliminate manual inventory lookups.",
        "Implemented real-time search, category filtering, persistent local cart state, and structured WhatsApp order generation backed by Supabase (PostgreSQL + RLS).",
      ],
      stack: ["React 19", "TypeScript", "Tailwind CSS v4", "Supabase", "PostgreSQL"],
    },
    {
      name: "Wolbachia Biocontrol Simulation",
      subtitle: "Numerical Modeling of Aedes aegypti Population Dynamics",
      period: "2026",
      url: "https://github.com/david206614/wolbachia-biocontrol",
      bullets: [
        "Implemented numerical solvers from scratch in Python without black-box library solvers: Gaussian elimination with partial pivoting, 1D/2D Newton-Raphson, and analytical Jacobian eigenvalue stability analysis.",
        "Validated equilibrium points and phase portraits for bistable biological models against published research up to machine precision (~1e-14).",
      ],
      stack: ["Python", "Numerical Methods", "Linear Algebra", "Scientific Computing"],
    },
  ],

  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "JavaScript", "Rust", "Python", "SQL", "HTML5 / CSS3"],
    },
    {
      category: "Frontend & Desktop",
      items: ["React 19", "Tailwind CSS", "Vite", "Tauri 2", "Responsive Design", "i18n"],
    },
    {
      category: "Backend, Data & Security",
      items: ["Supabase", "PostgreSQL (RLS)", "SQLCipher (AES-256)", "Argon2id", "REST APIs"],
    },
    {
      category: "Engineering & Tooling",
      items: ["Git & GitHub", "GitHub Actions", "Linux (Arch)", "Vitest", "Scrum / Jira"],
    },
  ],

  education: [
    {
      degree: "B.S. in Systems Engineering — 7th Semester (In Progress)",
      institution: "Institución Universitaria Antonio José Camacho (UNIAJC) — Faculty of Engineering",
      period: "Cali, Colombia",
      details: "Relevant coursework: Software Engineering III, Numerical Methods, Databases.",
    },
  ],

  // Add certifications, workshops, or event participation here:
  certifications: [
    // {
    //   name: "Certification or Event Name",
    //   issuer: "Organization",
    //   date: "2026",
    // },
  ],

  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Intermediate / Working Proficiency" },
  ],

  footerNote: "Last updated: November 2026",
};
