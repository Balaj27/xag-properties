import { PropertyExplorer } from "./property-explorer";
import { mapListings } from "@/data/map-listings";

export function Content() {
  return <PropertyExplorer initialListings={mapListings} />;
}
