"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" }
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.12, 0.35, 0.6] }
    );

    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-[rgba(148,163,184,0.16)] bg-brand-bg/88 shadow-[0_16px_44px_rgba(1,10,28,0.5)] backdrop-blur-md"
          : "border-b border-[rgba(148,163,184,0.16)] bg-brand-bg/72 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1500px] items-center gap-7 px-5 sm:px-8 lg:px-12" aria-label="Primary navigation">
        <a
          href="#home"
          className="rounded-sm text-2xl font-black tracking-normal text-brand-text outline-none transition hover:text-brand-accent focus-visible:ring-2 focus-visible:ring-brand-accent"
          aria-label="KRISH.DEV home"
        >
          KRISH.DEV
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-sm text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                activeSection === link.id ? "text-brand-accent" : "text-brand-muted hover:text-brand-text"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
