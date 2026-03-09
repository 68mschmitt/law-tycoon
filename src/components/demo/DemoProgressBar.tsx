import React from 'react';
import { useDemoStore } from '../../store/demoStore';
import './IntakeDemo.css';

export const DemoProgressBar: React.FC = () => {
  const { isActive, score, getProgress, getMaxScore } = useDemoStore();
  
  if (!isActive) return null;
  
  const progress = getProgress();
  const maxScore = getMaxScore();
  
  return (
    <div className="demo-progress-bar">
      <div className="demo-progress-bar__info">
        <span className="demo-progress-bar__label">Progress:</span>
        <span className="demo-progress-bar__value">{progress.current}/{progress.total}</span>
      </div>
      <div className="demo-progress-bar__info">
        <span className="demo-progress-bar__label">Score:</span>
        <span className="demo-progress-bar__value">{score}/{maxScore}pts</span>
      </div>
      <div className="demo-progress-bar__track">
        {Array.from({ length: progress.total }).map((_, i) => (
          <div 
            key={i}
            className={`demo-progress-bar__segment ${
              i < progress.current - 1 ? 'demo-progress-bar__segment--complete' : ''
            } ${i === progress.current - 1 ? 'demo-progress-bar__segment--current' : ''}`}
          />
        ))}
      </div>
    </div>
  );
};
