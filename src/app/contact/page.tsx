import type { Metadata } from "next";
import ContactContent from "./ContactContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adanadeel.com";

export const metadata: Metadata = {
  title: "Contact Adan Adeel — Full-Stack & Systems Engineer",
  description:
    "Get in touch with Adan Adeel for Junior Full-Stack Developer, AI Engineering, and DevOps opportunities, internships, and engineering collaborations.",
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  openGraph: {
    title: "Contact Adan Adeel — Full-Stack & Systems Engineer",
    description:
      "Connect with Adan Adeel directly via email, GitHub, LinkedIn, or Twitter for engineering roles.",
    url: `${siteUrl}/contact`,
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
      name: "Contact",
      item: `${siteUrl}/contact`,
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactContent />
    </>
  );
}
