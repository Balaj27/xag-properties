export const services = [
  {
    id: "land",
    label: "Land",
    title: "Land",
    description:
      "XAG Properties represents buyers and sellers of land across Houston and Southeast Texas. From development sites to long-term holdings, we help clients assess location, access, surrounding growth, and market positioning. Whether you are acquiring a site or bringing land to market, our team guides the process from the first conversation through due diligence and closing.",
    image: "/assets/pexels/development-site.webp",
    imageAlt: "Aerial view of open land and a development site",
    action: "Discuss Your Land Needs",
  },
  {
    id: "commercial-leasing",
    label: "Commercial Leasing",
    title: "Commercial Leasing",
    description:
      "XAG Properties represents landlords in leasing commercial space. We build a leasing strategy around your property's location, available space, and target tenant mix, then connect with prospective tenants and brokers. From marketing and tours to negotiating lease terms, we help owners position their properties for lasting occupancy.",
    image: "/assets/pexels/retail-store-entrance.webp",
    imageAlt: "Commercial storefront with glass entrance doors",
    action: "Lease Your Property",
  },
  {
    id: "site-selection-tenant-advisory",
    label: "Site Selection & Tenant Advisory",
    title: "Site Selection & Tenant Advisory",
    description:
      "XAG Properties represents tenants and franchisees looking for the right place to grow. We help define your space requirements, compare trade areas, and evaluate locations against your customer base, budget, and operating needs. Our team supports site tours and lease negotiations so you can make an informed decision about your next location.",
    image: "/assets/pexels/commercial-office-campus.webp",
    imageAlt: "Contemporary commercial office building surrounded by greenery",
    action: "Find Your Next Location",
  },
  {
    id: "investment-sales",
    label: "Investment Sales",
    title: "Investment Sales",
    description:
      "XAG Properties represents buyers and sellers of commercial investment properties. We help owners position assets for sale and connect with prospective buyers, while supporting investors in evaluating opportunities against their objectives. With attention to property performance, market conditions, and transaction terms, we guide each deal from initial evaluation to closing.",
    image: "/assets/pexels/glass-office-architecture.webp",
    imageAlt:
      "Modern glass office building representing commercial investment opportunities",
    action: "Explore Investment Opportunities",
  },
] as const;

export type Service = (typeof services)[number];
