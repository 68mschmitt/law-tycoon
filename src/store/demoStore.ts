import { create } from 'zustand';
import { DemoState, DemoAction, DemoDecision, FeedbackText } from '../types';
import { demoClients, demoTutorialSteps } from '../data/demoClients';

interface DemoStore extends DemoState {
  // Actions
  startDemo: () => void;
  resetDemo: () => void;
  
  // Tutorial
  advanceTutorial: () => void;
  skipTutorial: () => void;
  
  // Client actions
  makeDecision: (action: DemoAction) => void;
  closeFeedback: () => void;
  
  // Hints
  showHint: () => void;
  hideHint: () => void;
  
  // Conflict
  showConflictModal: () => void;
  hideConflictModal: () => void;
  resolveConflict: (action: 'decline' | 'waive' | 'override') => void;
  
  // Computed
  getCurrentClient: () => typeof demoClients[0] | null;
  getCurrentTutorialSteps: () => typeof demoTutorialSteps;
  getProgress: () => { current: number; total: number; percentage: number };
  getMaxScore: () => number;
}

const initialState: DemoState = {
  isActive: false,
  currentClientIndex: 0,
  currentTutorialStep: 0,
  score: 0,
  hintsUsed: 0,
  decisions: [],
  showingFeedback: false,
  currentFeedback: null,
  showingHint: false,
  showingConflict: false,
  isComplete: false,
};

