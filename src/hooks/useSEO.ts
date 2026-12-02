"use client";

import { useEffect } from "react";

const setMeta = (attr: string, key: string, content?: string) => {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

type SEOProps = { title?: string; description?: string; image?: string };

// Sets document.title plus basic + Open Graph/Twitter meta tags per page.
// Call with a course/post-specific title+description on detail pages so
// each URL gets its own social-share preview.
export const useSEO = ({ title, description, image }: SEOProps) => {
  useEffect(() => {
    const fullTitle = title ? `${title} | AchieverPath` : "AchieverPath | Launch Your Tech Career";
    document.title = fullTitle;

    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    if (image) setMeta("property", "og:image", image);
    setMeta("property", "og:type", "website");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
  }, [title, description, image]);
};
