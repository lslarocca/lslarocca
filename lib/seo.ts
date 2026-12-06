import type { Metadata } from "next";
import { site } from "./site";
import type { CaseEntry } from "./schema";

export const keywords = [
  "Lucas Larocca",
  "desenvolvedor full stack",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PHP",
  "WordPress Headless",
  "CNN Brasil",
  "São Paulo",
];

export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "pt_BR",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: site.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}

const person = {
  "@type": "Person",
  name: site.name,
  url: site.url,
  description: site.description,
  image: `${site.url}/og.png`,
  jobTitle: site.jobTitle,
  email: `mailto:${site.email}`,
  worksFor: { "@type": "Organization", name: site.company },
  hasOccupation: {
    "@type": "Occupation",
    name: site.jobTitle,
    occupationLocation: { "@type": "City", name: "São Paulo" },
    skills: "Next.js, React, TypeScript, Node.js, PHP, WordPress VIP",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location,
    addressCountry: "BR",
  },
  sameAs: [site.links.cv, site.links.linkedin, site.links.github],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "PHP",
    "WordPress Headless",
    "APIs REST",
    "Core Web Vitals",
    "Acessibilidade",
  ],
};

export const personLd = { "@context": "https://schema.org", ...person };

export const profilePageLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${site.url}/sobre/`,
  mainEntity: person,
};

export const contactPageLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${site.url}/contato/`,
  mainEntity: person,
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "pt-BR",
  description: site.description,
};

export function caseLd(item: CaseEntry) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title,
    description: item.summary,
    url: `${site.url}/projetos/${item.slug}/`,
    inLanguage: "pt-BR",
    keywords: item.stack.join(", "),
    author: { "@type": "Person", name: site.name, url: site.url },
    ...(item.links.live ? { sameAs: [item.links.live] } : {}),
  };
}

export function faqLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function itemListLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: `${site.url}${item.path}`,
    })),
  };
}