export const useDemoStore = create<DemoStore>((set, get) => ({
  ...initialState,

  startDemo: () => {
    set({
      ...initialState,
      isActive: true,
      currentTutorialStep: 0,
    });
  },

  resetDemo: () => {
    set(initialState);
  },

  advanceTutorial: () => {
    const { currentClientIndex, currentTutorialStep } = get();
    const currentClient = demoClients[currentClientIndex];
    
    if (!currentClient) return;
    
    // Find tutorial steps for current client
    const clientTutorials = demoTutorialSteps.filter(
      t => t.clientId === currentClient.id
    );
    
    if (currentTutorialStep === null) {
      set({ currentTutorialStep: null });
      return;
    }
    
    // Find current step index within client's tutorials
    const currentStepData = clientTutorials[currentTutorialStep];
    
    if (!currentStepData) {
      set({ currentTutorialStep: null });
      return;
    }
    
    // Move to next step or clear tutorial
    const nextStep = currentTutorialStep + 1;
    if (nextStep < clientTutorials.length) {
      set({ currentTutorialStep: nextStep });
    } else {
      // If this step has a forced action, clear tutorial so player can act
      // Otherwise just clear it
      set({ currentTutorialStep: null });
    }
  },

  skipTutorial: () => {
    set({ currentTutorialStep: null });
  },

  makeDecision: (action: DemoAction) => {
    const { currentClientIndex, score, decisions, currentTutorialStep } = get();
    const currentClient = demoClients[currentClientIndex];
    
    if (!currentClient) return;

    // Handle conflict case - redirect to conflict modal
    if (action === 'accept' && currentClient.hasConflict) {
      set({ showingConflict: true });
      return;
    }
    
    // Calculate points - only accept and decline are valid here
    const pointKey = action as 'accept' | 'decline';
    const pointsEarned = currentClient.points[pointKey] ?? 0;
    const hintPenalty = get().showingHint ? 2 : 0;
    const finalPoints = pointsEarned - hintPenalty;
    
    // Determine if correct
    const wasCorrect = action === currentClient.correctAnswer;
    
    // Get feedback
    const feedbackKey = action as 'accept' | 'decline';
    const feedback = currentClient.feedbackText[feedbackKey];
    
    // Record decision
    const decision: DemoDecision = {
      clientId: currentClient.id,
      clientName: currentClient.name,
      action,
      points: finalPoints,
      wasCorrect,
      hintsUsed: get().showingHint ? 1 : 0,
    };
    
    // Clear tutorial step if it was a forced action
    const clientTutorials = demoTutorialSteps.filter(
      t => t.clientId === currentClient.id
    );
    const currentStepData = currentTutorialStep !== null 
      ? clientTutorials[currentTutorialStep] 
      : null;
    
    set({
      score: score + finalPoints,
      decisions: [...decisions, decision],
      showingFeedback: true,
      currentFeedback: feedback,
      showingHint: false,
      currentTutorialStep: currentStepData?.forceAction ? null : currentTutorialStep,
    });
  },

  closeFeedback: () => {
    const { currentClientIndex } = get();
    const nextIndex = currentClientIndex + 1;
    const isComplete = nextIndex >= demoClients.length;
    
    // Find initial tutorial step for next client
    const nextClient = demoClients[nextIndex];
    let nextTutorialStep: number | null = null;
    
    if (nextClient) {
      const nextClientTutorials = demoTutorialSteps.filter(
        t => t.clientId === nextClient.id
      );
      if (nextClientTutorials.length > 0) {
        nextTutorialStep = 0;
      }
    }
    
    set({
      currentClientIndex: nextIndex,
      showingFeedback: false,
      currentFeedback: null,
      currentTutorialStep: nextTutorialStep,
      isComplete,
    });
  },

  showHint: () => {
    const { hintsUsed } = get();
    set({ 
      showingHint: true,
      hintsUsed: hintsUsed + 1,
    });
  },

  hideHint: () => {
    set({ showingHint: false });
  },

  showConflictModal: () => {
    set({ showingConflict: true });
  },

  hideConflictModal: () => {
    set({ showingConflict: false });
  },

  resolveConflict: (action: 'decline' | 'waive' | 'override') => {
    const { currentClientIndex, score, decisions } = get();
    const currentClient = demoClients[currentClientIndex];
    
    if (!currentClient) return;
    
    // Map override to accept for points
    const pointAction = action === 'override' ? 'accept' : action;
    const pointsEarned = currentClient.points[pointAction] ?? 0;
    
    // Determine if correct (decline is safest/correct for conflict)
    const wasCorrect = action === 'decline' || action === 'waive';
    
    // Get feedback
    let feedback: FeedbackText;
    if (action === 'waive' && currentClient.feedbackText.waive) {
      feedback = currentClient.feedbackText.waive;
    } else if (action === 'override') {
      feedback = currentClient.feedbackText.accept;
    } else {
      feedback = currentClient.feedbackText.decline;
    }
    
    const decision: DemoDecision = {
      clientId: currentClient.id,
      clientName: currentClient.name,
      action: action === 'override' ? 'accept' : action,
      points: pointsEarned,
      wasCorrect,
      hintsUsed: 0,
    };
    
    set({
      score: score + pointsEarned,
      decisions: [...decisions, decision],
      showingConflict: false,
      showingFeedback: true,
      currentFeedback: feedback,
    });
  },

  getCurrentClient: () => {
    const { currentClientIndex, isComplete } = get();
    if (isComplete) return null;
    return demoClients[currentClientIndex] ?? null;
  },

  getCurrentTutorialSteps: () => {
    const { currentClientIndex, currentTutorialStep } = get();
    const currentClient = demoClients[currentClientIndex];
    
    if (!currentClient || currentTutorialStep === null) return [];
    
    return demoTutorialSteps.filter(t => t.clientId === currentClient.id);
  },

  getProgress: () => {
    const { currentClientIndex } = get();
    return {
      current: currentClientIndex + 1,
      total: demoClients.length,
      percentage: ((currentClientIndex) / demoClients.length) * 100,
    };
  },

  getMaxScore: () => {
    return demoClients.reduce((total, client) => {
      const maxPoints = Math.max(
        client.points.accept,
        client.points.decline,
        client.points.waive ?? -Infinity
      );
      return total + maxPoints;
    }, 0);
  },
}));
