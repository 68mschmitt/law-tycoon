import { create } from 'zustand';
import { 
  GameMetrics, 
  GameDate, 
  GameSpeed, 
  PanelType, 
  Matter, 
  Client, 
  StaffMember,
  TimeEntry,
  CalendarEvent,
  Candidate,
  ConflictResult
} from '../types';
import { mockClients, mockCandidates } from '../data/mockClients';
import { mockMatters, mockTimeEntries, mockCalendarEvents } from '../data/mockMatters';
import { mockStaff } from '../data/mockStaff';

interface GameState {
  // Core metrics
  metrics: GameMetrics;
  
  // Time
  gameDate: GameDate;
  gameSpeed: GameSpeed;
  
  // UI State
  activePanel: PanelType;
  selectedMatterId: string | null;
  selectedClientId: string | null;
  showConflictCheck: boolean;
  pendingClient: Client | null;
  
  // Tutorial
  tutorialActive: boolean;
  tutorialStep: number;
  
  // Data
  intakeQueue: Client[];
  matters: Matter[];
  staff: StaffMember[];
  timeEntries: TimeEntry[];
  calendarEvents: CalendarEvent[];
  candidates: Candidate[];
  
  // Notifications
  notifications: { panel: PanelType; count: number }[];
  
  // Actions
  setActivePanel: (panel: PanelType) => void;
  setGameSpeed: (speed: GameSpeed) => void;
  advanceTime: () => void;
  selectMatter: (matterId: string | null) => void;
  selectClient: (clientId: string | null) => void;
  acceptClient: (clientId: string) => void;
  declineClient: (clientId: string) => void;
  checkConflicts: (client: Client) => ConflictResult;
  resolveConflict: (action: 'waive' | 'decline' | 'override') => void;
  closeConflictCheck: () => void;
  updateTaskAllocation: (matterId: string, task: string, value: number) => void;
  hireCandidate: (candidateId: string) => void;
  writeDownTime: (entryId: string, newHours: number) => void;
  
  // Tutorial
  nextTutorialStep: () => void;
  skipTutorial: () => void;
  
  // Metrics updates
  updateMetrics: (updates: Partial<GameMetrics>) => void;
}

const initialMetrics: GameMetrics = {
  cash: 245000,
  wip: 210000,
  ar: 89000,
  reputation: 72,
  complianceRisk: 'Low'
};

const initialDate: GameDate = {
  year: 2024,
  month: 5,
  day: 8,
  hour: 9
};

