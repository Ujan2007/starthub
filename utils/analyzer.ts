import { Idea, IdeaParameters } from "../types";

// Helper to generate a random ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// Pre-defined high-quality initial ideas
export const INITIAL_IDEAS: Idea[] = [
  {
    id: "idea-1",
    title: "AI-Powered Gardening Assistant",
    description: "An app that uses computer vision to identify plant diseases, suggest optimal watering schedules, and provide customized growth advice based on microclimate sensors.",
    date: "2026/07/12",
    overallScore: 78,
    potentialLabel: "High Potential",
    strengths: [
      "Extremely clear, high-utility use-case for high-spending home gardeners",
      "Computer vision model for disease diagnosis can be easily fine-tuned on open datasets",
      "High viral potential through plant-sharing communities and social integration"
    ],
    weaknesses: [
      "Hardware sensors introduce physical supply chain and setup friction for users",
      "Seasonality of gardening might lead to high churn during winter months",
      "Direct competition from free search engines and community forums"
    ],
    notes: "Focus on onboarding urban apartment gardeners first as they have smaller spaces, higher budgets, and struggle with light/watering consistency.",
    parameters: {
      marketDemand: 8,
      executionComplexity: 6,
      uniqueness: 7,
      scalability: 9,
      monetization: 8,
      problemSeverity: 6
    },
    overview: "An excellent consumer-facing application with solid scaling potential. While gardening is seasonal, the urban indoor market provides a stable, year-round subscription base. By focusing on software-only image analysis first, you can bypass complex hardware logistics and prove market demand instantly."
  },
  {
    id: "idea-2",
    title: "Micro-SaaS for Contract Auditing",
    description: "A secure web tool for freelancers and small businesses that automatically scans contracts using AI to flag predatory clauses, non-competes, and payment term traps.",
    date: "2026/07/11",
    overallScore: 84,
    potentialLabel: "Exceptional Fit",
    strengths: [
      "Solves a high-severity, high-anxiety pain point for independent contractors",
      "Extremely clear monetization (pay-per-scan or low-cost monthly subscription)",
      "High gross margins with simple API integration and low operational overhead"
    ],
    weaknesses: [
      "Legal tech space has strict regulatory boundaries regarding 'unauthorized practice of law'",
      "Fierce competition from legacy templates and expensive legal firms",
      "Requires high trust; liability issues if the AI misses a crucial contract clause"
    ],
    notes: "Incorporate a strict legal disclaimer that the tool is an 'analysis helper' and not legal counsel. Partner with freelance marketplaces for distribution.",
    parameters: {
      marketDemand: 9,
      executionComplexity: 5,
      uniqueness: 8,
      scalability: 9,
      monetization: 9,
      problemSeverity: 9
    },
    overview: "This Micro-SaaS has phenomenal market potential. Freelancers are highly sensitive to legal costs but frequently sign unfavorable terms. By positioning the tool as a cheap 'pre-check' rather than a replacement for lawyers, you can capture massive B2B demand with low development costs."
  },
  {
    id: "idea-3",
    title: "Local Food Waste Marketplace",
    description: "A hyper-local marketplace app connecting restaurants and grocery stores with budget-conscious students to buy excess prepared meals at 70% off before closing.",
    date: "2026/07/10",
    overallScore: 68,
    potentialLabel: "Strong Niche",
    strengths: [
      "Strong dual-sided value proposition (restaurants cut waste, students save money)",
      "Highly marketable brand with positive environmental and social impact",
      "Immediate local feedback loop facilitates quick product iteration"
    ],
    weaknesses: [
      "Double-sided marketplace 'chicken-and-egg' problem is incredibly hard to bootstrap",
      "Low transaction values require immense scale to achieve meaningful revenue",
      "High logistics and timing coordination; food must be picked up in tight windows"
    ],
    notes: "Launch in a single dense university neighborhood. Work with 5 popular student restaurants first to build initial liquidity.",
    parameters: {
      marketDemand: 7,
      executionComplexity: 9,
      uniqueness: 5,
      scalability: 6,
      monetization: 5,
      problemSeverity: 8
    },
    overview: "A highly noble and socially valuable concept that struggles with standard marketplace economics. While students love discounts, restaurant staff training and pick-up timing are major real-world friction points. Focus on dense urban pockets and use a simple text-message notification system to prove viability before building a native app."
  }
];

