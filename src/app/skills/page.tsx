import type { Metadata } from "next";
import SkillsContent from "./SkillsContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adanadeel.com";

export const metadata: Metadata = {
  title: "Technical Stack & Skills",
  description:
    "Comprehensive technical skills of Adan Adeel: React, Next.js, Node.js, Express, WebSockets, PostgreSQL, MongoDB, Docker, Python, and distributed systems architecture.",
  alternates: {
    canonical: `${siteUrl}/skills`,
  },
  openGraph: {
    title: "Technical Stack & Skills | Adan Adeel",
    description:
      "Core technologies and engineering proficiencies across frontend, backend, databases, and DevOps.",
    url: `${siteUrl}/skills`,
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
      name: "Skills",
      item: `${siteUrl}/skills`,
    },
  ],
};

export default function SkillsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SkillsContent />
    </>
  );
}
