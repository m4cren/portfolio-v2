import type { Metadata } from "next";

export const site = {
  name: "Rainier Reyes",
  fullName: "Marc Rainier Reyes",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://rainier-reyes.vercel.app").replace(/\/$/, ""),
  description: "Computer Engineering student and software developer. Building AI-enabled applications, embedded systems, electronics and connected devices.",
} as const;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, site.url);
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${site.name}`, description, url, type: "website", siteName: site.name },
    twitter: { card: "summary", title: `${title} | ${site.name}`, description },
  };
}
