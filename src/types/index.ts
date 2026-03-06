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
