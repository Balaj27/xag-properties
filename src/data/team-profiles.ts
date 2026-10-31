import { team } from "./team";

// Draft biographies and focus areas, ready to replace with approved company copy.
const details: Record<
  string,
  { introduction: string; biography: string[]; focus: string[] }
> = {
  "nathaliah-naipaul": {
    introduction:
      "A practical perspective on commercial real estate, grounded in local relationships and a clear understanding of each client's goals.",
    biography: [
      "Nathaliah Naipaul leads XAG Properties with an emphasis on thoughtful advice, personal involvement, and lasting client relationships. Her approach begins with understanding the people behind a transaction: what they want to achieve, the decisions ahead of them, and the details that deserve closer attention.",
      "Working across land, leasing, and investment opportunities, Nathaliah brings the wider picture into focus while staying involved in the practical steps of a deal. She works alongside the XAG team to help clients evaluate options, coordinate next steps, and move through negotiations with a clear plan.",
      "For Nathaliah, a successful engagement is built on preparation and communication. She values direct conversations, well-considered recommendations, and the confidence that comes from having a team that understands both the property and the client's priorities.",
    ],
    focus: [
      "Commercial strategy",
      "Client relationships",
      "Land & investment opportunities",
    ],
  },
  "rick-gutierrez": {
    introduction:
      "Clear advice and careful execution for owners, investors, and businesses making their next real estate decision.",
    biography: [
      "Rick Gutierrez supports clients through the decisions that shape a commercial real estate transaction. As Senior VP and Broker, Brokerage Services, he takes a structured approach to understanding an opportunity, identifying the questions that matter, and keeping the process moving.",
      "His work brings together property positioning, client representation, and coordination across the stages of a deal. Whether the conversation begins with an available site or a longer-term property objective, Rick focuses on building a practical strategy around the client's needs.",
      "Rick believes good representation means being prepared, responsive, and straightforward. He works closely with the wider XAG team to keep clients informed and help translate a real estate objective into clear next steps.",
    ],
    focus: [
      "Brokerage services",
      "Property positioning",
      "Transaction coordination",
    ],
  },
  "neha-abassi": {
    introduction:
      "Connecting business ambitions with commercial spaces and opportunities that support the next stage of growth.",
    biography: [
      "Neha Abassi brings a relationship-focused approach to her work as Managing Partner at XAG Properties. She takes the time to understand each client's plans and the practical considerations that will influence their real estate decision.",
      "From evaluating potential locations to working through the details of an acquisition or lease, Neha keeps the client's broader objectives in view. She helps organize the process, compare opportunities, and maintain clear communication between the people involved.",
      "Her approach is collaborative and attentive. By working closely with clients and colleagues, Neha aims to make complex decisions feel more manageable and ensure that each stage of an engagement has a clear purpose.",
    ],
    focus: ["Client advisory", "Leasing opportunities", "Acquisition support"],
  },
  "reena-punjabi": {
    introduction:
      "A focused approach to retail and land, with attention to location, opportunity, and the details of each client's brief.",
    biography: [
      "Reena Punjabi works with the XAG Properties team as Associate, Retail & Land. Her approach starts with listening: understanding the client's requirements, the type of opportunity they are looking for, and the factors that will shape a useful shortlist.",
      "She supports the process of researching properties, coordinating information, and keeping conversations moving between clients and the wider team. Retail and land decisions call for a clear view of both the location and the intended use, and Reena brings that practical focus to her work.",
      "Reena values preparation, responsiveness, and thoughtful follow-through. She aims to help clients feel informed at each step and to make the search for the right property a more organized experience.",
    ],
    focus: ["Retail properties", "Land opportunities", "Property research"],
  },
  "anisa-shariff": {
    introduction:
      "Attentive support and a collaborative approach to helping clients explore their commercial real estate options.",
    biography: [
      "Anisa Shariff is an Associate at XAG Properties, supporting clients and colleagues through the day-to-day work of commercial real estate. She approaches each engagement with curiosity, care, and a focus on understanding what a client needs from their next property decision.",
      "Her work includes helping organize property information, supporting the search process, and coordinating the details that keep an engagement on track. She works alongside the XAG team to ensure that clients have a clear point of contact and a useful understanding of their options.",
      "Anisa believes that strong relationships grow through consistent communication and reliable follow-through. Her approach is personal and practical, with attention to both the immediate next step and the client's wider goals.",
    ],
    focus: ["Client support", "Property search", "Team coordination"],
  },
  "joseph-aldana": {
    introduction:
      "Bringing curiosity and careful research to the information behind commercial real estate decisions.",
    biography: [
      "Joseph Aldana supports XAG Properties as a Research Analyst Intern. He helps the team gather and organize the property and market information that supports day-to-day advisory work.",
      "His focus is on making information useful: checking details, comparing properties, and preparing research that gives the team a clearer starting point for client conversations. He works with colleagues to understand the questions behind a brief and the information needed to explore them.",
      "Joseph approaches his work with a willingness to learn and an eye for detail. Through research and collaboration, he contributes to the preparation that sits behind a thoughtful real estate recommendation.",
    ],
    focus: ["Property research", "Market information", "Research coordination"],
  },
};

export const teamProfiles = team.map((person) => ({
  ...person,
  ...details[person.slug],
}));
