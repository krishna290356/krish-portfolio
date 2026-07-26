import { Download, Linkedin, Mail, MessageCircle } from "lucide-react";

export function ContactSection() {
  return (
    <>
      <section id="contact" className="scroll-mt-28 overflow-hidden bg-brand-surface py-20" aria-labelledby="contact-heading">
        <div className="relative mx-auto max-w-[1560px] px-5 text-center sm:px-8 lg:px-12">
          <div className="absolute left-1/2 top-0 h-72 w-[70%] -translate-x-1/2 bg-[radial-gradient(circle,rgba(37,99,235,0.24),transparent_62%)]" aria-hidden="true" />
          <div className="relative">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-brand-accent">LET&apos;S BUILD</p>
            <h2 id="contact-heading" className="mx-auto mt-4 max-w-4xl text-4xl font-black text-brand-text md:text-7xl">
              Have an idea worth building?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-brand-muted">
              I help turn ambitious ideas into polished, scalable digital products that are ready for real users.
            </p>
            <div className="mx-auto mt-9 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <ContactButton href="mailto:itskrishna93.dev@gmail.com" icon={Mail} label="Email Me" primary />
              <ContactButton
                href="https://www.linkedin.com/in/krishna-yadav-6387b7421"
                icon={Linkedin}
                label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              />
              <ContactButton
                href="https://wa.me/917411926913"
                icon={MessageCircle}
                label="Let's Chat"
                target="_blank"
                rel="noopener noreferrer"
              />
              <ContactButton
                href="/resume/Krishna_Yadav_Resume.pdf"
                icon={Download}
                label="Download Resume"
                download
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[rgba(148,163,184,0.16)] bg-brand-bg px-5 py-7 text-center text-sm text-brand-muted sm:px-8">
        <p>KRISH.DEV © 2026 Krishna. Built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Lucide.</p>
      </footer>
    </>
  );
}

type ContactButtonProps = {
  href: string;
  icon: typeof Mail;
  label: string;
  primary?: boolean;
  target?: string;
  rel?: string;
  download?: boolean;
};

function ContactButton({ href, icon: Icon, label, primary, target, rel, download }: ContactButtonProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      download={download}
      className={`group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-bold transition duration-[250ms] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
        primary
          ? "bg-brand-primary text-white shadow-glow hover:bg-brand-primaryHover hover:shadow-[0_0_32px_rgba(37,99,235,0.34)]"
          : "border border-[rgba(148,163,184,0.16)] bg-brand-hover/70 text-brand-text hover:border-brand-accent/45 hover:bg-brand-hover hover:shadow-[0_0_26px_rgba(34,211,238,0.12)]"
      }`}
    >
      <Icon className="h-4 w-4 transition-transform duration-[250ms] group-hover:translate-x-0.5" aria-hidden="true" />
      {label}
    </a>
  );
}
