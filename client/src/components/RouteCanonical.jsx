import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { industries, services } from "../data.js";

const SITE_ORIGIN = "https://mywebsitedesigner.us";

const publicPaths = new Set([
  "/",
  "/our-work",
  "/about",
  "/pricing",
  "/ai-readiness",
  "/industries",
  "/contact",
  "/privacy",
  "/terms",
  ...services.map(({ path }) => path),
  ...industries.flatMap(({ items }) =>
    items.filter((item) => typeof item === "object" && item.path).map(({ path }) => path),
  ),
]);

function ensureMeta(selector, attributes) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
    document.head.append(element);
  }

  return element;
}

export function RouteCanonical() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname.replace(/\/+$/, "").toLowerCase() || "/";
    const canonicalPath = normalizedPath === "/home" ? "/" : normalizedPath;
    const isPublicRoute = publicPaths.has(canonicalPath);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    const openGraphUrl = ensureMeta('meta[property="og:url"]', { property: "og:url" });
    const robots = document.head.querySelector('meta[name="robots"][data-route-canonical]');

    if (!isPublicRoute) {
      canonical?.remove();
      openGraphUrl.remove();
      const noindex = ensureMeta('meta[name="robots"][data-route-canonical]', {
        name: "robots",
        "data-route-canonical": "true",
      });
      noindex.setAttribute("content", "noindex, follow");
      return;
    }

    if (robots) robots.remove();

    const href = new URL(canonicalPath === "/" ? "/" : canonicalPath, SITE_ORIGIN).href;
    const link = canonical || document.createElement("link");
    link.setAttribute("rel", "canonical");
    link.setAttribute("href", href);
    if (!canonical) document.head.append(link);
    openGraphUrl.setAttribute("content", href);
  }, [pathname]);

  return null;
}
