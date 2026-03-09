import React from 'react';
import { useDemoStore } from '../../store/demoStore';
import { demoTutorialSteps } from '../../data/demoClients';
import { PixelButton } from '../shared/PixelButton';
import './IntakeDemo.css';

export const DemoTutorialOverlay: React.FC = () => {
  const { 
    currentTutorialStep, 
    advanceTutorial,
    isActive
  } = useDemoStore();
  
  if (!isActive || currentTutorialStep === null) return null;
  
  // Get current client's tutorial steps
  const currentClient = useDemoStore.getState().getCurrentClient();
  if (!currentClient) return null;
  
  const clientTutorials = demoTutorialSteps.filter(
    t => t.clientId === currentClient.id
  );
  
  const currentStep = clientTutorials[currentTutorialStep];
  if (!currentStep) return null;
  
  // Don't show if triggered by something else (like conflict modal)
  if (currentStep.triggeredBy) return null;
  
  const totalSteps = demoTutorialSteps.filter(t => !t.triggeredBy).length;
  const completedSteps = demoTutorialSteps
    .filter(t => !t.triggeredBy)
    .findIndex(t => t.id === currentStep.id);
  
  return (
    <div className="demo-tutorial-overlay">
      <div className={`demo-tutorial-modal demo-tutorial-modal--${currentStep.position}`}>
        <div className="demo-tutorial-modal__header">
          <span className="demo-tutorial-modal__step">
            {completedSteps + 1} / {totalSteps}
          </span>
        </div>
        
        <div className="demo-tutorial-modal__content">
          <h2 className="demo-tutorial-modal__title">{currentStep.title}</h2>
          <p className="demo-tutorial-modal__desc">
            {currentStep.description.split('\n').map((line, i) => (
              <React.Fragment key={i}>
                {line}
                {i < currentStep.description.split('\n').length - 1 && <br />}
              </React.Fragment>
            ))}
          </p>
          
          {currentStep.bullets && currentStep.bullets.length > 0 && (
            <ul className="demo-tutorial-modal__bullets">
              {currentStep.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          )}
        </div>
        
        <div className="demo-tutorial-modal__actions">
          <PixelButton variant="primary" onClick={advanceTutorial}>
            {currentStep.buttonText}
          </PixelButton>
        </div>
        
        <div className="demo-tutorial-modal__progress">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <div 
              key={index}
              className={`demo-tutorial-modal__dot ${
                index === completedSteps ? 'demo-tutorial-modal__dot--active' : ''
              } ${index < completedSteps ? 'demo-tutorial-modal__dot--completed' : ''}`}
            />
          ))}
        </div>
      </div>
      
      {currentStep.highlightSelector && (
        <div 
          className="demo-tutorial-highlight" 
          data-target={currentStep.highlightSelector} 
        />
      )}
    </div>
  );
};
