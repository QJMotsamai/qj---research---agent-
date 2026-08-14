export interface ResearchFinding {
  title: string;
  description: string;
  significance: 'High' | 'Medium' | 'Emerging';
  evidenceType?: 'Source-Derived' | 'AI Synthesis / Inference';
  sourceReference?: string;
}

export interface ResearchOpportunity {
  area: string;
  description: string;
  potentialImpact: string;
}

export interface ResearchChallenge {
  challenge: string;
  impact: string;
  mitigation?: string;
}

export interface ResearchRecommendation {
  priority: 'Immediate' | 'Short-Term' | 'Long-Term';
  action: string;
  rationale: string;
}

export interface ResearchSource {
  title: string;
  url?: string;
  authorOrSource?: string;
  domain?: string;
  type: 'Web Grounded' | 'AI Knowledge Only' | 'Academic Literature' | 'Industry Benchmark';
  relevantInfo?: string; // Specific information / facts extracted and used in the answer
  notes?: string;
}

export interface ResearchReport {
  id: string;
  topic: string;
  timestamp: string;
  executiveSummary: string;
  keyFindings: ResearchFinding[];
  opportunities: ResearchOpportunity[];
  challenges: ResearchChallenge[];
  recommendations: ResearchRecommendation[];
  sources: ResearchSource[];
  limitations: {
    dataCutoffOrScope: string;
    uncertainties: string[];
    syntheticNotice: string;
    webRetrievalNotice?: string;
  };
  methodology: {
    mode: 'comprehensive' | 'executive' | 'technical';
    groundingUsed: boolean;
    researchModeLabel: 'Web/retrieved sources' | 'AI knowledge only';
    model: string;
    searchQueries?: string[];
  };
}

export interface ResearchRequestOptions {
  topic: string;
  mode: 'comprehensive' | 'executive' | 'technical';
  enableWebGrounding: boolean;
  focusContext?: string;
}

