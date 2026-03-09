import React from 'react';
import { useDemoStore } from '../../store/demoStore';
import { Badge } from '../shared/Badge';
import { PixelButton } from '../shared/PixelButton';
import { DemoTutorialOverlay } from './DemoTutorialOverlay';
import { DemoFeedbackModal } from './DemoFeedbackModal';
import { DemoScoreCard } from './DemoScoreCard';
import { DemoHintButton, DemoHintPanel } from './DemoHint';
import { DemoConflictModal } from './DemoConflictModal';
import { DemoProgressBar } from './DemoProgressBar';
import { demoTutorialSteps } from '../../data/demoClients';
import './IntakeDemo.css';

// Helper to highlight red flags in text
const highlightRedFlags = (text: string, redFlags: string[]): React.ReactNode => {
  if (redFlags.length === 0) return text;
  
  // Build a regex that matches any of the red flags
  const escapedFlags = redFlags.map(flag => 
    flag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  );
  const regex = new RegExp(`(${escapedFlags.join('|')})`, 'gi');
  
  const parts = text.split(regex);
  
  return parts.map((part, i) => {
    const isRedFlag = redFlags.some(flag => 
      part.toLowerCase() === flag.toLowerCase()
    );
    
    if (isRedFlag) {
      return (
        <span key={i} className="demo-red-flag">
          {part}
        </span>
      );
    }
    return part;
  });
};

const getValueDisplay = (value: number): string => {
  if (value >= 120000) return '$$$$';
  if (value >= 60000) return '$$$';
  if (value >= 30000) return '$$';
  return '$';
};

export const IntakeDemo: React.FC = () => {
  const { 
    isActive, 
    makeDecision, 
    currentTutorialStep,
    isComplete,
    startDemo
  } = useDemoStore();
  
  const currentClient = useDemoStore.getState().getCurrentClient();
  
  // Check if current tutorial step forces a specific action
  const getTutorialStep = () => {
    if (currentTutorialStep === null || !currentClient) return null;
    
    const clientTutorials = demoTutorialSteps.filter(
      t => t.clientId === currentClient.id
    );
    return clientTutorials[currentTutorialStep] ?? null;
  };
  
  const currentTutorialData = getTutorialStep();
  const isButtonDisabled = (action: 'accept' | 'decline') => {
    if (!currentTutorialData) return false;
    if (!currentTutorialData.forceAction) return false;
    return currentTutorialData.forceAction !== action;
  };
  
  // Show start screen if not active
  if (!isActive) {
    return (
      <div className="intake-demo-start">
        <div className="intake-demo-start__content">
          <h1>CLIENT INTAKE</h1>
          <h2>TRAINING LEVEL</h2>
          
          <p className="intake-demo-start__desc">
            Learn to evaluate potential clients, spot red flags, and make smart intake decisions.
          </p>
          
          <div className="intake-demo-start__info">
            <div className="intake-demo-start__info-item">
              <span className="intake-demo-start__info-label">Duration</span>
              <span className="intake-demo-start__info-value">5-10 min</span>
            </div>
            <div className="intake-demo-start__info-item">
              <span className="intake-demo-start__info-label">Clients</span>
              <span className="intake-demo-start__info-value">6</span>
            </div>
            <div className="intake-demo-start__info-item">
              <span className="intake-demo-start__info-label">Difficulty</span>
              <span className="intake-demo-start__info-value">Tutorial</span>
            </div>
          </div>
          
          <PixelButton variant="primary" size="large" onClick={startDemo}>
            START LEVEL
          </PixelButton>
        </div>
      </div>
    );
  }
  
  // Show score card if complete
  if (isComplete) {
    return <DemoScoreCard />;
  }
  
  // Main demo UI
  return (
    <div className="intake-demo">
      <DemoProgressBar />
      
      <div className="intake-demo__header">
        <h1 className="intake-demo__title">CLIENT INTAKE DESK</h1>
        <p className="intake-demo__subtitle">Review potential clients and decide their fate</p>
      </div>
      
      {currentClient ? (
        <div className="intake-demo__client-area">
          <div 
            className="intake-demo__client-card"
            data-demo="client-card"
          >
            <div className="intake-demo__client-header">
              <span className="intake-demo__client-name">{currentClient.name}</span>
              <Badge 
                variant={currentClient.risk === 'Low' ? 'success' : currentClient.risk === 'Medium' ? 'warning' : 'danger'}
              >
                {currentClient.risk} Risk
              </Badge>
            </div>
            
            <div className="intake-demo__client-matter">
              <span className="intake-demo__label">Matter Type:</span>
              <span>{currentClient.matterType}</span>
            </div>
            
            <div className="intake-demo__client-value">
              <span className="intake-demo__label">Estimated Value:</span>
              <span className="intake-demo__value-display">{getValueDisplay(currentClient.estimatedValue)}</span>
            </div>
            
            <div 
              className="intake-demo__client-description"
              data-demo="client-description"
            >
              <span className="intake-demo__label">Client Statement:</span>
              <p className="intake-demo__description-text">
                "{highlightRedFlags(currentClient.description || '', currentClient.redFlags)}"
              </p>
            </div>
            
            {/* Phase indicator */}
            <div className="intake-demo__phase-badge">
              {currentClient.phase === 'guided' && 'TUTORIAL'}
              {currentClient.phase === 'supported' && 'PRACTICE'}
              {currentClient.phase === 'independent' && 'TEST'}
            </div>
            
            {/* Hint button for supported phase */}
            <DemoHintButton />
          </div>
          
          {/* Hint panel */}
          <DemoHintPanel />
          
          {/* Action buttons */}
          <div className="intake-demo__actions">
            <PixelButton 
              variant="success"
              size="large"
              onClick={() => makeDecision('accept')}
              disabled={isButtonDisabled('accept')}
              data-demo="accept-button"
            >
              ACCEPT CASE
            </PixelButton>
            
            <PixelButton 
              variant="danger"
              size="large"
              onClick={() => makeDecision('decline')}
              disabled={isButtonDisabled('decline')}
              data-demo="decline-button"
            >
              DECLINE CASE
            </PixelButton>
          </div>
        </div>
      ) : (
        <div className="intake-demo__empty">
          No clients in queue
        </div>
      )}
      
      {/* Modals */}
      <DemoTutorialOverlay />
      <DemoFeedbackModal />
      <DemoConflictModal />
    </div>
  );
};
