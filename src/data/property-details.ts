import { cmsProperties } from "./content";
export type PropertyDetail = {
  slug: string;
  title: string;
  address: string;
  market: string;
  area: string;
  type: string;
  availability: string;
  price: string;
  image: string;
  gallery: string[];
  brochureUrl?: string;
  brokerSlug: string;
  brokerSlugs: string[];
  introduction: string;
  description: string[];
  highlights: string[];
  facts: { label: string; value: string }[];
  seoTitle?: string;
  seoDescription?: string;
};
export const propertyDetails: PropertyDetail[] = cmsProperties.map((item) => ({
  ...item,
  address: `${item.address}, ${item.city}`,
  market: item.city,
  brokerSlug: item.brokerSlugs[0],
  gallery: item.gallery.length ? item.gallery : [item.image],
  facts: [
    { label: "Property type", value: item.type },
    { label: "Availability", value: item.availability },
    { label: "Area", value: item.area },
    { label: "Address", value: item.address },
    { label: "Market", value: item.city },
    {
      label: item.availability === "For Lease" ? "Lease rate" : "Asking price",
      value: item.price,
    },
    ...(item.bedrooms ? [{ label: "Bedrooms", value: item.bedrooms }] : []),
    ...(item.bathrooms ? [{ label: "Bathrooms", value: item.bathrooms }] : []),
    ...item.facts.filter(
      (fact) =>
        ![
          "property type",
          "availability",
          "area",
          "available area",
          "address",
          "market",
          "lease rate",
          "asking price",
          "bedrooms",
          "bathrooms",
        ].includes(fact.label.toLowerCase()),
    ),
  ],
}));
export function getPropertyDetail(slug: string) {
  return propertyDetails.find((item) => item.slug === slug);
}
