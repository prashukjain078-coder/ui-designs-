export interface Project {
  id: string;
  number: string;
  title: string;
  tag: string;
  desc: string;
  color: string;
  gradient: string;
  themeColor: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  desc: string;
  details: string[];
}

export interface Stat {
  id: string;
  target: number;
  suffix: string;
  label: string;
}

export interface ProcessStep {
  id: string;
  number: string;
  phase: string;
  title: string;
  desc: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
}

export const PROJECTS: Project[] = [
  {
    id: "orbit",
    number: "01",
    title: "Orbit Capital",
    tag: "Brand Overhaul + Platform",
    desc: "A custom programmatic brand visual system and high-throughput dashboard experience engineered for a next-generation decentral finance protocol.",
    color: "#6030ff",
    gradient: "linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 100%)",
    themeColor: "#8e66ff"
  },
  {
    id: "aqua",
    number: "02",
    title: "Aqua Protocol",
    tag: "Spatial Intelligence",
    desc: "An interactive, WebGL-driven platform displaying marine topology and dynamic flow states for sovereign ecological monitoring assets.",
    color: "#00c8ff",
    gradient: "linear-gradient(135deg, #0a1218 0%, #0a1a28 100%)",
    themeColor: "#33d6ff"
  },
  {
    id: "ember",
    number: "03",
    title: "Ember Market",
    tag: "E-Commerce Architecture",
    desc: "Exotic digital luxury trade post centered around low-latency auction state tracking and responsive procedural materials visualization.",
    color: "#ff3030",
    gradient: "linear-gradient(135deg, #1a0a0a 0%, #2e0a0a 100%)",
    themeColor: "#ff5e5e"
  },
  {
    id: "aurum",
    number: "04",
    title: "Aurum System",
    tag: "Bioinformatics UI",
    desc: "A sensory-forward synthesis terminal mapping microfluidic biological sequences onto complex molecular constellation feeds.",
    color: "#ffb030",
    gradient: "linear-gradient(135deg, #181208 0%, #2e1e00 100%)",
    themeColor: "#ffc25c"
  },
  {
    id: "verdant",
    number: "05",
    title: "Verdant Core",
    tag: "Carbon Compute Node",
    desc: "Real-time ledger visualizing complex multi-datacenter kinetic offset structures and atmospheric energy tracking signals.",
    color: "#30ff80",
    gradient: "linear-gradient(135deg, #0d1a0a 0%, #1a2e0a 100%)",
    themeColor: "#5cff9e"
  }
];

export const SERVICES: Service[] = [
  {
    id: "identity",
    number: "01",
    title: "Identity Systems",
    desc: "Building memorable, fluid brand languages configured from first-principles of typographic geometry and generative palettes.",
    details: ["Visual Strategy", "Generative Brand Guidelines", "Typographic Design", "Iconography Vocabularies"]
  },
  {
    id: "experience",
    number: "02",
    title: "Experiential Engineering",
    desc: "Bespoke digital structures where responsive motion and semantic markup fuse into high-throughput web applications without compromise.",
    details: ["Creative Frontend Architecture", "Custom WebGL & Canvas Engines", "Performant Core Transitions", "High-Fidelity Prototyping"]
  },
  {
    id: "motion",
    number: "03",
    title: "Motion Systems",
    desc: "Crafting meaningful motion semantics, cinematic trailers, and microinteractions reinforcing interfaces' narrative depth.",
    details: ["Semantics Guidelines", "3D Kinetic Choreography", "Cinematic Sound Interfaces", "Lottie & Vector Motion"]
  },
  {
    id: "immersive",
    number: "04",
    title: "Immersive Mediums",
    desc: "Translating digital workflows into spatial models, dynamic virtual environments, and physical asset projections.",
    details: ["Spatial Web Computing", "Generative Synthetic Assets", "WebXR Ecosystems", "Atmospheric Layout Renderers"]
  }
];

export const STATS: Stat[] = [
  { id: "ships", target: 142, suffix: "+", label: "Custom Nodes Shipped" },
  { id: "retention", target: 98, suffix: "%", label: "Client Integration Alignment" },
  { id: "roi", target: 12, suffix: "x", label: "Average Audience Retention multiplier" },
  { id: "awards", target: 34, suffix: "🏆", label: "Design Direction Recognitions" }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "immersion",
    number: "01",
    phase: "02 WEEKS",
    title: "Sensory Immersion",
    desc: "We analyze structural context, business signals, and user pathways. Deep investigative dialogue and rapid style-boards build the conceptual platform."
  },
  {
    id: "architecture",
    number: "02",
    phase: "03 WEEKS",
    title: "Semantic Blueprinting",
    desc: "The core architecture is drawn. We design typography systems, custom mechanical behaviors, and spatial layouts, creating high-fidelity interactive proof-of-concepts."
  },
  {
    id: "synthesis",
    number: "03",
    phase: "05 WEEKS",
    title: "Synthesis & Build",
    desc: "Parallel tracks of production design and high-performance engineering. We write modular, flawless code, optimizing rendering pipelines and transition states."
  },
  {
    id: "evolution",
    number: "04",
    phase: "ONGOING",
    title: "Asymptotic Optimization",
    desc: "Deploying, monitoring, and dynamically adapting. We stay integrated to tune mechanical responses, ensuring the experience outlasts temporary trends."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    quote: "VOID revolutionized our operational interfaces. They delivered highly complex real-time charting structures that feel organic and fluid to interact with.",
    author: "Ariel Lund",
    role: "CEO · Orbit Capital",
    initials: "AL"
  },
  {
    id: "test-2",
    quote: "Working with VOID felt like peering into the next decade of spatial web layout. Their craftsmanship of kinetic typography and absolute pixel fidelity is unmatched.",
    author: "Mara Köhler",
    role: "CTO · Verdant Core",
    initials: "MK"
  },
  {
    id: "test-3",
    quote: "The computational identity they deployed for Aurum has become the definitive landmark of our communications. Investors are constantly inquiring about our interface team.",
    author: "James Park",
    role: "Director · Aurum System",
    initials: "JP"
  },
  {
    id: "test-4",
    quote: "A masterclass in velocity and conceptual precision. They converted ideas we had labeled 'technically impossible' into seamless daily features inside 8 weeks.",
    author: "Sofia Reyes",
    role: "VP Product · Aqua Protocol",
    initials: "SR"
  }
];

export const CAPABILITIES: string[] = [
  "Typography", "Generative Layouts", "Interactive Canvas", "GSAP Kinetics", "Scroll Semantics", 
  "WebGL Pipelines", "Audio Synthesis UI", "Vector Dynamics", "Spatial Interfaces", "Bento Structuring",
  "React 19 Hooks", "Adaptive Gravity Fields", "Precision Transitions", "Responsive Viewports", "Lenis Integration",
  "Design Systems", "Low-latency State Visuals", "Brand Overhauls", "Microinteractions", "Pixel Fidelity"
];
