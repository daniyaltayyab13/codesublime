import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://codesublime.com"),
  title: {
    default: "Code Sublime | Web, Mobile & Cloud Product Development",
    template: "%s | Code Sublime",
  },
  description:
    "Code Sublime designs and develops scalable web applications, mobile products, SaaS platforms, backend systems, and cloud solutions.",
  keywords: [
    "Software development company",
    "Next.js developer",
    "React developer",
    "Node.js developer",
    "Python developer",
    "Flutter developer",
  ],
  authors: [{ name: "Code Sublime" }],
  creator: "Code Sublime",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Code Sublime | Web, Mobile & Cloud Product Development",
    description: "Digital products built with clarity, craft, and dependable engineering.",
    siteName: "Code Sublime",
  },
  twitter: {
    card: "summary_large_image",
    title: "Code Sublime | Software Product Development",
    description: "Web, mobile, SaaS, and cloud products built for growth.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