// Keywords structure for dynamic AI analysis simulation
interface ThemeTemplate {
  keywords: string[];
  titleTemplate: string;
  strengths: string[];
  weaknesses: string[];
  parameters: {
    marketDemand: number;
    executionComplexity: number;
    uniqueness: number;
    scalability: number;
    monetization: number;
    problemSeverity: number;
  };
  overviewTemplates: string[];
}

const THEME_TEMPLATES: ThemeTemplate[] = [
  {
    keywords: ["ai", "artificial intelligence", "ml", "machine learning", "gpt", "llm", "copilot", "bot", "agent"],
    titleTemplate: "AI-Powered [Concept]",
    strengths: [
      "Leverages cutting-edge LLMs/agents for high task automation and efficiency",
      "Scales intelligence with near-zero incremental marginal cost",
      "Highly adaptable to user behavior, unlocking hyper-personalized experiences"
    ],
    weaknesses: [
      "High computational cost and vulnerability to volatile API pricing",
      "Risk of hallucination and errors in high-stakes domains",
      "Relatively low defensibility unless trained on highly proprietary datasets"
    ],
    parameters: {
      marketDemand: 9,
      executionComplexity: 7,
      uniqueness: 7,
      scalability: 9,
      monetization: 8,
      problemSeverity: 7
    },
    overviewTemplates: [
      "An exciting tech-forward play. By harnessing automated machine intelligence, this solution dramatically lowers operational costs. The core challenge will be establishing a 'data moat' so that competitors cannot easily copy your prompt engineering or API connections.",
      "A high-growth concept. Leveraging agentic workflows allows for rapid scale and automation. Ensure you focus heavily on user experience and safety guards to overcome the trust issues commonly associated with automated systems."
    ]
  },
  {
    keywords: ["saas", "b2b", "software", "productivity", "workflow", "dashboard", "tool", "crm", "collaboration"],
    titleTemplate: "B2B SaaS [Concept]",
    strengths: [
      "Extremely predictable and compounding monthly recurring revenue (MRR) model",
      "Incredible software gross margins (often exceeding 85%+)",
      "High switching costs and strong customer lock-in once integrated into workflows"
    ],
    weaknesses: [
      "Long and complex sales cycles, especially when targeting mid-market or enterprise",
      "High initial customer acquisition cost (CAC) requiring deep runway",
      "Fierce product comparisons with established, heavily-funded legacy systems"
    ],
    parameters: {
      marketDemand: 8,
      executionComplexity: 5,
      uniqueness: 6,
      scalability: 9,
      monetization: 9,
      problemSeverity: 8
    },
    overviewTemplates: [
      "A highly viable business concept. B2B software is one of the most reliable wealth-creation engines due to recurring revenues. The key is finding a hyper-specific niche (the 'riches in the niches') to establish your initial beachhead before expanding.",
      "An excellent target. Workflow software solves genuine office headaches. Focus on making the integration process as painless as possible, as setup friction is the #1 killer of early-stage SaaS conversions."
    ]
  },
  {
    keywords: ["delivery", "marketplace", "uber", "airbnb", "shop", "e-commerce", "ecommerce", "store", "rental", "booking"],
    titleTemplate: "Hyper-Local Marketplace for [Concept]",
    strengths: [
      "Clear, transactional monetization from day one through commission models",
      "Exponential growth potential through local network effects once liquid",
      "Asset-light model that doesn't require owning the underlying inventory"
    ],
    weaknesses: [
      "The classic 'chicken-and-egg' supply and demand bootstrapping challenge",
      "Extremely high operational complexity and coordination of physical actors",
      "Low initial margins and heavy reliance on local density to turn a profit"
    ],
    parameters: {
      marketDemand: 7,
      executionComplexity: 9,
      uniqueness: 5,
      scalability: 7,
      monetization: 6,
      problemSeverity: 7
    },
    overviewTemplates: [
      "A classic double-sided model. Marketplaces are incredibly defensible once they reach maturity, but getting there is an uphill battle. To succeed, focus exclusively on a tiny geographical area or an ultra-specific category before scaling up.",
      "A high-impact idea that requires stellar execution. Because you are dealing with real-world coordination, physical friction will be high. Keep the product simple and handle manual operations behind the scenes initially to test demand."
    ]
  },
  {
    keywords: ["crypto", "blockchain", "web3", "nft", "decentralized", "dao", "token", "wallet", "solana", "ethereum"],
    titleTemplate: "Decentralized [Concept] Engine",
    strengths: [
      "Trustless transactions and smart contracts eliminate costly intermediaries",
      "Token incentives can align early community members and boost viral growth",
      "Global-first architecture bypasses restrictive national payment rails"
    ],
    weaknesses: [
      "Severe regulatory headwinds and complex compliance requirements",
      "Stiff UX challenges; managing private keys is still too complex for mainstream users",
      "Strong vulnerability to cyclical market sentiments and speculative bubble cycles"
    ],
    parameters: {
      marketDemand: 5,
      executionComplexity: 8,
      uniqueness: 8,
      scalability: 8,
      monetization: 7,
      problemSeverity: 5
    },
    overviewTemplates: [
      "A highly novel concept that operates in a fast-moving, high-risk sector. While decentralization offers exciting governance and financial alignments, you must focus heavily on shielding average users from the underlying complex blockchain mechanics.",
      "This web3 play is uniquely positioned but faces massive educational barriers. Ensure your value proposition is focused on actual utility (e.g., lower fees, transparency) rather than just leveraging crypto buzzwords."
    ]
  },
  {
    keywords: ["health", "fitness", "mental", "wellness", "meditation", "gym", "doctor", "therapy", "nutrition", "diet"],
    titleTemplate: "Personalized Wellness [Concept]",
    strengths: [
      "Solves an deeply emotional, high-severity human need (health and longevity)",
      "Exceptional customer loyalty and willingness to pay premium prices",
      "Strong opportunity for community building and user-generated growth"
    ],
    weaknesses: [
      "Strict compliance issues (HIPAA, privacy) and liability concerns",
      "High natural churn; users often drop off when fitness habits get hard",
      "Fierce competition from thousands of fitness apps and celebrity influencers"
    ],
    parameters: {
      marketDemand: 9,
      executionComplexity: 7,
      uniqueness: 6,
      scalability: 8,
      monetization: 8,
      problemSeverity: 9
    },
    overviewTemplates: [
      "A high-empathy idea with strong business fundamentals. People prioritize their health above almost everything else. Your biggest challenge is retention; building interactive loops, social streaks, or coach-led accountability will be key to success.",
      "A deeply impactful concept. Because trust is paramount in wellness, you should seek scientific backing or expert advisors early on. Start with a simple, high-frequency utility to secure a spot in your user's daily routine."
    ]
  },
  {
    keywords: ["green", "climate", "sustainability", "eco", "recycle", "carbon", "solar", "energy", "clean"],
    titleTemplate: "Sustainable Eco-[Concept]",
    strengths: [
      "Massive macro tailwinds from government subsidies, tax breaks, and ESG mandates",
      "High consumer preference and brand affinity for authentic eco-friendly startups",
      "Untapped business markets as corporations face strict emissions reporting deadlines"
    ],
    weaknesses: [
      "Can require physical infrastructure or hardware, driving up capital requirements",
      "Long ROI payback periods that test early investor patience",
      "Risk of 'greenwashing' skepticism; requires absolute transparency and verification"
    ],
    parameters: {
      marketDemand: 8,
      executionComplexity: 8,
      uniqueness: 8,
      scalability: 7,
      monetization: 7,
      problemSeverity: 8
    },
    overviewTemplates: [
      "A timely and highly necessary innovation. Climate tech is experiencing massive inflows of capital. By focusing on measurable carbon reduction or resource savings, you can pitch to both eco-conscious consumers and compliance-driven enterprises.",
      "An excellent modern play. Combining economic savings with environmental benefits is the ultimate startup sweet spot. Focus on explaining the direct financial payback alongside the positive green impact."
    ]
  },
  {
    keywords: ["learn", "education", "edtech", "school", "tutoring", "student", "class", "course", "skill"],
    titleTemplate: "Interactive [Concept] Platform",
    strengths: [
      "Solves a direct economic need for career advancement and self-improvement",
      "High scalability through video, interactive content, or AI tutoring systems",
      "Warm brand perception which drives organic teacher/student word-of-mouth"
    ],
    weaknesses: [
      "Low barriers to entry lead to thousands of free, alternative educational channels",
      "High student churn once the specific course or learning milestone is complete",
      "School district sales (B2G/K-12) are notoriously slow, bureaucratic, and seasonal"
    ],
    parameters: {
      marketDemand: 7,
      executionComplexity: 5,
      uniqueness: 6,
      scalability: 8,
      monetization: 6,
      problemSeverity: 7
    },
    overviewTemplates: [
      "An inspiring educational play. The key to EdTech success is gamification and proven efficacy. If you can show that students learn 3x faster or secure a 20% higher salary, you can charge premium prices with low customer acquisition costs.",
      "A scalable knowledge business. Rather than general education, focus on 'unbundled' high-ROI vocational skills (e.g., prompt engineering, micro-welding) where student motivation is extremely high and directly tied to income."
    ]
  },
  {
    keywords: ["finance", "fintech", "invest", "budget", "payment", "bank", "wealth", "tax", "accounting", "money"],
    titleTemplate: "Sleek FinTech [Concept]",
    strengths: [
      "Extremely lucrative monetization through transaction splits, interest, or asset fees",
      "High-utility value proposition (helping users directly save, invest, or make money)",
      "Excellent viral growth opportunities through peer sharing and bill-splitting"
    ],
    weaknesses: [
      "Incredibly dense regulatory compliance, licensing, and insurance requirements",
      "Extremely high target for hackers; requires top-tier, bank-grade cybersecurity",
      "Zero customer tolerance for payment failures, balance errors, or server downtime"
    ],
    parameters: {
      marketDemand: 8,
      executionComplexity: 8,
      uniqueness: 6,
      scalability: 9,
      monetization: 9,
      problemSeverity: 8
    },
    overviewTemplates: [
      "A massive financial opportunity. Fintech continues to disrupt traditional banks with superior, delightful user experiences. Start by partnering with an established 'banking-as-a-service' provider to speed up launch while maintaining legal compliance.",
      "A high-leverage concept. Directly touching the flow of money guarantees high customer attention. Keep your initial feature set tiny and ultra-secure to build trust, then expand into secondary financial instruments."
    ]
  }
];

