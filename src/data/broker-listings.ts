import { cmsProperties } from "./content";
import { properties } from "./properties";
import type { team } from "./team";
export function getBrokerListings(slug: (typeof team)[number]["slug"]) {
  return cmsProperties
    .filter((item) => item.brokerSlugs.includes(slug))
    .map((item) => properties[item.slug]);
}
