export type ProjectStatus = "Live" | "In Development" | "Prototype" | "Shipped";

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  status: ProjectStatus;
  image: string;
  banner: string;
  techStack: string[];
  shortDescription: string;
  pitch: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string[];
  screenshots: string[];
  demoUrl: string;
  githubUrl: string;
};
