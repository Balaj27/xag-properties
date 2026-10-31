export interface Article {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  authorSlug: string;
  sections: { heading: string; paragraphs: string[]; points?: string[] }[];
}

// Placeholder editorial copy. Replace with approved articles before publication.
export const articles: Article[] = [
  {
    slug: "2026-housing-market-outlook",
    title: "2026 Housing Market Outlook: What Every Buyer Should Know",
    category: "Market Insights",
    excerpt:
      "A thoughtful starting point for understanding property choices, comparing locations, and preparing for your next purchase.",
    image: "/assets/b993888ddb3163b1.webp",
    imageAlt:
      "Modern architecture with vertical screens and landscaped surroundings",
    authorSlug: "nathaliah-naipaul",
    sections: [
      {
        heading: "Start with your own priorities",
        paragraphs: [
          "A useful property search starts with a clear brief. Before comparing listings or trying to interpret a headline about the wider market, take time to define what a successful purchase would look like for you. Your intended use, location preferences, and practical requirements should give the search its direction.",
          "For some buyers, flexibility is the priority. For others, the setting, layout, or potential for a future change matters more. Writing those priorities down makes it easier to compare properties consistently and recognize the trade-offs behind each option.",
        ],
      },
      {
        heading: "Look closely at the local picture",
        paragraphs: [
          "A broad market outlook is a starting point for questions, rather than a substitute for a local assessment. Two properties with similar asking prices may offer very different access, surrounding amenities, maintenance needs, and future possibilities.",
          "Compare locations in person where possible. Look at the routes you would use, the character of the surrounding area, and how a property fits your everyday requirements. The details that seem small during an initial search can become central to the decision.",
        ],
      },
      {
        heading: "Build a consistent comparison",
        paragraphs: [
          "Keep a short record for each property you consider. A consistent set of questions can help separate a strong first impression from an opportunity that suits your plans.",
        ],
        points: [
          "What does the property offer against your original brief?",
          "Which details need independent verification?",
          "What changes would be needed before you could use it?",
          "Which questions should be resolved before the next step?",
        ],
      },
      {
        heading: "Prepare for the conversation",
        paragraphs: [
          "The more clearly you can explain your objectives, the more useful an advisory conversation can be. Bring your questions, your shortlist, and the practical constraints you have already identified.",
          "XAG Properties approaches those conversations with an emphasis on understanding the client, examining the details, and setting out a clear process. A considered decision begins with a useful conversation.",
        ],
      },
    ],
  },
  {
    slug: "7-questions-before-purchasing-property",
    title: "7 Questions to Ask Before Purchasing Your Next Home",
    category: "Buying Guide",
    excerpt:
      "Seven practical questions to help you move from an appealing listing to a well-considered property decision.",
    image: "/assets/87a685c863640aff.webp",
    imageAlt: "A contemporary interior with warm materials and natural light",
    authorSlug: "rick-gutierrez",
    sections: [
      {
        heading: "Ask what the property needs to do",
        paragraphs: [
          "It is easy to begin a search with photographs and finish with a shortlist that has drifted away from the original goal. A few clear questions can help keep the process focused on the way you intend to use the property.",
          "The first question is simple: what must this property make possible? Consider the requirements that are essential today and the flexibility you may want later.",
        ],
      },
      {
        heading: "Seven questions for your shortlist",
        paragraphs: [
          "Use the same questions for every property so that your comparisons remain useful.",
        ],
        points: [
          "Does the location suit the way I will use the property?",
          "Which parts of my brief does it meet?",
          "What condition are the building and its main systems in?",
          "What work or additional information would be needed?",
          "What should I understand about the surrounding area?",
          "Which documents should my advisers review?",
          "What would make me comfortable taking the next step?",
        ],
      },
      {
        heading: "Turn questions into a clear process",
        paragraphs: [
          "Not every answer will be available during a first visit. Keep track of what has been confirmed, what remains uncertain, and who can help you verify the details.",
          "A useful shortlist is more than a ranking of favorite properties. It is a record of the questions you have asked and the information you still need.",
        ],
      },
      {
        heading: "Bring the right people into the discussion",
        paragraphs: [
          "Share your priorities and concerns with the people supporting your purchase. Clear communication makes it easier to identify the next useful step and avoid assumptions.",
          "An initial conversation with the XAG team can help organize the search and establish the practical requirements behind your property brief.",
        ],
      },
    ],
  },
  {
    slug: "prepare-your-property-before-listing",
    title: "How to Increase Your Home's Value Before Listing",
    category: "Seller Tips",
    excerpt:
      "A practical guide to presentation, preparation, and the information that helps a property make a clear first impression.",
    image: "/assets/a26b0ba704f6f38d.webp",
    imageAlt:
      "A quiet architectural courtyard with planting and natural materials",
    authorSlug: "neha-abassi",
    sections: [
      {
        heading: "Begin with an honest assessment",
        paragraphs: [
          "Preparing a property for the market starts with seeing it through a visitor's eyes. Look at the arrival, the condition of the space, and the information a prospective buyer would need to understand what is being offered.",
          "The aim is to present the property clearly. A tidy, well-documented space makes the conversation more useful, without implying that every improvement will produce a particular sale price.",
        ],
      },
      {
        heading: "Focus on the details people notice",
        paragraphs: [
          "Small maintenance issues and unclear presentation can distract from a property's strengths. Create a practical list of repairs, cleaning, and organization before planning more substantial changes.",
        ],
        points: [
          "Make the entrance and key spaces easy to access.",
          "Address visible maintenance items where appropriate.",
          "Organize available plans, records, and property information.",
          "Plan photography around the space's natural light and layout.",
        ],
      },
      {
        heading: "Give every improvement a purpose",
        paragraphs: [
          "Before committing to a larger project, discuss the property, the intended buyer audience, and the work involved with appropriate advisers. The right preparation depends on the individual space and the context of the sale.",
          "Consistency matters: photography, descriptions, tours, and supporting information should tell the same clear story about the property.",
        ],
      },
      {
        heading: "Prepare for useful conversations",
        paragraphs: [
          "A well-prepared listing helps prospective buyers ask better questions. Keep a clear record of the property's features and the points that need further investigation.",
          "XAG Properties can help owners think through positioning and presentation as part of a wider plan for bringing a property to market.",
        ],
      },
    ],
  },
  {
    slug: "choosing-a-community-that-fits",
    title: "The Best Family-Friendly Communities to Watch This Year",
    category: "Neighborhood Guide",
    excerpt:
      "How to look beyond a neighborhood's first impression and compare the everyday details that matter to your household.",
    image: "/assets/a76574da12eb8145.webp",
    imageAlt: "Sunlit architectural facade with a warm geometric pattern",
    authorSlug: "reena-punjabi",
    sections: [
      {
        heading: "Define what a good fit means to you",
        paragraphs: [
          "There is no single checklist that makes a community right for every household. Begin with the routines, connections, and practical requirements that shape your day.",
          "A useful search considers the property and the surrounding area together. The right setting should make sense for your own priorities, rather than a broad label or a ranked list.",
        ],
      },
      {
        heading: "Compare the everyday details",
        paragraphs: [
          "Look at the practical features you would use regularly and verify information with the relevant local sources.",
        ],
        points: [
          "Travel routes and the journeys you expect to make.",
          "Access to parks, public spaces, and local amenities.",
          "The services and facilities relevant to your household.",
          "The character of the street and surrounding development.",
        ],
      },
      {
        heading: "Spend time in the area",
        paragraphs: [
          "A visit gives context that a listing cannot. Explore the surroundings, check the routes you would use, and note the questions you want to investigate further.",
          "Keep your comparisons consistent. A simple record of each location's practical strengths and trade-offs can make a shortlist much clearer.",
        ],
      },
      {
        heading: "Keep the decision personal",
        paragraphs: [
          "Choosing a location is ultimately about the way it fits your plans. Independent research and a clear brief help make advisory conversations more focused.",
          "The XAG team takes time to understand the priorities behind a property search and to help clients consider their options thoughtfully.",
        ],
      },
    ],
  },
  {
    slug: "preparing-financing-before-your-property-search",
    title: "Mortgage Pre-Approval: Why It Matters More Than Ever",
    category: "Buying Guide",
    excerpt:
      "Why an early conversation with your financing provider can make a property brief clearer and a search more focused.",
    image: "/assets/85aba6a2e7a20a32.webp",
    imageAlt: "A calm contemporary interior with warm architectural lighting",
    authorSlug: "nathaliah-naipaul",
    sections: [
      {
        heading: "Bring clarity to the search",
        paragraphs: [
          "A property search involves practical decisions long before a shortlist is ready. Understanding the financing process with your chosen provider can help you establish a clearer brief and identify questions to resolve early.",
          "The purpose of an initial conversation is to understand your own circumstances and the information a provider needs. Requirements and decisions vary, so confirm the details directly with them.",
        ],
      },
      {
        heading: "Prepare for the discussion",
        paragraphs: [
          "Ask your provider what information to prepare and how their process works. Keep the conversation focused on the circumstances of your proposed purchase.",
        ],
        points: [
          "Which documents would be needed for an assessment?",
          "How long is an assessment or indication valid?",
          "What conditions or further checks may apply?",
          "Who should you contact when you identify a property?",
        ],
      },
      {
        heading: "Keep your advisers informed",
        paragraphs: [
          "A clear understanding of your requirements helps the people supporting a search work toward the same brief. Share the practical constraints that affect your shortlist and update them when your circumstances change.",
          "An early indication from a provider is one part of the process. Confirm any conditions and next steps with them before relying on it for a particular transaction.",
        ],
      },
      {
        heading: "Build the search around your priorities",
        paragraphs: [
          "Preparation gives a conversation structure. Bring together the intended use, preferred location, space requirements, and questions you have already identified.",
          "XAG Properties can help translate a clear brief into a practical search, while your financing provider advises on the assessment and terms relevant to you.",
        ],
      },
    ],
  },
];

export function articleReadingTime(article: Article) {
  const words = article.sections
    .flatMap((section) => [...section.paragraphs, ...(section.points ?? [])])
    .join(" ")
    .split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}
