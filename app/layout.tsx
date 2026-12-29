import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { personalInfo, skills } from "@/data/portfolio-data";

const display = Anybody({
  variable: "--font-anybody",
  subsets: ["latin"],
  axes: ["wdth"],
});

const body = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#d3e24b",
};

const description = `${personalInfo.name} is a senior AI-powered software development engineer in India, building AI agents, web apps and React Native apps. ${personalInfo.experience} of experience.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://sarju-portfolio.vercel.app"),
  alternates: { canonical: "/" },
  title: {
    default: `${personalInfo.name} | ${personalInfo.title}`,
    template: `%s | ${personalInfo.name}`,
  },
  description,
  keywords: [
    "Sarju Dharsandiya",
    "Sarju",
    "Dharsandiya",
    "Sarju Zignuts",
    "Sarju Zignuts Technolab",
    "Sarju Rajkot",
    "Sarju Gujarat",
    "Sarju Developer",
    "Sarju Engineer",
    "Sarju Web Developer",
    "Zignuts Technolab",
    "Senior Software Development Engineer",
    "Senior AI Software Engineer",
    "AI Engineer",
    "Senior Full-Stack Engineer",
    "Senior Software Engineer",
    "AI-First Software Engineer",
    "React Native Developer",
    "Python Developer",
    "React Developer",
    "Next.js Developer",
    "Frontend Engineer",
    "Full Stack Developer",
    "Web Development",
    "JavaScript",
    "TypeScript",
    "Rajkot",
    "Gujarat",
    "India"
  ],
  authors: [{ name: personalInfo.name, url: "https://sarju-portfolio.vercel.app" }],
  creator: personalInfo.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sarju-portfolio.vercel.app",
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description,
    siteName: personalInfo.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${personalInfo.name} Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "j0RzvZJV8zHtaTGTG7_QTEAZqCg_auXpPvRFCFfPsTk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const person = {
    "@type": "Person",
    "@id": "https://sarju-portfolio.vercel.app/#person",
    "name": personalInfo.name,
    "url": "https://sarju-portfolio.vercel.app",
    "image": "https://sarju-portfolio.vercel.app/profile.jpg",
    "sameAs": [
      personalInfo.github,
      personalInfo.linkedin,
    ],
    "jobTitle": personalInfo.title,
    "knowsAbout": skills.map((s) => s.name),
    "worksFor": {
      "@type": "Organization",
      "name": "Zignuts Technolab"
    },
    description,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Rajkot",
      "addressRegion": "Gujarat",
      "addressCountry": "India"
    },
    "email": personalInfo.email,
    "telephone": personalInfo.phone
  };
  // The WebSite entry is where Google takes the site name shown above the title.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://sarju-portfolio.vercel.app/#website",
        "name": personalInfo.name,
        "alternateName": "Sarju",
        "url": "https://sarju-portfolio.vercel.app/",
        "publisher": { "@id": "https://sarju-portfolio.vercel.app/#person" },
      },
      person,
    ],
  };

  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body
        className="antialiased"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
