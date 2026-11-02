import { services, type Service } from "./services";

type ServiceDetail = {
  headline: string;
  summary: string;
  introduction: string;
  paragraphs: string[];
  focus: string[];
  secondaryImage: string;
  secondaryImageAlt: string;
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
};

export const serviceDetails: Record<Service["id"], ServiceDetail> = {
  land: {
    headline: "The right land. A clearer path forward.",
    summary:
      "Land acquisition and disposition guided by local knowledge, development experience, and your long-term goals.",
    introduction: "Seeing the potential beyond the parcel",
    paragraphs: [
      "A land decision starts with a location, but its potential depends on much more. Access, utilities, surrounding development, and the intended use all shape what a site can become. XAG Properties helps buyers and sellers connect those details to a practical strategy.",
      "From growth corridors across Houston MSA to opportunities throughout Southeast Texas, we help buyers compare sites and owners position land for sale. Our advisors bring a development-side perspective and coordinate with your technical and legal specialists as the transaction moves forward.",
    ],
    focus: [
      "Buyer & seller representation",
      "Development sites & pad sites",
      "Houston & Southeast Texas",
    ],
    secondaryImage: "/assets/pexels/land-development-aerial.webp",
    secondaryImageAlt:
      "Aerial view of land and road infrastructure under development",
    process: [
      {
        title: "Define the opportunity",
        description:
          "We begin with your intended use, investment goals, preferred markets, budget, and timeline.",
      },
      {
        title: "Study the location",
        description:
          "We review access, nearby activity, market positioning, and available site information to focus the search or sale strategy.",
      },
      {
        title: "Evaluate the possibilities",
        description:
          "We arrange site visits and help coordinate questions about utilities, restrictions, drainage, and development requirements with the appropriate specialists.",
      },
      {
        title: "Structure the transaction",
        description:
          "We support pricing, offers, negotiations, and due diligence milestones around the needs of the buyer or seller.",
      },
      {
        title: "Move toward closing",
        description:
          "We stay involved with your title company, lender, and advisors to keep communication and outstanding items moving.",
      },
    ],
    faqs: [
      {
        question: "Do you represent both land buyers and sellers?",
        answer:
          "Yes. We help buyers source and assess sites, and help sellers position, market, and negotiate the sale of their land. Representation and any potential conflicts are discussed at the outset.",
      },
      {
        question: "What information should I bring about my land?",
        answer:
          "An address or parcel ID is a useful starting point. Existing surveys, title information, utility details, restrictions, and any prior studies help us understand the property more quickly.",
      },
      {
        question: "Can you help assess a site for development?",
        answer:
          "We help identify the commercial considerations and coordinate with engineers, land-use consultants, and other specialists. Feasibility and approvals depend on site-specific investigations and the relevant authorities.",
      },
    ],
  },
  "commercial-leasing": {
    headline: "Space positioned for lasting occupancy.",
    summary:
      "Landlord representation that connects your property's strengths with the businesses looking for their next location.",
    introduction: "A leasing strategy built around your property",
    paragraphs: [
      "Successful leasing starts with understanding the asset and its place in the market. XAG Properties works with landlords to evaluate competing space, asking rents, visibility, access, and the tenant mix that supports their property's goals.",
      "We turn that understanding into a focused marketing and outreach strategy. From conversations with prospects and cooperating brokers to tours and lease negotiations, our team stays close to the details that help owners make informed leasing decisions.",
    ],
    focus: [
      "Landlord representation",
      "Retail, office & industrial",
      "Marketing through negotiation",
    ],
    secondaryImage: "/assets/pexels/retail-shopping-center.webp",
    secondaryImageAlt: "Retail storefront at a commercial shopping destination",
    process: [
      {
        title: "Understand your asset",
        description:
          "We discuss your ownership goals, available spaces, property strengths, and ideal occupancy timeline.",
      },
      {
        title: "Position the space",
        description:
          "We compare market conditions and competing properties to shape pricing, tenant targeting, and a clear leasing story.",
      },
      {
        title: "Bring it to market",
        description:
          "We prepare property marketing and connect with prospective tenants, franchise operators, and the brokerage community.",
      },
      {
        title: "Qualify and negotiate",
        description:
          "We coordinate tours, review prospective tenant requirements, and help negotiate commercial terms that align with your goals.",
      },
      {
        title: "Coordinate the next steps",
        description:
          "We work alongside your legal and property teams as lease documentation, delivery requirements, and tenant handover progress.",
      },
    ],
    faqs: [
      {
        question: "What types of commercial space do you lease?",
        answer:
          "We work with commercial owners across retail, office, and industrial properties. We will discuss your particular asset, market, and requirements before recommending an approach.",
      },
      {
        question: "How do you determine asking rent?",
        answer:
          "We consider comparable space, current availability, location, condition, tenant improvements, and the proposed lease structure. The aim is a position supported by the property's competitive market.",
      },
      {
        question: "Can you assist before a development is completed?",
        answer:
          "Yes. We can discuss preleasing, prospective tenant requirements, pad sites, and market positioning while a project is being planned or developed.",
      },
    ],
  },
  "site-selection-tenant-advisory": {
    headline: "Your next location starts with the right insight.",
    summary:
      "Site selection and tenant representation for businesses and franchisees ready to establish, relocate, or expand.",
    introduction: "A location that works for your business",
    paragraphs: [
      "The right address needs to support the way your business operates. XAG Properties helps tenants and franchisees turn their customer profile, space requirements, and growth plans into a focused search across Houston and Texas' emerging corridors.",
      "We compare trade areas, visibility, access, nearby tenants, and occupancy costs so you can weigh options with a clearer picture. From the initial shortlist to negotiating terms, our advisors help you balance opportunity with the practical needs of opening and operating your location.",
    ],
    focus: [
      "Tenant & franchisee representation",
      "Trade-area & site comparison",
      "New locations & expansion",
    ],
    secondaryImage: "/assets/pexels/property-advisory-meeting.webp",
    secondaryImageAlt:
      "Professionals reviewing documents during an advisory meeting",
    process: [
      {
        title: "Learn your business",
        description:
          "We establish your concept, customers, preferred trade areas, space needs, budget, and opening timeline.",
      },
      {
        title: "Focus the search",
        description:
          "We identify candidate markets and locations using available market information, local relationships, and your operating requirements.",
      },
      {
        title: "Compare and tour sites",
        description:
          "We arrange tours and help you assess access, visibility, neighboring uses, build-out considerations, and overall fit.",
      },
      {
        title: "Negotiate the terms",
        description:
          "We support proposals and lease negotiations, including rent, term, allowances, and other commercial considerations.",
      },
      {
        title: "Plan the transition",
        description:
          "We coordinate with your legal, design, and construction advisors as you work through documentation, due diligence, and delivery.",
      },
    ],
    faqs: [
      {
        question: "Do you work with franchisees?",
        answer:
          "Yes. We help franchisees evaluate locations against their brand criteria, target customers, budget, and operating needs, coordinating with the franchisor when appropriate.",
      },
      {
        question: "Can you help with more than one location?",
        answer:
          "We can help build a phased search around your expansion goals, compare trade areas, and coordinate multiple location searches based on your capacity and timing.",
      },
      {
        question: "When should I involve a tenant advisor?",
        answer:
          "Early in the planning process is useful, ideally before committing to a site or negotiating directly. For renewals and relocations, allowing time to compare alternatives can improve your decision-making.",
      },
    ],
  },
  "investment-sales": {
    headline: "A thoughtful strategy for your next investment.",
    summary:
      "Commercial investment sales focused on property performance, market context, and the objectives behind every transaction.",
    introduction: "Understand the asset. See the opportunity.",
    paragraphs: [
      "Every investment decision has a different starting point. You may be preparing to sell an asset, repositioning a portfolio, or looking for your next acquisition. XAG Properties represents buyers and sellers with a strategy grounded in their priorities and the property's market position.",
      "We help evaluate available financial information, tenancy, location, and comparable activity, then connect those findings to pricing and negotiation. Our team coordinates the transaction from initial assessment through due diligence, working alongside the professionals you rely on for financing, tax, and legal advice.",
    ],
    focus: [
      "Buyer & seller representation",
      "Commercial asset acquisitions",
      "Disposition & transaction strategy",
    ],
    secondaryImage: "/assets/pexels/investment-documents.webp",
    secondaryImageAlt: "Investment documents being reviewed at a desk",
    process: [
      {
        title: "Set your objectives",
        description:
          "We discuss your investment criteria or disposition goals, preferred asset types, timing, and capital considerations.",
      },
      {
        title: "Review the fundamentals",
        description:
          "We assess available property information, tenancy, financial performance, and relevant market activity.",
      },
      {
        title: "Connect with the market",
        description:
          "For sellers, we position the asset and reach prospective buyers. For buyers, we source and compare opportunities against your criteria.",
      },
      {
        title: "Negotiate with context",
        description:
          "We support offers and negotiations with attention to pricing, contingencies, financing, and the proposed transaction structure.",
      },
      {
        title: "Follow through to closing",
        description:
          "We help coordinate due diligence and communication among your lender, title company, attorneys, and other transaction partners.",
      },
    ],
    faqs: [
      {
        question: "Do you help with acquisitions and dispositions?",
        answer:
          "Yes. We represent investors purchasing commercial assets and owners preparing properties for sale, tailoring our work to the client's objectives and the specific asset.",
      },
      {
        question: "What information helps you evaluate an investment property?",
        answer:
          "A current rent roll, leases, operating statements, property details, and known capital needs provide a helpful starting point. We also consider location and relevant market activity.",
      },
      {
        question: "Can you coordinate with my existing advisors?",
        answer:
          "Yes. We work with your lender, attorney, accountant, inspectors, and other specialists to help keep the transaction organized. Each professional remains responsible for their particular advice and assessment.",
      },
    ],
  },
};

export function getService(slug: string) {
  const service = services.find((item) => item.id === slug);
  return service ? { ...service, ...serviceDetails[service.id] } : undefined;
}
