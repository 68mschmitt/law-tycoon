// Game Types

export type MatterPhase = 
  | 'intake'
  | 'conflicts'
  | 'engaged'
  | 'discovery'
  | 'motions'
  | 'trial'
  | 'resolved';

export type RiskLevel = 'Low' | 'Medium' | 'High';

export type PracticeArea = 
  | 'Commercial Litigation'
  | 'Employment Law'
  | 'Corporate'
  | 'Insurance Defense'
  | 'Real Estate';

export interface Client {
  id: string;
  name: string;
  matterType: string;
  estimatedValue: number;
  risk: RiskLevel;
  description?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: 'Partner' | 'Associate' | 'Paralegal';
  skill: number;
  efficiency: number;
  hourlyRate: number;
  stressTolerance: number;
  currentStress: number;
}

export interface Matter {
  id: string;
  clientName: string;
  opponentName?: string;
  practiceArea: PracticeArea;
  phase: MatterPhase;
  budget: number;
  wip: number;
  writeOffs: number;
  billingRates: {
    partner: number;
    associate: number;
    paralegal: number;
  };
  team: string[];
  taskAllocation: {
    research: number;
    depositions: number;
    drafting: number;
    strategy: number;
  };
  createdAt: Date;
}

export interface TimeEntry {
  id: string;
  staffId: string;
  staffName: string;
  staffRole: string;
  matterId: string;
  hours: number;
  description: string;
  warnings: string[];
}

export interface CalendarEvent {
  id: string;
  matterId: string;
  title: string;
  date: Date;
  type: 'deadline' | 'deposition' | 'hearing' | 'meeting';
  urgent: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  school: string;
  role: 'Partner' | 'Associate' | 'Paralegal';
  skill: number;
  efficiency: number;
  salary: number;
  specialization?: string;
}

export interface ConflictResult {
  hasConflict: boolean;
  conflictingParty?: string;
  waivable: boolean;
  description: string;
}

export interface GameMetrics {
  cash: number;
  wip: number;
  ar: number;
  reputation: number;
  complianceRisk: RiskLevel;
}

export interface GameDate {
  year: number;
  month: number;
  day: number;
  hour: number;
}

export type GameSpeed = 0 | 1 | 2 | 3;

export type PanelType = 
  | 'intake'
  | 'intake-demo'
  | 'matters'
  | 'conflicts'
  | 'calendar'
  | 'recruiting'
  | 'compliance'
  | 'timekeeping'
  | 'billing';

export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  highlightSelector?: string;
  position: 'center' | 'top' | 'bottom' | 'left' | 'right';
}

// Demo Mode Types

export type DemoPhase = 'guided' | 'supported' | 'independent';
export type DemoAction = 'accept' | 'decline' | 'waive' | 'override';
export type FeedbackOutcome = 'good' | 'bad' | 'missed' | 'warning' | 'neutral';

export interface FeedbackDetail {
  label: string;
  value: string;
  bar?: number; // Optional progress bar percentage
}

export interface FeedbackText {
  title: string;
  outcome: FeedbackOutcome;
  message: string;
  details: FeedbackDetail[];
  tip: string;
}

export interface DemoClientHint {
  positives: string[];
  concerns: string[];
  verdict: string;
}

export interface DemoConflictDetails {
  conflictingParty: string;
  reason: string;
  isWaivable: boolean;
}

export interface DemoClient extends Client {
  teachingPurpose: string;
  correctAnswer: DemoAction;
  phase: DemoPhase;
  redFlags: string[];
  hiddenAttributes: {
    caseStrength: number;
    paymentReliability: 'low' | 'medium' | 'high';
    complexity: 'low' | 'medium' | 'high' | 'very-high';
    reputationImpact: number;
    effectiveValue?: number; // For cases where actual value differs from estimated
  };
  hint?: DemoClientHint;
  hasConflict?: boolean;
  conflictDetails?: DemoConflictDetails;
  feedbackText: {
    accept: FeedbackText;
    decline: FeedbackText;
    waive?: FeedbackText;
  };
  points: {
    accept: number;
    decline: number;
    waive?: number;
  };
}

export interface DemoTutorialStep {
  id: string;
  clientId: string;
  step: number;
  title: string;
  description: string;
  bullets?: string[];
  position: 'center' | 'top' | 'bottom' | 'left' | 'right';
  highlightSelector?: string;
  blocking: boolean;
  forceAction?: DemoAction;
  triggeredBy?: string;
  buttonText: string;
}

export interface DemoDecision {
  clientId: string;
  clientName: string;
  action: DemoAction;
  points: number;
  wasCorrect: boolean;
  hintsUsed: number;
}

export interface DemoState {
  isActive: boolean;
  currentClientIndex: number;
  currentTutorialStep: number | null;
  score: number;
  hintsUsed: number;
  decisions: DemoDecision[];
  showingFeedback: boolean;
  currentFeedback: FeedbackText | null;
  showingHint: boolean;
  showingConflict: boolean;
  isComplete: boolean;
}
