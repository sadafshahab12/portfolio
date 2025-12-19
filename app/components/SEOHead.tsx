"use client";

import React, { useEffect } from "react";
import { PERSONAL_INFO } from "../constants";

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalUrl?: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalUrl,
}) => {
  useEffect(() => {
    // Update Document Title
    const siteTitle = `${title} | ${PERSONAL_INFO.name}`;
    document.title = siteTitle;

    // Helper function to update or create meta tags
    const updateMeta = (
      name: string,
      content: string,
      attribute: "name" | "property" = "name"
    ) => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // Update Meta Tags
    updateMeta("description", description);
    updateMeta("og:title", siteTitle, "property");
    updateMeta("og:description", description, "property");

    // Update Canonical URL
    if (canonicalUrl) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonicalUrl);
    }

    // Update JSON-LD Schema
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: PERSONAL_INFO.name,
      jobTitle: "Full Stack Developer & Digital Marketing Executive",
      url: "https://sadafshahab.dev",
      sameAs: [
        PERSONAL_INFO.socials.linkedin,
        PERSONAL_INFO.socials.github,
        PERSONAL_INFO.socials.twitter,
      ],
      knowsAbout: [
        "Full Stack Development",
        "SEO",
        "Digital Marketing",
        "Teaching",
      ],
      description: description,
    };

    const SCRIPT_ID = "seo-schema-script";
    let script = document.getElementById(SCRIPT_ID);
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.setAttribute("type", "application/ld+json");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schemaData);
  }, [title, description, canonicalUrl]);

  return null;
};

export default SEOHead;
