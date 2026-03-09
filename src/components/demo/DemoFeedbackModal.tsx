import React from 'react';
import { useDemoStore } from '../../store/demoStore';
import { PixelButton } from '../shared/PixelButton';
import { ProgressBar } from '../shared/ProgressBar';
import './IntakeDemo.css';

export const DemoFeedbackModal: React.FC = () => {
  const { 
    showingFeedback, 
    currentFeedback, 
    closeFeedback 
  } = useDemoStore();
  
  if (!showingFeedback || !currentFeedback) return null;
  
  const getOutcomeClass = () => {
    switch (currentFeedback.outcome) {
      case 'good': return 'demo-feedback--good';
      case 'bad': return 'demo-feedback--bad';
      case 'missed': return 'demo-feedback--missed';
      case 'warning': return 'demo-feedback--warning';
      default: return 'demo-feedback--neutral';
    }
  };
  
  const getOutcomeIcon = () => {
    switch (currentFeedback.outcome) {
      case 'good': return '+';
      case 'bad': return '!';
      case 'missed': return '?';
      case 'warning': return '!';
      default: return '-';
    }
  };
  
  return (
    <div className="demo-feedback-overlay">
      <div className={`demo-feedback-modal ${getOutcomeClass()}`}>
        <div className="demo-feedback-modal__header">
          <span className="demo-feedback-modal__icon">{getOutcomeIcon()}</span>
          <h2 className="demo-feedback-modal__title">{currentFeedback.title}</h2>
        </div>
        
        <div className="demo-feedback-modal__content">
          <p className="demo-feedback-modal__message">{currentFeedback.message}</p>
          
          <div className="demo-feedback-modal__details">
            {currentFeedback.details.map((detail, i) => (
              <div key={i} className="demo-feedback-detail">
                <span className="demo-feedback-detail__label">{detail.label}</span>
                {detail.bar !== undefined ? (
                  <div className="demo-feedback-detail__bar">
                    <ProgressBar 
                      value={detail.bar} 
                      max={100} 
                      showValue={false}
                      size="small"
                      variant={detail.bar >= 70 ? 'success' : detail.bar >= 40 ? 'warning' : 'danger'}
                    />
                    <span className="demo-feedback-detail__value">{detail.value}</span>
                  </div>
                ) : (
                  <span className="demo-feedback-detail__value">{detail.value}</span>
                )}
              </div>
            ))}
          </div>
          
          <div className="demo-feedback-modal__tip">
            <span className="demo-feedback-modal__tip-label">FIRM TIP:</span>
            <p>{currentFeedback.tip}</p>
          </div>
        </div>
        
        <div className="demo-feedback-modal__actions">
          <PixelButton variant="primary" onClick={closeFeedback}>
            CONTINUE
          </PixelButton>
        </div>
      </div>
    </div>
  );
};
