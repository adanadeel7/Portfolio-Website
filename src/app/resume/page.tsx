import type { Metadata } from "next";
import ResumeContent from "./ResumeContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adanadeel.com";

export const metadata: Metadata = {
  title: "Resume & Credentials — Adan Adeel",
  description:
    "Curriculum Vitae and credentials of Adan Adeel, Computer Science undergraduate (Class of 2029) and Full-Stack Systems Engineer targeting Junior Full-Stack, AI Engineering, and DevOps roles.",
  alternates: {
    canonical: `${siteUrl}/resume`,
  },
  openGraph: {
    title: "Resume & Credentials — Adan Adeel",
    description:
      "Review credentials, education, core production projects, and technical skills of Adan Adeel.",
    url: `${siteUrl}/resume`,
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
      name: "Resume",
      item: `${siteUrl}/resume`,
    },
  ],
};

export default function ResumePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ResumeContent />
    </>
  );
}
