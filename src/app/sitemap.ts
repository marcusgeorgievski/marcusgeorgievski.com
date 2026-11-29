import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://marcusgeorgievski.com", priority: 1 }];
}
