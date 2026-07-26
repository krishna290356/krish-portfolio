import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "quotexa",
    title: "Quotexa",
    category: "Vertical SaaS",
    year: "2026",
    status: "In Development",
    image: "/images/quotexa-thumb.png",
    banner: "/images/quotexa-banner.png",
    techStack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
    shortDescription: "Interior estimation OS for measurements, BOQs, quotations, and PDFs.",
    pitch: "The Operating System for Interior Estimation",
    overview:
      "Quotexa turns raw site measurements into structured estimates, professional quotations, and client-ready documents for interior businesses.",
    problem:
      "Interior teams often manage measurements, pricing, revisions, and PDFs across spreadsheets, chats, and scattered files.",
    solution:
      "A focused SaaS workflow keeps project data, BOQ logic, pricing, quotation generation, and document output in one production-grade workspace.",
    features: [
      "Measurement-to-BOQ conversion",
      "Quotation versioning",
      "Client-ready PDF generation",
      "Project dashboards",
      "Reusable pricing structures"
    ],
    challenges: [
      "Structured messy real-world measurement inputs",
      "Kept PDF output predictable across quotation changes",
      "Designed workflows for repeat business use"
    ],
    screenshots: ["/images/quotexa-shot-1.png", "/images/quotexa-shot-2.png"],
    demoUrl: "#contact",
    githubUrl: "https://github.com/"
  },
  {
    id: "tradecatchr",
    title: "TradeCatchr",
    category: "AI Trading Tool",
    year: "2026",
    status: "Prototype",
    image: "/images/tradecatchr-thumb.png",
    banner: "/images/tradecatchr-banner.png",
    techStack: ["Python", "FastAPI", "AI Agents", "Charts"],
    shortDescription: "Market intelligence workspace with technical signals and decision support.",
    pitch: "AI-assisted trading research without the spreadsheet chaos.",
    overview:
      "TradeCatchr explores market data, technical signals, and explainable decision layers for faster research workflows.",
    problem: "Traders need fast context, but signal research often gets fragmented across tools.",
    solution: "A focused backend pipeline combines indicators, scoring, explanations, and risk-aware summaries.",
    features: ["Signal scoring", "Explainable summaries", "Risk context", "Synthetic validation"],
    challenges: ["Separated confidence from technical score", "Hardened fallback behavior"],
    screenshots: ["/images/tradecatchr-thumb.png", "/images/tradecatchr-banner.png"],
    demoUrl: "#contact",
    githubUrl: "https://github.com/"
  },
  {
    id: "novachat",
    title: "NovaChat AI",
    category: "AI Assistant",
    year: "2026",
    status: "Shipped",
    image: "/images/novachat-thumb.png",
    banner: "/images/novachat-banner.png",
    techStack: ["Flask", "SQLite", "Groq", "JavaScript"],
    shortDescription: "Auth-ready AI chat app with saved conversations and exports.",
    pitch: "A lightweight AI workspace for persistent conversations.",
    overview:
      "NovaChat AI combines login, chat history, dashboard views, and export flows in a simple Flask stack.",
    problem: "Basic AI demos rarely preserve real user workflows such as history and exports.",
    solution: "SQLite-backed persistence and route-level validation make the assistant usable beyond a demo.",
    features: ["Login and registration", "Saved chats", "Dashboard", "Export flow"],
    challenges: ["Kept auth flows testable", "Lazy-loaded external AI clients"],
    screenshots: ["/images/novachat-thumb.png", "/images/novachat-banner.png"],
    demoUrl: "#contact",
    githubUrl: "https://github.com/"
  },
  {
    id: "green-freight",
    title: "Green Freight Carrier",
    category: "Business Platform",
    year: "2025",
    status: "Live",
    image: "/images/green-freight-thumb.png",
    banner: "/images/green-freight-banner.png",
    techStack: ["React", "Tailwind CSS", "Automation", "Forms"],
    shortDescription: "Operational web presence for logistics and lead generation.",
    pitch: "A clean business platform for logistics visibility.",
    overview:
      "Green Freight Carrier packages logistics services into a credible web experience with clear conversion paths.",
    problem: "Service businesses need clarity, trust, and simple inquiry flows.",
    solution: "A focused interface presents services, proof points, and contact paths without extra friction.",
    features: ["Service pages", "Lead capture", "Responsive UI", "Business copy"],
    challenges: ["Balanced credibility and speed", "Kept user paths direct"],
    screenshots: ["/images/green-freight-thumb.png", "/images/green-freight-banner.png"],
    demoUrl: "#contact",
    githubUrl: "https://github.com/"
  },
  {
    id: "discovery-interiors",
    title: "Discovery Interiors",
    category: "Interior Business",
    year: "2025",
    status: "Shipped",
    image: "/images/discovery-interiors-thumb.png",
    banner: "/images/discovery-interiors-banner.png",
    techStack: ["Next.js", "Design Systems", "SEO", "Forms"],
    shortDescription: "Premium interior services website with polished project storytelling.",
    pitch: "A visual web presence for real interior customers.",
    overview:
      "Discovery Interiors uses strong presentation, service clarity, and responsive layouts for an interior design business.",
    problem: "Interior brands need to make work quality visible and inquiries effortless.",
    solution: "A refined site structure highlights services, trust signals, and client action points.",
    features: ["Project storytelling", "Inquiry flow", "Responsive sections", "SEO-ready content"],
    challenges: ["Kept presentation premium", "Maintained fast page weight"],
    screenshots: ["/images/discovery-interiors-thumb.png", "/images/discovery-interiors-banner.png"],
    demoUrl: "#contact",
    githubUrl: "https://github.com/"
  },
  {
    id: "three-d-portfolio",
    title: "3D Developer Portfolio",
    category: "Creative Portfolio",
    year: "2025",
    status: "Prototype",
    image: "/images/three-d-portfolio-thumb.png",
    banner: "/images/three-d-portfolio-banner.png",
    techStack: ["React", "Motion", "CSS", "Product Design"],
    shortDescription: "Interactive portfolio experiments focused on product-like presentation.",
    pitch: "A cinematic portfolio concept with a product-first visual system.",
    overview:
      "A portfolio exploration focused on premium presentation, motion, and memorable project framing.",
    problem: "Developer portfolios can feel generic and disconnected from product quality.",
    solution: "A cinematic interface makes projects feel like shipped products rather than static links.",
    features: ["Premium hero", "Animated sections", "Project storytelling", "Responsive layouts"],
    challenges: ["Kept visuals readable", "Avoided heavy effects for the current build"],
    screenshots: ["/images/three-d-portfolio-thumb.png", "/images/three-d-portfolio-banner.png"],
    demoUrl: "#contact",
    githubUrl: "https://github.com/"
  }
];
