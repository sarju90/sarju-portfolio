import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { personalInfo } from "@/data/portfolio-data";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://sarju-portfolio.vercel.app"),
  alternates: { canonical: "/" },
  title: {
    default: `${personalInfo.name} | ${personalInfo.title}`,
    template: `%s | ${personalInfo.name}`,
  },
  description: `Senior AI-powered software development engineer in Rajkot, India, with ${personalInfo.experience} of experience building AI agents, web apps and React Native apps.`,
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
    description: `Senior AI-powered software development engineer in Rajkot, India, with ${personalInfo.experience} of experience building AI agents, web apps and React Native apps.`,
    siteName: `${personalInfo.name} Portfolio`,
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
    description: `Senior AI-powered software development engineer in Rajkot, India, with ${personalInfo.experience} of experience building AI agents, web apps and React Native apps.`,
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": personalInfo.name,
    "url": "https://sarju-portfolio.vercel.app",
    "image": "https://sarju-portfolio.vercel.app/profile.jpg",
    "sameAs": [
      personalInfo.github,
      personalInfo.linkedin,
    ],
    "jobTitle": "Software Development Engineer 2",
    "worksFor": {
      "@type": "Organization",
      "name": "Zignuts Technolab"
    },
    "description": personalInfo.bio,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Rajkot",
      "addressRegion": "Gujarat",
      "addressCountry": "India"
    },
    "email": personalInfo.email,
    "telephone": personalInfo.phone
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
