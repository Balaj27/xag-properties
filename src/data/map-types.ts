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
  coordinates: [number, number] | null;
};
export function hasValidCoordinates(
  listing: MapListing,
): listing is MapListing & { coordinates: [number, number] } {
  const coordinates: unknown = listing.coordinates;
  return (
    Array.isArray(coordinates) &&
    coordinates.length === 2 &&
    typeof coordinates[0] === "number" &&
    typeof coordinates[1] === "number" &&
    Number.isFinite(coordinates[0]) &&
    Number.isFinite(coordinates[1]) &&
    Math.abs(coordinates[0]) <= 90 &&
    Math.abs(coordinates[1]) <= 180
  );
}
export const listingTypes: ListingType[] = [
  "Retail",
  "Office",
  "Land",
  "Industrial",
  "Mixed Use",
  "Residential",
];
