import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { articles } from "@/data/articles";
import { team } from "@/data/team";
import { propertyDetails } from "@/data/property-details";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/properties",
    "/team",
    "/blog",
    "/contact",
    ...services.map((service) => `/services/${service.id}`),
    ...team.map((person) => `/team/${person.slug}`),
    ...articles.map((article) => `/blog/${article.slug}`),
    ...propertyDetails.map((property) => `/properties/${property.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
