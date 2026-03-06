import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { PixelButton } from '../shared/PixelButton';
import { Badge } from '../shared/Badge';
import { ProgressBar } from '../shared/ProgressBar';
import './RecruitingPanel.css';

export const RecruitingPanel: React.FC = () => {
  const { candidates, hireCandidate, metrics } = useGameStore();
  
  const formatSalary = (salary: number) => {
    return `$${(salary / 1000).toFixed(0)}K/yr`;
  };
  
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Partner': return 'text-gold';
      case 'Associate': return 'text-blue';
      case 'Paralegal': return 'text-green';
      default: return '';
    }
  };
  
  return (
    <div className="recruiting-panel">
      <div className="panel-header">RECRUITING</div>
      
      <div className="recruiting-panel__budget">
        <span className="recruiting-panel__budget-label">Available Budget:</span>
        <span className="recruiting-panel__budget-value">${metrics.cash.toLocaleString()}</span>
      </div>
      
      {candidates.length === 0 ? (
        <div className="recruiting-panel__empty">
          No candidates available at this time
        </div>
      ) : (
        <div className="recruiting-panel__candidates">
          {candidates.map((candidate, index) => (
            <div key={candidate.id} className="recruiting-panel__card">
              <div className="recruiting-panel__card-header">
                <span className="recruiting-panel__number">{index + 1}.</span>
                <span className="recruiting-panel__name">{candidate.name}</span>
                <Badge variant={candidate.role === 'Partner' ? 'warning' : candidate.role === 'Associate' ? 'info' : 'success'} size="small">
                  {candidate.role}
                </Badge>
              </div>
              
              <div className="recruiting-panel__school">
                {candidate.school}
              </div>
              
              <div className="recruiting-panel__stats">
                <div className="recruiting-panel__stat">
                  <ProgressBar 
                    label="Skill"
                    value={candidate.skill}
                    max={100}
                    variant="default"
                    size="small"
                    showValue={false}
                  />
                </div>
                <div className="recruiting-panel__stat">
                  <ProgressBar 
                    label="Efficiency"
                    value={candidate.efficiency}
                    max={100}
                    variant="default"
                    size="small"
                    showValue={false}
                  />
                </div>
              </div>
              
              {candidate.specialization && (
                <div className="recruiting-panel__spec">
                  Specialization: {candidate.specialization}
                </div>
              )}
              
              <div className="recruiting-panel__footer">
                <span className="recruiting-panel__salary">
                  Salary: <span className={getRoleColor(candidate.role)}>{formatSalary(candidate.salary)}</span>
                </span>
                <PixelButton 
                  variant="success" 
                  size="small"
                  onClick={() => {
                    if (metrics.cash >= candidate.salary * 0.1) {
                      hireCandidate(candidate.id);
                    } else {
                      alert('Insufficient funds for signing bonus!');
                    }
                  }}
                  disabled={metrics.cash < candidate.salary * 0.1}
                >
                  Hire
                </PixelButton>
              </div>
              
              <div className="recruiting-panel__bonus">
                Signing bonus: ${Math.floor(candidate.salary * 0.1).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
