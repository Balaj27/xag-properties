import raw from "./content.generated";

export type CmsProperty = {
  slug: string;
  title: string;
  address: string;
  city: string;
  area: string;
  type:
    "Retail" | "Office" | "Land" | "Industrial" | "Mixed Use" | "Residential";
  availability: "For Sale" | "For Lease";
  price: string;
  image: string;
  gallery: string[];
  brochureUrl?: string;
  brokerSlugs: string[];
  introduction: string;
  description: string[];
  highlights: string[];
  facts: { label: string; value: string }[];
  latitude: number | null;
  longitude: number | null;
  showOnMap: boolean;
  featured: boolean;
  spotlight: boolean;
  published: boolean;
  order: number;
  bedrooms?: string;
  bathrooms?: string;
  seoTitle?: string;
  seoDescription?: string;
};
export type CmsArticle = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  authorSlug: string;
  sections: { heading: string; paragraphs: string[]; points?: string[] }[];
  published: boolean;
  featured: boolean;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
};
export const cmsProperties = (raw.properties as CmsProperty[]).filter(
  (item) => item.published,
);
export const cmsArticles = (raw.articles as CmsArticle[]).filter(
  (item) => item.published,
);
