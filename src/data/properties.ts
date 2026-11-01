import { cmsProperties } from "./content";

export interface Property {
  slug: string;
  title: string;
  location: string;
  price: string;
  beds: string;
  baths: string;
  area: string;
  status: string;
  type: string;
  featured: boolean;
  spotlight: boolean;
  image: { src: string; srcSet: string; alt: string };
}
export const properties: Record<string, Property> = Object.fromEntries(
  cmsProperties.map((item) => [
    item.slug,
    {
      slug: item.slug,
      title: item.title,
      location: `${item.address}, ${item.city}`,
      price: item.price,
      beds: item.bedrooms ? `${item.bedrooms} BD` : item.type,
      baths: item.bathrooms ? `${item.bathrooms} BA` : item.availability,
      area: item.area,
      status: item.availability,
      type: item.type,
      featured: item.featured,
      spotlight: item.spotlight,
      image: { src: item.image, srcSet: "", alt: item.title },
    },
  ]),
);
