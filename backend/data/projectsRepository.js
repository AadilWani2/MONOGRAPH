const projects = [
  {
    id: "kinetix-01",
    index: "01",
    title: "KINETIX AUDIO",
    category: "Hardware & E-Commerce",
    year: "2026",
    client: "Kinetix Acoustics Berlin",
    role: "Creative Direction, WebGL & Full-Stack",
    summary:
      "Flagship spatial-audio headphone launch featuring scroll-scrubbed 3D acoustics visualization, tactile colorway morphing, and sub-second edge checkout.",
    metrics: [
      { label: "Conversion Lift", value: "+48%" },
      { label: "Frame Rate", value: "120 FPS" },
      { label: "Lighthouse", value: "99 / 100" }
    ],
    tags: ["React", "Three.js", "Motion", "Node.js"],
    accent: "#E11D48",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=85",
    liveUrl: "https://example.com"
  },
  {
    id: "aether-os",
    index: "02",
    title: "AETHER STUDIO",
    category: "AI SaaS Platform",
    year: "2026",
    client: "Aether Labs San Francisco",
    role: "Design System & Frontend Architecture",
    summary:
      "Real-time generative sound and visual workstation engineered with cursor-reactive bento telemetry, zero-latency waveform scrubbing, and modular timeline controls.",
    metrics: [
      { label: "Active Creators", value: "84K+" },
      { label: "INP Latency", value: "14ms" },
      { label: "Session Time", value: "38 min" }
    ],
    tags: ["React", "Tailwind CSS", "Web Audio", "Express"],
    accent: "#2563EB",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85",
    liveUrl: "https://example.com"
  },
  {
    id: "villa-horizon",
    index: "03",
    title: "VILLA HORIZON",
    category: "Architecture & Editorial",
    year: "2025",
    client: "Studio Nord Architects",
    role: "Interactive Lookbook & CMS",
    summary:
      "Digital exhibition for cliffside brutalist residences in Norway, utilizing depth-stacking spatial cards, fluid typography, and interactive daylight simulation.",
    metrics: [
      { label: "Awwwards Score", value: "8.74" },
      { label: "Avg. Dwell", value: "4m 12s" },
      { label: "Inquiries", value: "3.2x" }
    ],
    tags: ["Lenis", "Motion", "Editorial UI", "REST API"],
    accent: "#D97706",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    liveUrl: "https://example.com"
  },
  {
    id: "chronos-vault",
    index: "04",
    title: "CHRONOS HOROLOGY",
    category: "Luxury Retail",
    year: "2025",
    client: "Maison Chronos Geneva",
    role: "Full-Stack Engineering & Motion",
    summary:
      "Bespoke timepiece configurator and private collector portal pairing macro-photography reveals with encrypted provenance verification.",
    metrics: [
      { label: "Private Sales", value: "$4.2M" },
      { label: "Bounce Drop", value: "-41%" },
      { label: "Core Vitals", value: "Passed" }
    ],
    tags: ["React", "Motion", "PostgreSQL", "Security"],
    accent: "#059669",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=85",
    liveUrl: "https://example.com"
  }
];

const inquiries = [];

export const projectsRepository = {
  findAll: () => projects,
  findById: (id) => projects.find((project) => project.id === id) || null,
  saveInquiry: (inquiry) => {
    const record = {
      id: `INQ-${Date.now()}`,
      ...inquiry,
      createdAt: new Date().toISOString()
    };
    inquiries.push(record);
    return record;
  }
};