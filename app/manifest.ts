import type { MetadataRoute } from "next";
import { personalInfo } from "@/data/portfolio-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: personalInfo.name,
    short_name: "Sarju",
    description: personalInfo.tagline,
    start_url: "/",
    display: "browser",
    background_color: "#d3e24b",
    theme_color: "#d3e24b",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/logo-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