// Fallback template for any other idea
const FALLBACK_TEMPLATE: ThemeTemplate = {
  keywords: [],
  titleTemplate: "Custom [Concept]",
  strengths: [
    "Targets a clear, specific customer profile with focused needs",
    "Lean software foundation allows for rapid pivoting and feature deployment",
    "Lower initial competition compared to major tech buzzword sectors"
  ],
  weaknesses: [
    "Market size might be initially limited, requiring strategic expansion",
    "Requires significant customer education to explain the novel value proposition",
    "Bootstrapping organic traffic will be slow without a dedicated content engine"
  ],
  parameters: {
    marketDemand: 7,
    executionComplexity: 6,
    uniqueness: 7,
    scalability: 7,
    monetization: 7,
    problemSeverity: 6
  },
  overviewTemplates: [
    "A creative and highly tailored concept. By avoiding crowded tech arenas, you can focus on executing a pristine user experience for your early evangelists. Keep development simple and use direct feedback to guide your roadmap.",
    "A promising niche play. To validate this successfully, speak directly with 15 potential customers to ensure they have an active budget to solve this exact problem. Start with a simple landing page and waitlist."
  ]
};

// Generates an Idea object based on description
export function analyzeStartupIdea(description: string): Idea {
  const descLower = description.toLowerCase();
  
  // Find all matching templates
  const matches = THEME_TEMPLATES.filter(t => 
    t.keywords.some(kw => descLower.includes(kw))
  );

  // If no match, use fallback
  const base = matches.length > 0 ? matches[0] : FALLBACK_TEMPLATE;

  // Mix scores slightly to make them feel alive (random factor of -1 to +1)
  const randomizeScore = (score: number) => {
    const val = score + Math.floor(Math.random() * 3) - 1;
    return Math.max(1, Math.min(10, val));
  };

  const parameters: IdeaParameters = {
    marketDemand: randomizeScore(base.parameters.marketDemand),
    executionComplexity: randomizeScore(base.parameters.executionComplexity),
    uniqueness: randomizeScore(base.parameters.uniqueness),
    scalability: randomizeScore(base.parameters.scalability),
    monetization: randomizeScore(base.parameters.monetization),
    problemSeverity: randomizeScore(base.parameters.problemSeverity),
  };

  // Calculate overall score (weighted)
  // marketDemand (25%), monetization (20%), scalability (15%), severity (15%), uniqueness (15%), executionComplexity (10% - lower complexity is better, so 11 - complexity)
  const weighted = (
    parameters.marketDemand * 2.5 +
    parameters.monetization * 2.0 +
    parameters.scalability * 1.5 +
    parameters.problemSeverity * 1.5 +
    parameters.uniqueness * 1.5 +
    (11 - parameters.executionComplexity) * 1.0
  );

  const overallScore = Math.max(30, Math.min(98, Math.round(weighted)));

  // Potential label
  let potentialLabel = "Moderate Potential";
  if (overallScore >= 85) potentialLabel = "Exceptional Fit";
  else if (overallScore >= 75) potentialLabel = "High Potential";
  else if (overallScore >= 65) potentialLabel = "Strong Niche";

  // Strengths & Weaknesses
  let strengths = [...base.strengths];
  let weaknesses = [...base.weaknesses];

  // If we matched secondary templates, add one strength/weakness from them
  if (matches.length > 1) {
    strengths.push(matches[1].strengths[0]);
    weaknesses.push(matches[1].weaknesses[0]);
  }

  // Auto-generate title
  let title = "My Startup Idea";
  const words = description.split(/\s+/).filter(w => w.length > 3);
  if (words.length > 0) {
    // Clean up words to make a nice title
    const firstTwo = words.slice(0, 3).map(w => w.replace(/[^a-zA-Z0-9]/g, "")).map(w => w.charAt(0).toUpperCase() + w.slice(1));
    title = firstTwo.join(" ");
    if (words.length > 3) title += " Service";
  }

  // Refine title template if available
  if (base.titleTemplate) {
    const concept = title.replace("Service", "").trim() || "Concept";
    title = base.titleTemplate.replace("[Concept]", concept);
  }

  // Get overview template
  const idx = Math.floor(Math.random() * base.overviewTemplates.length);
  const overview = base.overviewTemplates[idx] || base.overviewTemplates[0];

  const today = new Date();
  const dateStr = `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}`;

  return {
    id: `idea-${generateId()}`,
    title,
    description,
    date: dateStr,
    overallScore,
    potentialLabel,
    strengths,
    weaknesses,
    notes: "",
    parameters,
    overview
  };
}
