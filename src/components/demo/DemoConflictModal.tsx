import React, { useEffect } from 'react';
import { useDemoStore } from '../../store/demoStore';
import { demoTutorialSteps } from '../../data/demoClients';
import { PixelButton } from '../shared/PixelButton';
import './IntakeDemo.css';

export const DemoConflictModal: React.FC = () => {
  const { 
    showingConflict, 
    resolveConflict,
    isActive
  } = useDemoStore();
  
  const currentClient = useDemoStore.getState().getCurrentClient();
  
  // Find conflict tutorial step if exists
  const conflictTutorial = demoTutorialSteps.find(
    t => t.triggeredBy === 'conflict-modal' && t.clientId === currentClient?.id
  );
  
  const [showTutorial, setShowTutorial] = React.useState(false);
  
  useEffect(() => {
    if (showingConflict && conflictTutorial) {
      setShowTutorial(true);
    }
  }, [showingConflict, conflictTutorial]);
  
  if (!isActive || !showingConflict || !currentClient?.hasConflict) return null;
  
  const { conflictDetails } = currentClient;
  if (!conflictDetails) return null;
  
  const handleTutorialDismiss = () => {
    setShowTutorial(false);
  };
  
  return (
    <div className="demo-conflict-overlay">
      {/* Tutorial overlay for conflict */}
      {showTutorial && conflictTutorial && (
        <div className="demo-conflict-tutorial">
          <div className="demo-tutorial-modal demo-tutorial-modal--center">
            <div className="demo-tutorial-modal__content">
              <h2 className="demo-tutorial-modal__title">{conflictTutorial.title}</h2>
              <p className="demo-tutorial-modal__desc">{conflictTutorial.description}</p>
              
              {conflictTutorial.bullets && (
                <ul className="demo-tutorial-modal__bullets">
                  {conflictTutorial.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
            
            <div className="demo-tutorial-modal__actions">
              <PixelButton variant="primary" onClick={handleTutorialDismiss}>
                {conflictTutorial.buttonText}
              </PixelButton>
            </div>
          </div>
        </div>
      )}
      
      {/* Main conflict modal */}
      <div className="demo-conflict-modal">
        <div className="demo-conflict-modal__header">
          <span className="demo-conflict-modal__icon">!</span>
          <h2>CONFLICT OF INTEREST DETECTED</h2>
        </div>
        
        <div className="demo-conflict-modal__content">
          <p className="demo-conflict-modal__party">
            <strong>{currentClient.name}</strong> wants to sue <strong>{conflictDetails.conflictingParty}</strong>.
          </p>
          
          <p className="demo-conflict-modal__reason">
            {conflictDetails.reason}
          </p>
          
          <div className="demo-conflict-modal__warning">
            <p>Taking this case would mean:</p>
            <ul>
              <li>Representing BOTH sides of related disputes</li>
              <li>Potential ethics violation</li>
              <li>Risk to your bar license</li>
            </ul>
          </div>
        </div>
        
        <div className="demo-conflict-modal__options">
          <h3>WHAT DO YOU WANT TO DO?</h3>
          
          <div className="demo-conflict-modal__buttons">
            <PixelButton 
              variant="success" 
              onClick={() => resolveConflict('decline')}
              fullWidth
            >
              DECLINE - Avoid the conflict
            </PixelButton>
            
            {conflictDetails.isWaivable && (
              <PixelButton 
                variant="secondary" 
                onClick={() => resolveConflict('waive')}
                fullWidth
              >
                WAIVE - Get written consent from both
              </PixelButton>
            )}
            
            <PixelButton 
              variant="danger" 
              onClick={() => resolveConflict('override')}
              fullWidth
            >
              OVERRIDE - Take case anyway (RISKY)
            </PixelButton>
          </div>
        </div>
      </div>
    </div>
  );
};
