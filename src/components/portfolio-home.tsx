"use client";

import { ContactSection } from "@/components/contact-section";
import BuildManifesto from "@/components/build-manifesto";
import DeveloperManifesto from "@/components/developer-manifesto";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { BuilderOS } from "@/components/builder-os";
import { SelectedProducts } from "@/components/selected-products";
import { SkillsRow } from "@/components/skills-row";
import { projects } from "@/data/projects";

export function PortfolioHome() {
  const featuredProject = projects[0];

  return (
    <main className="min-h-screen overflow-x-hidden bg-brand-bg text-brand-text">
      <Navbar />
      <Hero project={featuredProject} onMoreInfo={() => undefined} />

      <BuilderOS />
      <SelectedProducts />
      <SkillsRow />
      <BuildManifesto />
      <DeveloperManifesto />
      <ContactSection />
    </main>
  );
}
