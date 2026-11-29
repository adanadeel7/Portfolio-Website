import type { Metadata } from "next";
import AboutContent from "./AboutContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adanadeel.com";

export const metadata: Metadata = {
  title: "About Adan Adeel — Full-Stack & Systems Engineer",
  description:
    "Author biography, credentials, and background of Adan Adeel, Computer Science undergraduate and Full-Stack Systems Engineer specializing in real-time WebSockets and production SaaS platforms.",
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    title: "About Adan Adeel — Full-Stack & Systems Engineer",
    description:
      "Learn about Adan Adeel's engineering experience, production applications, and distributed systems background.",
    url: `${siteUrl}/about`,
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
      name: "About",
      item: `${siteUrl}/about`,
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutContent />
    </>
  );
}
