export interface AIConsultRequest {
  category: 'patent' | 'trademark' | 'design' | 'general';
  title: string;
  description: string;
  isPriorChecked: boolean;
}

export interface AIConsultResponse {
  suitabilityScore: number;
  coreEfficiency: string;
  potentialObstacles: string[];
  niceClassOrIPC: string;
  recommendedStrategy: string;
  consultantOpinion: string;
  nextSteps: string[];
}

export type ActiveSection = 'home' | 'profile' | 'practice' | 'ai-check' | 'contact';
