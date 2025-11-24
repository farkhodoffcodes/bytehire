export interface Candidate {
  id: string;
  name: string;
  role: string;
  location: string;
  matchScore: number;
  skills: string[];
  bio: string;
}

export interface SearchParams {
  specialization: string;
  region: string;
  useAI: boolean;
}