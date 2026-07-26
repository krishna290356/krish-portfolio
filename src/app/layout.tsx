import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://krish.dev"),
  title: "KRISH.DEV | Krishna Developer Portfolio",
  description:
    "A premium developer portfolio for Krishna, featuring full-stack products, SaaS builds, AI experiments, and business platforms.",
  openGraph: {
    title: "KRISH.DEV | Krishna Developer Portfolio",
    description:
      "Explore Krishna's full-stack projects, SaaS platforms, AI tools, and business products in a polished developer showcase.",
    images: ["/og.png"]
  },
  twitter: {
    card: "summary_large_image",
    title: "KRISH.DEV | Krishna Developer Portfolio",
    description:
      "A premium portfolio for full-stack products, SaaS builds, and AI experiments.",
    images: ["/og.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
