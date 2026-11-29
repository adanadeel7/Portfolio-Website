import type { Metadata } from "next";
import WorkContent from "./WorkContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adanadeel.com";

export const metadata: Metadata = {
  title: "Engineering Projects & Systems",
  description:
    "Explore production projects engineered by Adan Adeel: HyperCode real-time collaborative workspace, Equinox billing SaaS, CraveReels video platform, EduPulse LMS, and Question Bank.",
  alternates: {
    canonical: `${siteUrl}/work`,
  },
  openGraph: {
    title: "Engineering Projects & Systems | Adan Adeel",
    description:
      "Production-proven software engineering projects built with WebSockets, Next.js, Node.js, and distributed databases.",
    url: `${siteUrl}/work`,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Work",
      item: `${siteUrl}/work`,
    },
  ],
};

export default function WorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <WorkContent />
    </>
  );
}
