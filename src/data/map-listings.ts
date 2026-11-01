import { cmsProperties } from "./content";
import type { MapListing } from "./map-types";
export type { MapListing, ListingType } from "./map-types";
export { listingTypes } from "./map-types";

export const mapListings: MapListing[] = cmsProperties
  .filter(
    (item) =>
      item.showOnMap && item.latitude !== null && item.longitude !== null,
  )
  .map((item) => ({
    id: item.slug,
    title: item.title,
    address: item.address,
    city: item.city,
    area: item.area,
    type: item.type,
    availability: item.availability,
    image: item.image,
    coordinates: [item.latitude!, item.longitude!],
  }));
