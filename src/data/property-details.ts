import { properties } from "./properties";
import { mapListings } from "./map-listings";
import { teamProfiles } from "./team-profiles";
import { getBrokerListings } from "./broker-listings";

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
  brochureUrl: string;
  brokerSlug: string;
  introduction: string;
  description: string[];
  highlights: string[];
  facts: { label: string; value: string }[];
};

// Preview descriptions, galleries and broker assignments. Replace with approved
// property copy and photography when the final inventory is supplied.
const commercialGallery = [
  "/assets/223bd09b2609b505.webp",
  "/assets/a5a4456c22d8899d.webp",
  "/assets/0e779c26d920adf5.webp",
];
const residentialGallery = [
  "/assets/34a8296b38457bf3.webp",
  "/assets/376725f6f467a26c.webp",
  "/assets/88de01a7fbfac8b7.webp",
];
const typeHighlights: Record<string, string[]> = {
  Retail: [
    "Space for your next concept",
    "Landlord and tenant representation",
    "Site selection support",
  ],
  Office: [
    "Room for a growing team",
    "Flexible business possibilities",
    "Guided leasing and acquisition",
  ],
  Land: [
    "Explore development potential",
    "Land acquisition guidance",
    "Due diligence coordination",
  ],
  Industrial: [
    "Space for business operations",
    "Industrial market insight",
    "Leasing strategy support",
  ],
  "Mixed Use": [
    "Multiple possibilities in one place",
    "Investment and leasing guidance",
    "A long-term perspective",
  ],
};

const commercialDetails: PropertyDetail[] = mapListings.map(
  (listing, index) => ({
    slug: listing.id,
    brochureUrl: "/brochures/property-brochure-placeholder.pdf",
    title: listing.title,
    address: `${listing.address}, ${listing.city}`,
    market: listing.city,
    area: listing.area,
    type: listing.type,
    availability: listing.availability,
    price: "Upon request",
    image: listing.image,
    gallery: [...new Set([listing.image, ...commercialGallery])],
    brokerSlug: teamProfiles[index % (teamProfiles.length - 1)].slug,
    introduction: `Your next opportunity starts with the right location. Explore ${listing.title}, a ${listing.type.toLowerCase()} property in ${listing.city}, with ${listing.area} available ${listing.availability === "For Lease" ? "for lease" : "for sale"}.`,
    description: [
      `Whether you are planning your next business location or evaluating a long-term investment, ${listing.title} offers an opportunity to explore what comes next. Our team can help you consider how the property's location, scale, and intended use align with your plans.`,
      "Connect with the listing broker for current availability, pricing, property information, and viewing arrangements. From the first conversation through the details of a transaction, XAG Properties brings local insight and a thoughtful approach to your next move.",
    ],
    highlights: typeHighlights[listing.type],
    facts: [
      { label: "Property type", value: listing.type },
      { label: "Availability", value: listing.availability },
      { label: "Available area", value: listing.area },
      { label: "Address", value: listing.address },
      { label: "Market", value: listing.city },
      {
        label:
          listing.availability === "For Lease" ? "Lease rate" : "Asking price",
        value: "Upon request",
      },
    ],
  }),
);

const existingDetails: PropertyDetail[] = Object.values(properties).map(
  (property) => ({
    slug: property.slug,
    brochureUrl: "/brochures/property-brochure-placeholder.pdf",
    title: property.title,
    address: `${property.title}, ${property.location}`,
    market: property.location,
    area: property.area,
    type: "Residential",
    availability: property.status,
    price: property.price,
    image: property.image.src,
    gallery: [...new Set([property.image.src, ...residentialGallery])],
    brokerSlug:
      teamProfiles.find((person) =>
        getBrokerListings(person.slug).some(
          (listing) => listing.slug === property.slug,
        ),
      )?.slug ?? teamProfiles[0].slug,
    introduction: `A place to imagine your next chapter. Discover ${property.title}, a ${property.beds.replace(" BD", "-bedroom")} property in ${property.location}, offering ${property.area} of space.`,
    description: [
      "Finding the right property starts with understanding how you want to live. Consider the setting, the space, and the possibilities, then explore the details with a team that takes the time to understand what matters to you.",
      "Our team is here to help you compare your options, arrange a viewing, and discuss the next steps. Get in touch for current property information and a closer look at this opportunity.",
    ],
    highlights: [
      "Space for your next chapter",
      "Personal guidance from your broker",
      "Viewings by appointment",
    ],
    facts: [
      { label: "Property type", value: "Residential" },
      { label: "Availability", value: property.status },
      { label: "Area", value: property.area },
      { label: "Bedrooms", value: property.beds.replace(" BD", "") },
      { label: "Bathrooms", value: property.baths.replace(" BA", "") },
      { label: "Asking price", value: property.price },
    ],
  }),
);

export const propertyDetails = [...commercialDetails, ...existingDetails];
export function getPropertyDetail(slug: string) {
  return propertyDetails.find((property) => property.slug === slug);
}
