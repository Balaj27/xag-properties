export const services = [
  {
    id: "buying",
    label: "Buying",
    title: "Find the home you’ve been looking for",
    description:
      "Finding the right home in Manhattan takes more than a search filter. We know which buildings have hidden maintenance issues, which blocks are about to turn over, and which listings aren't worth the asking price. We give our buyers an edge that the open market can't offer.",
    image: "/assets/c9b4c0c3fdd3b6f6.webp",
    imageAlt: "Living room with a sofa and natural light",
    action: "Buying Process",
  },
  {
    id: "selling",
    label: "Selling",
    title: "Get the price right the first time",
    description:
      "Your property deserves more than a listing. It deserves a strategy, pricing, presentation, timing, and negotiation that extracts every dollar of value from the market. We've sold properties at 12% over asking in soft markets. The difference is always preparation.",
    image: "/assets/b867a392d835cb88.webp",
    imageAlt: "Contemporary kitchen and dining space",
    action: "Selling Strategy",
  },
  {
    id: "investing",
    label: "Investing",
    title: "Good investments begin long before the offer",
    description:
      "From first rental acquisitions to multi-property portfolios, we help investors make decisions grounded in data, not speculation. Manhattan rewards the patient and the informed. We help our clients be both.",
    image: "/assets/0e779c26d920adf5.webp",
    imageAlt: "Landscaped courtyard with winding paths",
    action: "Investment Approach",
  },
] as const;

export type Service = (typeof services)[number];
