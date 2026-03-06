import React from 'react';
import { useGameStore } from '../../store/gameStore';
import './BottomPanel.css';

export const BottomPanel: React.FC = () => {
  const { selectedMatterId, matters, staff } = useGameStore();
  
  const selectedMatter = matters.find(m => m.id === selectedMatterId);
  
  if (!selectedMatter) {
    return (
      <div className="bottompanel">
        <div className="bottompanel__empty">
          Select a matter to view details
        </div>
      </div>
    );
  }
  
  const teamMembers = staff.filter(s => selectedMatter.team.includes(s.id));
  
  return (
    <div className="bottompanel">
      <div className="bottompanel__section">
        <h3 className="bottompanel__title">ACTIVE MATTER</h3>
        <div className="bottompanel__matter-info">
          <span className="bottompanel__client">{selectedMatter.clientName}</span>
          {selectedMatter.opponentName && (
            <span className="bottompanel__versus">v. {selectedMatter.opponentName}</span>
          )}
        </div>
        <div className="bottompanel__meta">
          <span>{selectedMatter.practiceArea}</span>
          <span className="bottompanel__phase">Phase: {selectedMatter.phase.toUpperCase()}</span>
        </div>
      </div>
      
      <div className="bottompanel__divider" />
      
      <div className="bottompanel__section">
        <h3 className="bottompanel__title">TEAM</h3>
        <div className="bottompanel__team">
          {teamMembers.map(member => (
            <div key={member.id} className="bottompanel__member">
              <span className="bottompanel__member-role">{member.role}</span>
              <span className="bottompanel__member-name">{member.name}</span>
              <div className="bottompanel__stress-bar">
                <div 
                  className="bottompanel__stress-fill"
                  style={{ 
                    width: `${member.currentStress}%`,
                    backgroundColor: member.currentStress > 70 ? 'var(--accent-red)' : 
                                    member.currentStress > 40 ? 'var(--accent-orange)' : 'var(--accent-green)'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bottompanel__divider" />
      
      <div className="bottompanel__section">
        <h3 className="bottompanel__title">FINANCIALS</h3>
        <div className="bottompanel__financials">
          <div className="bottompanel__stat">
            <span className="bottompanel__stat-label">Budget</span>
            <span className="bottompanel__stat-value">${selectedMatter.budget.toLocaleString()}</span>
          </div>
          <div className="bottompanel__stat">
            <span className="bottompanel__stat-label">WIP</span>
            <span className="bottompanel__stat-value text-gold">${selectedMatter.wip.toLocaleString()}</span>
          </div>
          <div className="bottompanel__stat">
            <span className="bottompanel__stat-label">Write-offs</span>
            <span className="bottompanel__stat-value text-red">${selectedMatter.writeOffs.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
