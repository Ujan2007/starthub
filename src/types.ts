export interface IdeaParameters {
  marketDemand: number;
  executionComplexity: number;
  uniqueness: number;
  scalability: number;
  monetization: number;
  problemSeverity: number;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  date: string;
  overallScore: number;
  potentialLabel: string;
  strengths: string[];
  weaknesses: string[];
  notes: string;
  parameters: IdeaParameters;
  overview: string;
}

