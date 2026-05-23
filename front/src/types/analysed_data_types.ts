export type EvaluationBullet = string; // each ≤ 120 characters
export type IIvaluationCriteria = {
  team: {
    points: EvaluationBullet[];
    confidence: number;
  };
  market: {
    points: EvaluationBullet[];
    confidence: number;
  };
  traction: {
    points: EvaluationBullet[];
    confidence: number;
  };
  unitEconomics: {
    points: EvaluationBullet[];
    confidence: number;
  };
  moat: {
    points: EvaluationBullet[];
    confidence: number;
  };
  dueDiligenceFocus: {
    points: EvaluationBullet[];
    confidence: number;
  };
};

type IInvestmentProfile = {
  stages: string[];
  sectors: string[];
  geographies: string[];
  thesis: string[];
  portfolioExamples: string[];
};

type IRiskAppetite = {
  riskTolerance: {
    value: string;
    analysis: string;
    confidence: number;
  };
  returnTargets: {
    analysis: string;
    confidence: number;
  };
  dealPace: {
    value: string;
    analysis: string;
    confidence: number;
  };
};

type IAnalysisInvestorProfile = {
  name: string;
  firm: string;
  role: string;
  type: string;
  summary: string;
  confidence: number;
};

type IPsychologicalProfile = {
  personalityTraits: any[];
  decisionMakingStyle: string;
  communicationPreferences: string;
  persuasionLevers: any[];
  analysis: string;
  confidence: number;
};

type IEngagementStrategy = {
  toneAndStyle: string;
  keyMessages: string[];
  storytellingAngle: string;
  valuePropositionFocus: string;
  bestApproachTactics: string[];
  analysis: string;
  confidence: number;
};

export type AnalysedDataInvestor = {
  profile: IAnalysisInvestorProfile;
  investmentProfile: IInvestmentProfile;
  evaluationCriteria: IIvaluationCriteria;
  riskAppetite: IRiskAppetite;
  dealBreakers: {
    analysis: string;
  }[];
  alignmentSignals: {
    analysis: string;
  }[];
  psychologicalProfile: IPsychologicalProfile;
  engagementStrategy: IEngagementStrategy;
  nextSteps: {
    analysis: string;
  }[];
  suggestedMaterials: {
    analysis: string;
  }[];
};

////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////
export type AnalysedDataCofounder = {
  profile: {
    name: string;
    currentCompany: string;
    roleInterest: string;
    type: string;
    confidence: number;
    summary: string;
  };
  skillsExperience: {
    technical: {
      skill: string;
      explanation: string;
    }[];
    business: {
      skill: string;
      explanation: string;
    }[];
    product: {
      skill: string;
      explanation: string;
    }[];
    domainExpertise: {
      area: string;
      explanation: string;
    }[];
  };
  motivationsValues: {
    aspirations: {
      aspiration: string;
      explanation: string;
    }[];
    values: {
      value: string;
      explanation: string;
    }[];
    interests: {
      interest: string;
      explanation: string;
    }[];
    personalityTraits: {
      trait: string;
      explanation: string;
    }[];
  };
  workingStyle: {
    style: string[];
    availability: {
      value: string;
      explanation: string;
    };
    preferredResponsibilities: {
      responsibility: string;
      explanation: string;
    }[];
  };
  partnershipFit: {
    complementarySkills: {
      skill: string;
      explanation: string;
    }[];
    nonNegotiables: {
      point: string;
      explanation: string;
    }[];
    concerns: {
      concern: string;
      explanation: string;
    }[];
  };
  psychologicalProfile: {
    communicationStyle: string;
    decisionMakingStyle: string;
    persuasionTriggers: any[];
    analysis: string;
  };
  engagementStrategy: {
    toneAndStyle: string;
    keyMessages: any[];
    storytellingAngle: string;
    valuePropositionFocus: string;
    bestApproachTactics: any[];
    analysis: string;
  };
  nextSteps: {
    step: string;
    explanation: string;
  }[];
  suggestedMaterials: {
    material: string;
    explanation: string;
  }[];
};

///////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////
export type AnalysedDataClient = {
  profile: {
    name: string;
    company: string;
    role: string;
    industry: string;
    type: string;
    confidence: number;
    summary: string;
  };
  businessContext: {
    painPoints: ClientPainPoint[];
    kpis: ClientKpi[];
    currentTools: ClientTool[];
    budgetRange: ClientBudgetRange;
    decisionMakers: ClientDecisionMaker[];
  };
  buyingProcess: {
    timeline: ClientTimeline;
    procurementSteps: ClientProcurementStep[];
    securityRequirements: ClientSecurityRequirement[];
  };

  valueDrivers: {
    roiHypotheses: ClientRoiHypothesis[];
    successCriteria: ClientSuccessCriterion[];
  };
  objections: ClientObjection[];
  alignmentSignals: ClientAlignmentSignal[];
  psychologicalProfile: {
    personalityTraits: string[];
    communicationStyle: string;
    decisionMakingStyle: string;
    persuasionTriggers: string[];
    analysis: string;
  };
  engagementStrategy: {
    toneAndStyle: string;
    keyMessages: string[];
    storytellingAngle: string;
    valuePropositionFocus: string;
    bestApproachTactics: string[];
    analysis: string;
  };
  nextSteps: ClientNextStep[];
  suggestedMaterials: ClientSuggestedMaterial[];
};

// Exported granular types for autocompletion in UI code
export type ClientPainPoint = { point: string; explanation: string };
export type ClientKpi = { kpi: string; explanation: string };
export type ClientTool = { tool: string; explanation: string };
export type ClientBudgetRange = { value: string; explanation: string };
export type ClientDecisionMaker = {
  name: string;
  role: string;
  influence: string;
};
export type ClientTimeline = { step: string; explanation: string };
export type ClientProcurementStep = { step: string; explanation: string };
export type ClientSecurityRequirement = {
  requirement: string;
  explanation: string;
};
export type ClientRoiHypothesis = { hypothesis: string; explanation: string };
export type ClientSuccessCriterion = { criteria: string; explanation: string };
export type ClientObjection = { objection: string; explanation: string };
export type ClientAlignmentSignal = { signal: string; explanation: string };
export type ClientNextStep = { step: string; explanation: string };
export type ClientSuggestedMaterial = { material: string; explanation: string };
