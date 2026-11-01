import { team } from "./team";

type ProfileDetails = {
  introduction: string;
  biography: string[];
  memberships: string[];
  focus: string[];
  email: string;
  phone: string;
  socials: { name: string; url: string; icon: "instagram" | "linkedin" }[];
};

// Phone numbers use the fictional 555-0100 range for preview. Missing emails
// use example.com; replace these contact placeholders before launch.
const details: Record<string, ProfileDetails> = {
  "nathaliah-naipaul": {
    introduction:
      "Nathaliah Naipaul is CEO and founding Partner of XAG Group, specializing in investment sales and tenant representation across industrial, land, office, retail, specialty, and multifamily properties in Houston, Austin, and Dallas/Fort Worth. She and her partner launched the firm in 2017, growing it into a full-service platform spanning acquisitions, financing, development, leasing, and property management.",
    biography: [
      "Nathaliah has led several projects, including a mixed-use development in Magnolia, Texas, and the revitalization of a premier retail destination in Greater Houston. She has been recognized as a REDNews Woman of the Year, a Top 50 Women honoree by The Top 100 Magazine, and a RedNews Texas Icon.",
      "Nathaliah holds a Bachelor’s Degree in Pharmacy from Mt. Hope Medical School and pursued her CCIM designation through the CCIM Institute.",
    ],
    memberships: ["Urban Land Institute (ULI)", "CCIM"],
    focus: ["Investment sales", "Tenant representation", "Development"],
    email: "nathalia@xaggroup.com",
    phone: "(713) 555-0101",
    socials: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/nathaliah-naipaul-ccim",
        icon: "linkedin",
      },
    ],
  },
  "rick-gutierrez": {
    introduction:
      "Rick Gutierrez is a seasoned commercial real estate broker and Senior Vice President at XAG Properties, specializing in retail and industrial leasing, landlord and tenant representation, investment sales, and land acquisition across Greater Houston.",
    biography: [
      "A native Houstonian, Rick has worked every side of the business — landlords, tenants, owners, buyers, and investors — across retail and industrial properties. He began his career in acquisitions before moving into brokerage, and later spent several years as a commercial mortgage broker representing restaurant corporations and property owners in financing and site selection.",
      "As Designated Broker at XAG, Rick leads preleasing for the firm’s retail developments, oversees pad site sales, and sponsors XAG’s agents.",
      "Rick has completed CCIM’s CI-101 coursework, is a member of ICSC, and is fluent in English and Spanish.",
    ],
    memberships: ["ICSC"],
    focus: [
      "Retail & industrial leasing",
      "Investment sales",
      "Land acquisition",
    ],
    email: "rick@example.com",
    phone: "(713) 555-0102",
    socials: [
      {
        name: "Instagram",
        url: "https://www.instagram.com/retailricktexas?igsi=dGdqNW42aDF1eWNk",
        icon: "instagram",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rick-gutierrez-10x/",
        icon: "linkedin",
      },
    ],
  },
  "neha-abassi": {
    introduction:
      "Neha Abassi Huda is Managing Partner at XAG Properties, where she focuses on retail and land. Her total pipeline tops $100 million. She also has development experience, leading land acquisition on four ground-up multi-family, office, and retail projects at Aria Developers.",
    biography: [
      "She rose from associate to managing partner in under a decade. Within a year of joining XAG in 2025, she doubled the agent roster and rebuilt brokerage operations.",
      "Previously at Friedman Real Estate, Neha grew from $4.5M in closed deals to over $14M annually, ranking among Friedman’s top 15 CRE agents nationally. She has represented Cricket Wireless and led Dave’s Hot Chicken’s Houston entry.",
      "She holds a BBA from the University of Houston and is invested in multi-family and retail projects. A member of ICSC and IPN, she has moderated CRE panels, sits on the American Turkic Business Council advisory board, and mentors junior brokers. Neha is fluent in English, Hindi, and Urdu.",
    ],
    memberships: ["ICSC"],
    focus: ["Retail", "Land acquisition", "Development"],
    email: "neha.a@xagproperties.com",
    phone: "(713) 555-0103",
    socials: [
      {
        name: "Instagram",
        url: "https://www.instagram.com/neha_houstoncre?igsi=MXF2MDhrdmdzNjYyeA%3D%3D",
        icon: "instagram",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/nehaabassi",
        icon: "linkedin",
      },
    ],
  },
  "reena-punjabi": {
    introduction:
      "Reena represents both landlords and tenants in retail leasing across Houston and its surrounding markets, bringing equal skill to both sides of the table. For landlords, she handles positioning, marketing, and tenant qualification, keeping properties leased, occupied, and generating steady returns. For tenants, she guides site selection and lease negotiation, helping businesses land locations that truly fit their operations and fuel their growth.",
    biography: [
      "For Reena, real estate is more than transactions. It’s a vehicle for building generational wealth. She’s driven by the belief that the right property decision today can shape a family’s or a business’s financial future for decades to come, and she’s committed to being part of that legacy for every client she works with.",
      "Reena holds a Bachelor’s Degree in Business and Event Management from the University of Central Florida.",
    ],
    memberships: ["ICSC", "CREW"],
    focus: ["Retail leasing", "Landlord representation", "Site selection"],
    email: "reena@example.com",
    phone: "(713) 555-0104",
    socials: [
      {
        name: "Instagram",
        url: "https://www.instagram.com/retailwithreena?igsi=YWNtZjRlbHJjbm84",
        icon: "instagram",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/reena-punjabi-a9421a342",
        icon: "linkedin",
      },
    ],
  },
  "anisa-shariff": {
    introduction:
      "Anisa Shariff is an Associate at XAG Properties, specializing in retail leasing as well as land and investment sales across the Houston MSA and Texas. Working primarily on the buyer side, she helps domestic and international investors find, evaluate, and structure acquisitions.",
    biography: [
      "With a strong finance background, Anisa evaluates each opportunity through financial analysis and modeling, while weighing its operational and long-term potential. Her experience includes commercial brokerage and the landlord side of a private equity firm. She is also a real estate investor and owns a consulting and management company serving the industry.",
      "She holds a master’s in International Accounting and Finance from Cass Business School in London and dual bachelor’s degrees from Houston Christian University. She is a member of ICSC and CREW Houston and is fluent in English, Hindi, and Urdu.",
      "Outside work, she enjoys time with her two children and supports organizations serving underprivileged women and children.",
    ],
    memberships: ["ICSC", "CREW"],
    focus: ["Retail leasing", "Land & investment sales", "Financial analysis"],
    email: "anisa.s@xagproperties.com",
    phone: "(713) 555-0105",
    socials: [
      {
        name: "Instagram",
        url: "https://www.instagram.com/anisashariff_cre?igsi=NDltb3Iyd2d5dnMx",
        icon: "instagram",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/anisashariff/",
        icon: "linkedin",
      },
    ],
  },
  "joseph-aldana": {
    introduction:
      "Joseph Aldana is a young real estate professional with a passion for the industry and a goal of building a long-term career in real estate. After graduating high school, Joseph attended Champions School of Real Estate, where he earned his real estate license.",
    biography: [
      "Before entering real estate, Joseph worked in valet and hospitality, including at Steak 48, where he developed communication, relationship-building, and customer service skills. These experiences taught him the importance of working with people and creating relationships.",
      "Joseph joined XAG Properties as a Research Analyst, where he is gaining experience in commercial real estate, retail properties, market research, and identifying opportunities throughout the Houston market.",
      "Long term, Joseph will build a career in commercial real estate, with a particular interest in retail, investment, and development. His goal is to acquire, develop, and own commercial buildings while building a portfolio of properties and continuing to grow within the industry.",
    ],
    memberships: [],
    focus: ["Market research", "Retail properties", "Investment & development"],
    email: "Joseph.A@xagproperties.com",
    phone: "(713) 555-0106",
    socials: [],
  },
};

export const teamProfiles = team.map((person) => ({
  ...person,
  ...details[person.slug],
}));
