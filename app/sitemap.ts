import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://portfolio-ten-theta-52.vercel.app", lastModified: new Date() }];
}
