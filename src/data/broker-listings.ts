import { properties } from "./properties";
import type { team } from "./team";

// Preview assignments using the existing sample inventory. Replace these slugs
// with each broker's actual listings when the final inventory is provided.
const brokerListingSlugs: Record<(typeof team)[number]["slug"], string[]> = {
  "nathaliah-naipaul": [
    "327-south-48th-lane",
    "205-west-86th-street",
    "47-bedford-avenue",
  ],
  "rick-gutierrez": [
    "240-east-74th-street",
    "12-wall-street",
    "15-central-park-west",
  ],
  "neha-abassi": [
    "47-bedford-avenue",
    "89-perry-street",
    "410-west-23rd-street",
  ],
  "reena-punjabi": [
    "205-west-86th-street",
    "240-east-74th-street",
    "89-perry-street",
  ],
  "anisa-shariff": [
    "12-wall-street",
    "15-central-park-west",
    "327-south-48th-lane",
  ],
  "joseph-aldana": [
    "410-west-23rd-street",
    "47-bedford-avenue",
    "240-east-74th-street",
  ],
};

export function getBrokerListings(slug: keyof typeof brokerListingSlugs) {
  return brokerListingSlugs[slug].map(
    (propertySlug) => properties[propertySlug],
  );
}
