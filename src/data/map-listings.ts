export type ListingType =
  "Retail" | "Office" | "Land" | "Industrial" | "Mixed Use";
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

// Preview inventory and approximate coordinates; replace with approved listings.
export const mapListings: MapListing[] = [
  {
    id: "richmond-retail-center",
    title: "Richmond Retail Center",
    address: "6100 FM 359",
    city: "Richmond, TX",
    area: "2,400 SF",
    type: "Retail",
    availability: "For Lease",
    image: "/assets/6999797bcbe26172.webp",
    coordinates: [29.647, -95.771],
  },
  {
    id: "katy-business-park",
    title: "Katy Business Park",
    address: "22000 Kingsland Boulevard",
    city: "Katy, TX",
    area: "8,500 SF",
    type: "Office",
    availability: "For Lease",
    image: "/assets/223bd09b2609b505.webp",
    coordinates: [29.774, -95.756],
  },
  {
    id: "magnolia-development-site",
    title: "Magnolia Development Site",
    address: "14800 FM 1488",
    city: "Magnolia, TX",
    area: "12.5 AC",
    type: "Land",
    availability: "For Sale",
    image: "/assets/brand/2.png",
    coordinates: [30.221, -95.751],
  },
  {
    id: "heights-marketplace",
    title: "Heights Marketplace",
    address: "1800 North Shepherd Drive",
    city: "Houston, TX",
    area: "3,200 SF",
    type: "Retail",
    availability: "For Lease",
    image: "/assets/a5a4456c22d8899d.webp",
    coordinates: [29.802, -95.41],
  },
  {
    id: "sugar-land-offices",
    title: "Sugar Land Offices",
    address: "1600 Highway 6",
    city: "Sugar Land, TX",
    area: "5,600 SF",
    type: "Office",
    availability: "For Sale",
    image: "/assets/223bd09b2609b505.webp",
    coordinates: [29.607, -95.631],
  },
  {
    id: "northwest-logistics",
    title: "Northwest Logistics Center",
    address: "9200 Fairbanks North Houston Road",
    city: "Houston, TX",
    area: "24,000 SF",
    type: "Industrial",
    availability: "For Lease",
    image: "/assets/6999797bcbe26172.webp",
    coordinates: [29.907, -95.525],
  },
  {
    id: "cypress-crossing",
    title: "Cypress Crossing",
    address: "12500 Barker Cypress Road",
    city: "Cypress, TX",
    area: "18,200 SF",
    type: "Mixed Use",
    availability: "For Sale",
    image: "/assets/0e779c26d920adf5.webp",
    coordinates: [29.954, -95.674],
  },
  {
    id: "pearland-land",
    title: "Pearland Commercial Land",
    address: "3200 Broadway Street",
    city: "Pearland, TX",
    area: "4.8 AC",
    type: "Land",
    availability: "For Sale",
    image: "/assets/brand/2.png",
    coordinates: [29.559, -95.276],
  },
];

export const listingTypes: ListingType[] = [
  "Retail",
  "Office",
  "Land",
  "Industrial",
  "Mixed Use",
];
