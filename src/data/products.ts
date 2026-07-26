import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "quotexa",
    number: "01",
    title: "Quotexa",
    category: "Vertical SaaS Platform",
    status: "In Development",
    description:
      "An interior estimation platform that converts site measurements into structured BOQs, professional quotations, and client-ready PDFs.",
    image: "/images/projects/quotexa.png",
    tech: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Supabase"],
    accent: "blue"
  },
  {
    id: "tradecatchr",
    number: "02",
    title: "TradeCatchr",
    category: "AI Trading Platform",
    status: "Prototype",
    description:
      "An AI-assisted market analysis platform built to explain signals, track performance, and support smarter decisions.",
    image: "/images/projects/tradecatchr.png",
    tech: ["Next.js", "Python", "FastAPI", "Supabase", "Recharts"],
    accent: "cyan"
  },
  {
    id: "jarvis",
    number: "03",
    title: "Jarvis",
    category: "AI Assistant",
    status: "Shipped",
    description:
      "An intelligent AI assistant that helps with tasks, automation, productivity, and structured workflows.",
    image: "/images/projects/jarvis.png",
    tech: ["Python", "FastAPI", "OpenAI", "PostgreSQL"],
    accent: "purple"
  },
  {
    id: "green-freight",
    number: "04",
    title: "Green Freight Carrier",
    category: "Business Platform",
    status: "Live",
    description:
      "A professional logistics platform designed to improve visibility, customer enquiries, and service discovery.",
    image: "/images/projects/green-freight.png",
    tech: ["React", "Tailwind CSS", "Forms", "SEO"],
    accent: "green"
  },
  {
    id: "discovery-interiors",
    number: "05",
    title: "Discovery Interiors",
    category: "Interior Business",
    status: "Shipped",
    description:
      "A premium interior-services platform showcasing projects, services, and a polished customer experience.",
    image: "/images/projects/discovery-interiors.png",
    tech: ["Next.js", "Tailwind CSS", "CMS", "SEO"],
    accent: "amber"
  }
];
