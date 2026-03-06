import React from 'react';
import { MatterPhase } from '../../types';
import './MatterPipeline.css';

interface MatterPipelineProps {
  currentPhase: MatterPhase;
}

const phases: { id: MatterPhase; label: string }[] = [
  { id: 'intake', label: 'INTAKE' },
  { id: 'conflicts', label: 'CONFLICTS' },
  { id: 'engaged', label: 'ENGAGED' },
  { id: 'discovery', label: 'DISCOVERY' },
  { id: 'motions', label: 'MOTIONS' },
  { id: 'trial', label: 'TRIAL' },
  { id: 'resolved', label: 'RESOLVED' }
];

export const MatterPipeline: React.FC<MatterPipelineProps> = ({ currentPhase }) => {
  const currentIndex = phases.findIndex(p => p.id === currentPhase);
  
  return (
    <div className="matter-pipeline">
      <div className="matter-pipeline__track">
        {phases.map((phase, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;
          const isPending = index > currentIndex;
          
          return (
            <React.Fragment key={phase.id}>
              <div 
                className={`matter-pipeline__phase ${
                  isCompleted ? 'matter-pipeline__phase--completed' : ''
                } ${isCurrent ? 'matter-pipeline__phase--current' : ''} ${
                  isPending ? 'matter-pipeline__phase--pending' : ''
                }`}
              >
                <div className="matter-pipeline__dot">
                  {isCompleted ? '*' : isCurrent ? '>' : '.'}
                </div>
                <div className="matter-pipeline__label">{phase.label}</div>
              </div>
              {index < phases.length - 1 && (
                <div 
                  className={`matter-pipeline__connector ${
                    index < currentIndex ? 'matter-pipeline__connector--completed' : ''
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
