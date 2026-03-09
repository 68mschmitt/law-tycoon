import React from 'react';
import { useDemoStore } from '../../store/demoStore';
import './IntakeDemo.css';

export const DemoHintButton: React.FC = () => {
  const { showHint, showingHint, isActive } = useDemoStore();
  const currentClient = useDemoStore.getState().getCurrentClient();
  
  if (!isActive || !currentClient) return null;
  
  // Only show hint button for supported phase clients with hints
  if (currentClient.phase !== 'supported' || !currentClient.hint) return null;
  
  // Don't show if already showing hint
  if (showingHint) return null;
  
  return (
    <button 
      className="demo-hint-button"
      onClick={showHint}
      title="Get a hint (-2 points)"
    >
      ?
    </button>
  );
};

export const DemoHintPanel: React.FC = () => {
  const { showingHint, hideHint, isActive } = useDemoStore();
  const currentClient = useDemoStore.getState().getCurrentClient();
  
  if (!isActive || !showingHint || !currentClient?.hint) return null;
  
  const { hint } = currentClient;
  
  return (
    <div className="demo-hint-panel">
      <div className="demo-hint-panel__header">
        <span>HINT</span>
        <button className="demo-hint-panel__close" onClick={hideHint}>X</button>
      </div>
      
      <div className="demo-hint-panel__content">
        <div className="demo-hint-section">
          <h4 className="demo-hint-section__title demo-hint-section__title--positive">POSITIVE SIGNS:</h4>
          <ul>
            {hint.positives.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        
        <div className="demo-hint-section">
          <h4 className="demo-hint-section__title demo-hint-section__title--concern">CONCERNS:</h4>
          <ul>
            {hint.concerns.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        
        <div className="demo-hint-verdict">
          <strong>VERDICT:</strong> {hint.verdict}
        </div>
      </div>
    </div>
  );
};
