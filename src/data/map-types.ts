export type ListingType =
  "Retail" | "Office" | "Land" | "Industrial" | "Mixed Use" | "Residential";
export type MapListing = {
  id: string;
  title: string;
  address: string;
  city: string;
  area: string;
  type: ListingType;
  availability: "For Lease" | "For Sale";
  image: string;
  coordinates: [number, number];
};
export const listingTypes: ListingType[] = [
  "Retail",
  "Office",
  "Land",
  "Industrial",
  "Mixed Use",
  "Residential",
];
