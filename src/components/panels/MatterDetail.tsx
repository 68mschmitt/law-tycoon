import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { ProgressBar } from '../shared/ProgressBar';
import { Slider } from '../shared/Slider';
import { Badge } from '../shared/Badge';
import { MatterPipeline } from './MatterPipeline';
import './MatterDetail.css';

export const MatterDetail: React.FC = () => {
  const { matters, selectedMatterId, selectMatter, staff, updateTaskAllocation } = useGameStore();
  
  const selectedMatter = matters.find(m => m.id === selectedMatterId);
  
  if (matters.length === 0) {
    return (
      <div className="matter-detail">
        <div className="panel-header">ACTIVE MATTERS</div>
        <div className="matter-detail__empty">
          No active matters. Accept a client to begin.
        </div>
      </div>
    );
  }
  
  return (
    <div className="matter-detail">
      <div className="panel-header">ACTIVE MATTERS</div>
      
      {/* Matter list */}
      <div className="matter-detail__list">
        {matters.map(matter => (
          <button
            key={matter.id}
            className={`matter-detail__tab ${selectedMatterId === matter.id ? 'matter-detail__tab--active' : ''}`}
            onClick={() => selectMatter(matter.id)}
          >
            {matter.clientName}
          </button>
        ))}
      </div>
      
      {selectedMatter && (
        <div className="matter-detail__content">
          {/* Header */}
          <div className="matter-detail__header">
            <div className="matter-detail__title">
              <h2>{selectedMatter.clientName}</h2>
              {selectedMatter.opponentName && (
                <span className="matter-detail__opponent">v. {selectedMatter.opponentName}</span>
              )}
            </div>
            <Badge variant="info">{selectedMatter.practiceArea}</Badge>
          </div>
          
          {/* Pipeline */}
          <MatterPipeline currentPhase={selectedMatter.phase} />
          
          {/* Two columns */}
          <div className="matter-detail__grid">
            {/* Left column - Financials */}
            <div className="matter-detail__section">
              <h3 className="matter-detail__section-title">FINANCIALS</h3>
              
              <div className="matter-detail__rates">
                <span>Billing Rates:</span>
                <span className="text-gold">${selectedMatter.billingRates.partner}</span> /
                <span className="text-blue">${selectedMatter.billingRates.associate}</span> /
                <span className="text-muted">${selectedMatter.billingRates.paralegal}</span>
              </div>
              
              <div className="matter-detail__budget">
                <ProgressBar 
                  label="Budget (OCG)"
                  value={selectedMatter.wip}
                  max={selectedMatter.budget}
                  variant="default"
                />
                <div className="matter-detail__budget-meta">
                  <span>Write-offs: <span className="text-red">${selectedMatter.writeOffs.toLocaleString()}</span></span>
                </div>
              </div>
            </div>
            
            {/* Right column - Team */}
            <div className="matter-detail__section">
              <h3 className="matter-detail__section-title">TEAM</h3>
              <div className="matter-detail__team">
                {staff.filter(s => selectedMatter.team.includes(s.id)).map(member => (
                  <div key={member.id} className="matter-detail__member">
                    <span className="matter-detail__member-role">{member.role}:</span>
                    <span className="matter-detail__member-name">{member.name}</span>
                    <span className="matter-detail__member-rate">${member.hourlyRate}/hr</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Task Allocation */}
          <div className="matter-detail__section matter-detail__tasks">
            <h3 className="matter-detail__section-title">TASK ALLOCATION</h3>
            <p className="matter-detail__task-hint">Adjust resource allocation for this matter</p>
            
            <div className="matter-detail__sliders">
              <Slider
                label="Research"
                value={selectedMatter.taskAllocation.research}
                onChange={(v) => updateTaskAllocation(selectedMatter.id, 'research', v)}
              />
              <Slider
                label="Depositions"
                value={selectedMatter.taskAllocation.depositions}
                onChange={(v) => updateTaskAllocation(selectedMatter.id, 'depositions', v)}
              />
              <Slider
                label="Drafting"
                value={selectedMatter.taskAllocation.drafting}
                onChange={(v) => updateTaskAllocation(selectedMatter.id, 'drafting', v)}
              />
              <Slider
                label="Strategy"
                value={selectedMatter.taskAllocation.strategy}
                onChange={(v) => updateTaskAllocation(selectedMatter.id, 'strategy', v)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
