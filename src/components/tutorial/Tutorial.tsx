import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { tutorialSteps } from '../../data/tutorialSteps';
import { PixelButton } from '../shared/PixelButton';
import './Tutorial.css';

export const Tutorial: React.FC = () => {
  const { tutorialActive, tutorialStep, nextTutorialStep, skipTutorial } = useGameStore();
  
  if (!tutorialActive) return null;
  
  const currentStep = tutorialSteps[tutorialStep];
  if (!currentStep) return null;
  
  const isFirstStep = tutorialStep === 0;
  const isLastStep = tutorialStep === tutorialSteps.length - 1;
  
  return (
    <div className="tutorial-overlay">
      <div className={`tutorial-modal tutorial-modal--${currentStep.position}`}>
        <div className="tutorial-modal__header">
          <span className="tutorial-modal__step">
            {tutorialStep + 1} / {tutorialSteps.length}
          </span>
        </div>
        
        <div className="tutorial-modal__content">
          <h2 className="tutorial-modal__title">{currentStep.title}</h2>
          <p className="tutorial-modal__desc">{currentStep.description}</p>
        </div>
        
        <div className="tutorial-modal__actions">
          {!isFirstStep && (
            <PixelButton variant="secondary" size="small" onClick={skipTutorial}>
              SKIP TOUR
            </PixelButton>
          )}
          <PixelButton variant="primary" onClick={nextTutorialStep}>
            {isLastStep ? 'START PLAYING' : isFirstStep ? 'BEGIN TOUR' : 'NEXT'}
          </PixelButton>
        </div>
        
        <div className="tutorial-modal__progress">
          {tutorialSteps.map((_, index) => (
            <div 
              key={index}
              className={`tutorial-modal__dot ${index === tutorialStep ? 'tutorial-modal__dot--active' : ''} ${index < tutorialStep ? 'tutorial-modal__dot--completed' : ''}`}
            />
          ))}
        </div>
      </div>
      
      {currentStep.highlightSelector && (
        <div className="tutorial-highlight" data-target={currentStep.highlightSelector} />
      )}
    </div>
  );
};
