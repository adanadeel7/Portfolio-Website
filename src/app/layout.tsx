import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import ThreeCursor from "@/components/ThreeCursor";
import TopLoadingBar from "@/components/TopLoadingBar";
import AmbientPlayer from "@/components/AmbientPlayer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adanadeel.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Adan Adeel — Full-Stack & Systems Engineer",
    template: "%s | Adan Adeel",
  },
  description:
    "Engineering portfolio of Adan Adeel, Full-Stack Developer & Systems Engineer specializing in real-time WebSockets, distributed architectures, high-performance web applications, and production SaaS.",
  keywords: [
    "Adan Adeel",
    "Full-Stack Developer",
    "Systems Engineer",
    "Software Engineer",
    "WebSockets",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "HyperCode",
    "Equinox",
  ],
  authors: [{ name: "Adan Adeel", url: siteUrl }],
  creator: "Adan Adeel",
  alternates: {
    canonical: "/",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Adan Adeel — Full-Stack & Systems Engineer",
    description:
      "Production-proven software engineer building real-time collaborative workspaces, SaaS platforms, and distributed systems.",
    siteName: "Adan Adeel Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Adan Adeel - Full-Stack & Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adan Adeel — Full-Stack & Systems Engineer",
    description:
      "Production-proven software engineer building real-time collaborative workspaces, SaaS platforms, and distributed systems.",
    creator: "@adancode",
  },
};

const jsonLdPerson = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Adan Adeel",
      jobTitle: "Full-Stack Developer & Systems Engineer",
      url: siteUrl,
      sameAs: [
        "https://github.com/adanadeel7",
        "https://linkedin.com/in/adanadeel",
        "https://x.com/adancode",
      ],
      description:
        "Computer Science undergraduate (Class of 2029) and Full-Stack Systems Engineer specializing in real-time WebSockets, distributed architectures, and production SaaS platforms.",
      knowsAbout: [
        "Full-Stack Development",
        "WebSockets",
        "Distributed Systems",
        "Operational Transformation",
        "Next.js",
        "React",
        "PostgreSQL",
        "Docker",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Adan Adeel Engineering Portfolio",
      description:
        "Official engineering portfolio, production project showcase, and credentials of Adan Adeel.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Why did Adan choose WebSockets for HyperCode instead of polling?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Adan chose WebSockets over HTTP polling for sub-10ms keystroke synchronization, zero HTTP header overhead per delta frame, and instant server-to-client broadcasting without continuous polling roundtrips.",
          },
        },
        {
          "@type": "Question",
          name: "Can Adan build an invoice SaaS with PDF export from scratch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Adan engineered and deployed Equinox from scratch, complete with automated client CRM workflows, line items, and dynamic server-side branded PDF invoice compilation.",
          },
        },
        {
          "@type": "Question",
          name: "How does Adan handle concurrency and conflict resolution in collaborative editors?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "HyperCode utilizes operational transformation principles where atomic insert, delete, and retain deltas are deterministically transformed across concurrent clients, keeping document state eventually consistent without race conditions.",
          },
        },
        {
          "@type": "Question",
          name: "Why should we hire Adan for an engineering internship?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Adan brings a proven track record of shipping 5 production applications, deep full-stack and systems fundamentals, rapid ramp-up ability, and high ownership from day one.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
      </head>
      <body className="antialiased selection:bg-zinc-800 selection:text-zinc-100 transition-colors duration-300">
        <TopLoadingBar />
        <ThemeProvider>
          <ThreeCursor />
          {children}
          <AmbientPlayer />
        </ThemeProvider>
      </body>
    </html>
  );
}
