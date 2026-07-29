import { MetadataRoute } from "next";
import { treatments } from "@/lib/data/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.jadhavhospital.in";
  const staticRoutes = [
    "",
    "/about",
    "/doctor",
    "/ayurveda",
    "/facilities",
    "/treatments",
    "/gallery",
    "/contact",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const treatmentRoutes = treatments.map((t) => ({
    url: `${base}/treatments/${t.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...treatmentRoutes];
}
