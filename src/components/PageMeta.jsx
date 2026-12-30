import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pages, notFound, canonicalUrl } from "../seo";

// Keeps the tab title, description and canonical link right while the visitor
// moves between pages. The first load gets them from the prerendered HTML.
export default function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = pages[path];
    const { title, description } = page || notFound;

    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    if (page) {
      document
        .querySelector('link[rel="canonical"]')
        ?.setAttribute("href", canonicalUrl(path));
    }
  }, [pathname]);

  return null;
}
