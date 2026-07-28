

export interface ReviewIdea {
  id: string;
  title: string;
  tagline: string;
  reviewMode: string;

  problem: string;
  solution: string;
  targetAudience: string;
  currentStage: string;

  founderQuestions: string[];
  userId?: string | null;
  memberId?: number | null;
}

export const reviewIdeas: ReviewIdea[] = [
  {
    id: "1",
    title: "AI Co-founder for Solopreneurs",
    tagline: "Helping founders validate startup ideas faster.",
    reviewMode: "Devil's Advocate",

    problem:
      "Non-technical founders often spend months building products before discovering there isn't enough demand. They struggle to get honest, structured feedback early in the process.",

    solution:
      "Reality Check is a platform where founders submit startup ideas and receive structured, high-quality feedback from other founders, professionals, and AI before they start building.",

    targetAudience:
      "First-time founders, solo founders, and students exploring startup ideas.",

    currentStage:
      "Idea Stage",

    founderQuestions: [
      "What is the biggest flaw you see in this idea?",
      "Would this stand out from existing competitors?",
      "What is the biggest execution risk?"
    ]
  },

  {
    id: "2",
    title: "College Notes Marketplace",
    tagline: "Buy and sell verified student notes.",
    reviewMode: "General Review",

    problem:
      "Students often waste time searching for reliable notes before exams, while students with good notes have no easy way to monetize them.",

    solution:
      "A marketplace where verified students can upload, buy and sell notes with ratings and quality verification.",

    targetAudience:
      "College students.",

    currentStage:
      "MVP",

    founderQuestions: [
      "Would students actually pay for notes?",
      "How would you attract the first 100 users?",
      "What would stop competitors from copying this?"
    ]
  },

  {
    id: "3",
    title: "Fitness Accountability App",
    tagline: "Lose money when you skip the gym.",
    reviewMode: "General Review",

    problem:
      "People struggle to stay consistent with workouts because there are few real consequences for skipping them.",

    solution:
      "Users deposit money before starting a fitness challenge. Missing workouts results in losing part of the deposit.",

    targetAudience:
      "Gym-goers and people trying to build healthy habits.",

    currentStage:
      "Prototype",

    founderQuestions: [
      "Would you pay for this?",
      "Is losing money enough motivation?",
      "How would you price this?"
    ]
  }
];