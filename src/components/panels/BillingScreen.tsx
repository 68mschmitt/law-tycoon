import React, { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { PixelButton } from '../shared/PixelButton';
import { Badge } from '../shared/Badge';
import { ProgressBar } from '../shared/ProgressBar';
import './BillingScreen.css';

export const BillingScreen: React.FC = () => {
  const { matters, metrics, updateMetrics } = useGameStore();
  const [selectedMatterId, setSelectedMatterId] = useState<string | null>(matters[0]?.id || null);
  
  const selectedMatter = matters.find(m => m.id === selectedMatterId);
  
  // Simulated billing data
  const billingData = selectedMatter ? {
    hoursBilled: 310,
    billValue: 142000,
    issues: [
      'Research > 10% of total',
      'Two attorneys at meeting'
    ],
    clientResponse: 'Requested $18,000 reduction'
  } : null;
  
  const handleAcceptReduction = () => {
    updateMetrics({ 
      ar: metrics.ar + (billingData?.billValue || 0) - 18000,
      reputation: Math.min(100, metrics.reputation + 2)
    });
    alert('Reduction accepted. Invoice sent.');
  };
  
  const handleNegotiate = () => {
    const reduction = Math.floor(Math.random() * 10000) + 5000;
    alert(`After negotiation, client agreed to $${reduction.toLocaleString()} reduction.`);
  };
  
  const handlePushBack = () => {
    const success = Math.random() > 0.5;
    if (success) {
      alert('Client accepted full invoice!');
      updateMetrics({ ar: metrics.ar + (billingData?.billValue || 0) });
    } else {
      alert('Client relationship strained. Reputation decreased.');
      updateMetrics({ reputation: Math.max(0, metrics.reputation - 5) });
    }
  };
  
  return (
    <div className="billing-screen">
      <div className="panel-header">MONTHLY BILLING</div>
      
      {matters.length === 0 ? (
        <div className="billing-screen__empty">
          No matters to bill
        </div>
      ) : (
        <>
          <div className="billing-screen__tabs">
            {matters.map(matter => (
              <button
                key={matter.id}
                className={`billing-screen__tab ${selectedMatterId === matter.id ? 'billing-screen__tab--active' : ''}`}
                onClick={() => setSelectedMatterId(matter.id)}
              >
                {matter.clientName}
              </button>
            ))}
          </div>
          
          {selectedMatter && billingData && (
            <div className="billing-screen__content">
              <div className="billing-screen__summary">
                <div className="billing-screen__stat">
                  <span className="billing-screen__stat-label">Hours Billed</span>
                  <span className="billing-screen__stat-value">{billingData.hoursBilled}</span>
                </div>
                <div className="billing-screen__stat">
                  <span className="billing-screen__stat-label">Bill Value</span>
                  <span className="billing-screen__stat-value text-gold">
                    ${billingData.billValue.toLocaleString()}
                  </span>
                </div>
              </div>
              
              <div className="billing-screen__budget">
                <ProgressBar 
                  label="Budget Utilization"
                  value={selectedMatter.wip}
                  max={selectedMatter.budget}
                />
              </div>
              
              <div className="billing-screen__issues">
                <h3>Client OCG Issues</h3>
                {billingData.issues.map((issue, i) => (
                  <div key={i} className="billing-screen__issue">
                    <Badge variant="warning" size="small">!</Badge>
                    <span>{issue}</span>
                  </div>
                ))}
              </div>
              
              <div className="billing-screen__response">
                <h3>Client Response</h3>
                <p className="billing-screen__response-text">{billingData.clientResponse}</p>
              </div>
              
              <div className="billing-screen__actions">
                <PixelButton variant="success" onClick={handleAcceptReduction}>
                  Accept Reduction
                </PixelButton>
                <PixelButton variant="primary" onClick={handleNegotiate}>
                  Negotiate
                </PixelButton>
                <PixelButton variant="danger" onClick={handlePushBack}>
                  Push Back
                </PixelButton>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
