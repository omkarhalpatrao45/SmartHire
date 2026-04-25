export interface Candidate {
  id: string;
  rank: number;
  name: string;
  email: string;
  phone: string;
  score: number;
  skillsMatch: number;
  reason: string;
  recommendation: 'Shortlist' | 'Hold' | 'Reject';
  experience?: number;
  skills: string[];
  timeline: { company: string; role: string; duration: string }[];
  scoreBreakdown: {
    experience: number;
    projects: number;
    certifications: number;
    education: number;
  };
  aiReasoning: {
    whyRanked: string;
    strengths: string[];
    gaps: string[];
    risks: string[];
  };
}

export const experiencedCandidates: Candidate[] = [];

export const fresherCandidates: Candidate[] = [];

