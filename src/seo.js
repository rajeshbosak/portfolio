// Titles and descriptions for search results and link previews.
// Used by scripts/prerender.js at build time and by PageMeta in the browser.
import profile from "./data/profile.json";
import certificates from "./data/certificates.json";

export const SITE_URL = "https://rajeshbosak.github.io/portfolio";

const NAME = profile.fullName;

// Every path here gets its own HTML file and a line in sitemap.xml.
// Add an entry when you add a route to App.jsx.
export const pages = {
  "/": {
    title: `${NAME} | Full Stack & Generative AI Engineer`,
    description: `${NAME} is a full stack engineer in Bengaluru, India with 7+ years of experience in React, Node.js, Python and Generative AI. See projects, skills and resume.`,
  },
  "/career": {
    title: `Career Path | ${NAME}`,
    description: `${NAME}'s career at Infosys since 2019, from low-code commerce platforms to microfrontends and leading a Generative AI platform.`,
  },
  "/skills": {
    title: `Skills & Certifications | ${NAME}`,
    description: `Technologies ${NAME} works with: React, Next.js, Angular, Node.js, Python, LangGraph, AWS and Azure, plus AWS and Infosys certifications.`,
  },
  "/projects": {
    title: `Projects: Generative AI, React & Microfrontends | ${NAME}`,
    description: `Projects by ${NAME}: a role-based Generative AI platform, LLM-powered COBOL to Java automation, an MCP server demo and a microfrontend storefront.`,
  },
  "/resume": {
    title: `Resume | ${NAME}, Full Stack Engineer`,
    description: `Download the resume of ${NAME}, a full stack software engineer with 7+ years of experience in React, Angular, Node.js, Python and Generative AI.`,
  },
  "/about": {
    title: `About & Contact | ${NAME}`,
    description: `About ${NAME}, a full stack and Generative AI engineer in Bengaluru, India, with links to LinkedIn, GitHub, LeetCode and email.`,
  },
};

export const notFound = {
  title: `Page not found | ${NAME}`,
  description: `This page does not exist on ${NAME}'s portfolio.`,
};

export const canonicalUrl = (path) => SITE_URL + path;

// schema.org data that tells search engines who this site is about.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: NAME,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: NAME,
      alternateName: ["Rajesh Raman", "Rajesh Bosak"],
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/profile.jpg`,
      jobTitle: "Specialist Programmer",
      description: profile.shortIntro,
      worksFor: { "@type": "Organization", name: "Infosys" },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "National Institute of Technology Silchar",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressCountry: "IN",
      },
      knowsAbout: [
        "React",
        "Next.js",
        "Angular",
        "TypeScript",
        "Node.js",
        "Python",
        "FastAPI",
        "Generative AI",
        "LangGraph",
        "Model Context Protocol",
        "Microfrontends",
        "AWS",
        "Microsoft Azure",
      ],
      hasCredential: certificates.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        recognizedBy: { "@type": "Organization", name: c.issuer },
        ...(c.link && { url: c.link }),
      })),
      sameAs: [
        profile.links.linkedin,
        profile.links.github,
        profile.links.leetcode,
      ],
    },
  ],
};
