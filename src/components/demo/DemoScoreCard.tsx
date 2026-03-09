import React from 'react';
import { useDemoStore } from '../../store/demoStore';
import { getGrade } from '../../data/demoClients';
import { PixelButton } from '../shared/PixelButton';
import { ProgressBar } from '../shared/ProgressBar';
import './IntakeDemo.css';

export const DemoScoreCard: React.FC = () => {
  const { 
    isComplete, 
    score, 
    decisions,
    resetDemo,
    getMaxScore
  } = useDemoStore();
  
  if (!isComplete) return null;
  
  const maxScore = getMaxScore();
  const percentage = Math.round((score / maxScore) * 100);
  const { grade, message } = getGrade(score, maxScore);
  
  const casesAccepted = decisions.filter(d => d.action === 'accept' || d.action === 'waive').length;
  const casesDeclined = decisions.filter(d => d.action === 'decline').length;
  const goodDecisions = decisions.filter(d => d.wasCorrect).length;
  const badDecisions = decisions.filter(d => !d.wasCorrect).length;
    
  const hintsUsed = decisions.reduce((sum, d) => sum + d.hintsUsed, 0);
  
  const getGradeClass = () => {
    if (grade === 'S' || grade === 'A') return 'grade--excellent';
    if (grade === 'B') return 'grade--good';
    if (grade === 'C') return 'grade--okay';
    return 'grade--poor';
  };
  
  return (
    <div className="demo-score-overlay">
      <div className="demo-score-card">
        <div className="demo-score-card__header">
          <h1>DAY COMPLETE</h1>
        </div>
        
        <div className="demo-score-card__section">
          <h2>INTAKE RESULTS</h2>
          <div className="demo-score-card__stats">
            <div className="demo-score-stat">
              <span className="demo-score-stat__label">Clients Reviewed</span>
              <span className="demo-score-stat__value">{decisions.length}</span>
            </div>
            <div className="demo-score-stat">
              <span className="demo-score-stat__label">Cases Accepted</span>
              <span className="demo-score-stat__value">{casesAccepted}</span>
            </div>
            <div className="demo-score-stat">
              <span className="demo-score-stat__label">Cases Declined</span>
              <span className="demo-score-stat__value">{casesDeclined}</span>
            </div>
          </div>
        </div>
        
        <div className="demo-score-card__divider" />
        
        <div className="demo-score-card__section">
          <h2>PERFORMANCE</h2>
          <div className="demo-score-card__stats">
            <div className="demo-score-stat">
              <span className="demo-score-stat__label">Good Decisions</span>
              <span className="demo-score-stat__value demo-score-stat__value--good">{goodDecisions}</span>
            </div>
            <div className="demo-score-stat">
              <span className="demo-score-stat__label">Bad Decisions</span>
              <span className="demo-score-stat__value demo-score-stat__value--bad">{badDecisions}</span>
            </div>
            <div className="demo-score-stat">
              <span className="demo-score-stat__label">Hints Used</span>
              <span className="demo-score-stat__value">{hintsUsed}</span>
            </div>
          </div>
        </div>
        
        <div className="demo-score-card__divider" />
        
        <div className="demo-score-card__section">
          <h2>INTAKE ACCURACY</h2>
          <div className="demo-score-card__accuracy">
            <ProgressBar 
              value={score} 
              max={maxScore}
              showValue={false}
              size="large"
              variant={percentage >= 80 ? 'success' : percentage >= 60 ? 'warning' : 'danger'}
            />
            <span className="demo-score-card__percentage">{percentage}%</span>
          </div>
        </div>
        
        <div className="demo-score-card__divider" />
        
        <div className="demo-score-card__grade-section">
          <div className={`demo-score-card__grade ${getGradeClass()}`}>
            {grade}
          </div>
          <p className="demo-score-card__message">"{message}"</p>
        </div>
        
        <div className="demo-score-card__actions">
          <PixelButton variant="primary" onClick={resetDemo}>
            PLAY AGAIN
          </PixelButton>
        </div>
      </div>
    </div>
  );
};