export const useGameStore = create<GameState>((set, get) => ({
  // Initial state
  metrics: initialMetrics,
  gameDate: initialDate,
  gameSpeed: 0, // Start paused
  activePanel: 'intake',
  selectedMatterId: 'matter-1',
  selectedClientId: null,
  showConflictCheck: false,
  pendingClient: null,
  tutorialActive: true,
  tutorialStep: 0,
  
  intakeQueue: mockClients.slice(0, 3),
  matters: mockMatters,
  staff: mockStaff,
  timeEntries: mockTimeEntries,
  calendarEvents: mockCalendarEvents,
  candidates: mockCandidates,
  
  notifications: [
    { panel: 'intake', count: 3 },
    { panel: 'timekeeping', count: 2 },
    { panel: 'calendar', count: 1 }
  ],
  
  // Actions
  setActivePanel: (panel) => set({ activePanel: panel, selectedClientId: null }),
  
  setGameSpeed: (speed) => set({ gameSpeed: speed }),
  
  advanceTime: () => {
    const { gameDate, gameSpeed, metrics } = get();
    if (gameSpeed === 0) return;
    
    const hoursToAdvance = gameSpeed;
    let newHour = gameDate.hour + hoursToAdvance;
    let newDay = gameDate.day;
    let newMonth = gameDate.month;
    let newYear = gameDate.year;
    
    while (newHour >= 18) { // End of work day
      newHour = 9; // Start of next work day
      newDay++;
      
      // Simulate daily WIP increase
      const wipIncrease = Math.floor(Math.random() * 5000) + 2000;
      set((state) => ({
        metrics: {
          ...state.metrics,
          wip: state.metrics.wip + wipIncrease
        }
      }));
    }
    
    if (newDay > 30) {
      newDay = 1;
      newMonth++;
      
      // Monthly billing - convert some WIP to AR
      const billedAmount = Math.floor(metrics.wip * 0.3);
      set((state) => ({
        metrics: {
          ...state.metrics,
          wip: state.metrics.wip - billedAmount,
          ar: state.metrics.ar + billedAmount
        }
      }));
    }
    
    if (newMonth > 12) {
      newMonth = 1;
      newYear++;
    }
    
    // Random cash collection
    if (Math.random() < 0.1) {
      const collected = Math.floor(Math.random() * 20000) + 5000;
      set((state) => ({
        metrics: {
          ...state.metrics,
          cash: state.metrics.cash + collected,
          ar: Math.max(0, state.metrics.ar - collected)
        }
      }));
    }
    
    // Random matter phase progression
    if (Math.random() < 0.05) {
      const phases = ['intake', 'conflicts', 'engaged', 'discovery', 'motions', 'trial', 'resolved'] as const;
      set((state) => ({
        matters: state.matters.map(m => {
          const currentIdx = phases.indexOf(m.phase);
          if (currentIdx < phases.length - 1 && Math.random() < 0.3) {
            return { ...m, phase: phases[currentIdx + 1] };
          }
          return m;
        })
      }));
    }
    
    set({
      gameDate: {
        year: newYear,
        month: newMonth,
        day: newDay,
        hour: newHour
      }
    });
  },
  
  selectMatter: (matterId) => set({ selectedMatterId: matterId }),
  
  selectClient: (clientId) => set({ selectedClientId: clientId }),
  
  acceptClient: (clientId) => {
    const { intakeQueue } = get();
    const client = intakeQueue.find(c => c.id === clientId);
    if (client) {
      set({ pendingClient: client, showConflictCheck: true });
    }
  },
  
  declineClient: (clientId) => {
    set((state) => ({
      intakeQueue: state.intakeQueue.filter(c => c.id !== clientId),
      notifications: state.notifications.map(n => 
        n.panel === 'intake' ? { ...n, count: Math.max(0, n.count - 1) } : n
      )
    }));
    
    // Add a new client after a short delay simulation
    setTimeout(() => {
      const availableClients = mockClients.filter(
        c => !get().intakeQueue.find(q => q.id === c.id)
      );
      if (availableClients.length > 0) {
        const newClient = availableClients[Math.floor(Math.random() * availableClients.length)];
        set((state) => ({
          intakeQueue: [...state.intakeQueue, newClient],
          notifications: state.notifications.map(n => 
            n.panel === 'intake' ? { ...n, count: n.count + 1 } : n
          )
        }));
      }
    }, 2000);
  },
  
  checkConflicts: (client) => {
    // Simulate conflict checking
    const hasConflict = client.name === 'Apex Manufacturing';
    return {
      hasConflict,
      conflictingParty: hasConflict ? 'Delta Steel (Former Client)' : undefined,
      waivable: hasConflict,
      description: hasConflict 
        ? 'Former representation of opposing party. Written consent required.'
        : 'No conflicts identified.'
    };
  },
  
  resolveConflict: (action) => {
    const { pendingClient, metrics } = get();
    if (!pendingClient) return;
    
    if (action === 'decline') {
      set((state) => ({
        intakeQueue: state.intakeQueue.filter(c => c.id !== pendingClient.id),
        showConflictCheck: false,
        pendingClient: null
      }));
      return;
    }
    
    // Create new matter
    const newMatter: Matter = {
      id: `matter-${Date.now()}`,
      clientName: pendingClient.name,
      practiceArea: 'Commercial Litigation',
      phase: 'engaged',
      budget: pendingClient.estimatedValue * 3,
      wip: 0,
      writeOffs: 0,
      billingRates: { partner: 650, associate: 400, paralegal: 150 },
      team: ['staff-1', 'staff-2'],
      taskAllocation: { research: 25, depositions: 25, drafting: 25, strategy: 25 },
      createdAt: new Date()
    };
    
    let newRisk = metrics.complianceRisk;
    if (action === 'override') {
      newRisk = metrics.complianceRisk === 'Low' ? 'Medium' : 'High';
    }
    
    set((state) => ({
      matters: [...state.matters, newMatter],
      intakeQueue: state.intakeQueue.filter(c => c.id !== pendingClient.id),
      showConflictCheck: false,
      pendingClient: null,
      metrics: { ...state.metrics, complianceRisk: newRisk },
      notifications: state.notifications.map(n => 
        n.panel === 'intake' ? { ...n, count: Math.max(0, n.count - 1) } : n
      )
    }));
  },
  
  closeConflictCheck: () => set({ showConflictCheck: false, pendingClient: null }),
  
  updateTaskAllocation: (matterId, task, value) => {
    set((state) => ({
      matters: state.matters.map(m => {
        if (m.id === matterId) {
          return {
            ...m,
            taskAllocation: {
              ...m.taskAllocation,
              [task]: value
            }
          };
        }
        return m;
      })
    }));
  },
  
  hireCandidate: (candidateId) => {
    const { candidates, metrics } = get();
    const candidate = candidates.find(c => c.id === candidateId);
    if (!candidate) return;
    
    const newStaff: StaffMember = {
      id: `staff-${Date.now()}`,
      name: candidate.name.split(' ')[1] || candidate.name,
      role: candidate.role,
      skill: candidate.skill,
      efficiency: candidate.efficiency,
      hourlyRate: candidate.role === 'Partner' ? 650 : candidate.role === 'Associate' ? 400 : 150,
      stressTolerance: 70,
      currentStress: 20
    };
    
    set((state) => ({
      staff: [...state.staff, newStaff],
      candidates: state.candidates.filter(c => c.id !== candidateId),
      metrics: {
        ...state.metrics,
        cash: metrics.cash - Math.floor(candidate.salary * 0.1) // Signing bonus
      }
    }));
  },
  
  writeDownTime: (entryId, newHours) => {
    set((state) => ({
      timeEntries: state.timeEntries.map(e => 
        e.id === entryId ? { ...e, hours: newHours, warnings: [] } : e
      )
    }));
  },
  
  // Tutorial
  nextTutorialStep: () => {
    const { tutorialStep } = get();
    if (tutorialStep >= 6) {
      set({ tutorialActive: false, tutorialStep: 0, gameSpeed: 1 });
    } else {
      set({ tutorialStep: tutorialStep + 1 });
    }
  },
  
  skipTutorial: () => set({ tutorialActive: false, gameSpeed: 1 }),
  
  updateMetrics: (updates) => {
    set((state) => ({
      metrics: { ...state.metrics, ...updates }
    }));
  }
}));
