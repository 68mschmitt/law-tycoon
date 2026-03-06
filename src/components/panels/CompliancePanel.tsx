import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { Badge } from '../shared/Badge';
import { ProgressBar } from '../shared/ProgressBar';
import './CompliancePanel.css';

export const CompliancePanel: React.FC = () => {
  const { metrics } = useGameStore();
  
  // Simulated compliance data
  const complianceData = {
    conflictViolations: 1,
    lateFilings: 0,
    billingComplaints: 3,
    malpracticeRisk: 'LOW',
    barInvestigationRisk: 'NONE'
  };
  
  const getRiskVariant = (risk: string): 'success' | 'warning' | 'danger' => {
    switch (risk.toUpperCase()) {
      case 'NONE':
      case 'LOW': return 'success';
      case 'MEDIUM': return 'warning';
      case 'HIGH': return 'danger';
      default: return 'success';
    }
  };
  
  const getComplianceScore = () => {
    const baseScore = 100;
    const deductions = 
      complianceData.conflictViolations * 15 +
      complianceData.lateFilings * 20 +
      complianceData.billingComplaints * 5;
    return Math.max(0, baseScore - deductions);
  };
  
  const complianceScore = getComplianceScore();
  
  return (
    <div className="compliance-panel">
      <div className="panel-header">COMPLIANCE STATUS</div>
      
      <div className="compliance-panel__score">
        <div className="compliance-panel__score-label">Compliance Score</div>
        <div className={`compliance-panel__score-value ${
          complianceScore >= 80 ? 'text-green' : 
          complianceScore >= 50 ? 'text-gold' : 'text-red'
        }`}>
          {complianceScore}/100
        </div>
        <ProgressBar 
          value={complianceScore}
          max={100}
          showValue={false}
          size="large"
        />
      </div>
      
      <div className="compliance-panel__grid">
        <div className="compliance-panel__section">
          <h3>Violations & Issues</h3>
          
          <div className="compliance-panel__stat">
            <span className="compliance-panel__stat-label">Conflict Violations</span>
            <span className={`compliance-panel__stat-value ${complianceData.conflictViolations > 0 ? 'text-red' : 'text-green'}`}>
              {complianceData.conflictViolations}
            </span>
          </div>
          
          <div className="compliance-panel__stat">
            <span className="compliance-panel__stat-label">Late Filings</span>
            <span className={`compliance-panel__stat-value ${complianceData.lateFilings > 0 ? 'text-red' : 'text-green'}`}>
              {complianceData.lateFilings}
            </span>
          </div>
          
          <div className="compliance-panel__stat">
            <span className="compliance-panel__stat-label">Billing Complaints</span>
            <span className={`compliance-panel__stat-value ${complianceData.billingComplaints > 2 ? 'text-gold' : 'text-green'}`}>
              {complianceData.billingComplaints}
            </span>
          </div>
        </div>
        
        <div className="compliance-panel__section">
          <h3>Risk Assessment</h3>
          
          <div className="compliance-panel__risk">
            <span className="compliance-panel__risk-label">Firm Compliance Risk</span>
            <Badge variant={getRiskVariant(metrics.complianceRisk)}>
              {metrics.complianceRisk.toUpperCase()}
            </Badge>
          </div>
          
          <div className="compliance-panel__risk">
            <span className="compliance-panel__risk-label">Malpractice Risk</span>
            <Badge variant={getRiskVariant(complianceData.malpracticeRisk)}>
              {complianceData.malpracticeRisk}
            </Badge>
          </div>
          
          <div className="compliance-panel__risk">
            <span className="compliance-panel__risk-label">Bar Investigation Risk</span>
            <Badge variant={getRiskVariant(complianceData.barInvestigationRisk)}>
              {complianceData.barInvestigationRisk}
            </Badge>
          </div>
        </div>
      </div>
      
      <div className="compliance-panel__warning-box">
        <h3>! Compliance Warnings</h3>
        {complianceData.conflictViolations > 0 && (
          <div className="compliance-panel__warning">
            Unresolved conflict of interest may affect malpractice insurance rates
          </div>
        )}
        {complianceData.billingComplaints > 2 && (
          <div className="compliance-panel__warning">
            Multiple billing complaints may damage client relationships
          </div>
        )}
        {complianceData.conflictViolations === 0 && complianceData.billingComplaints <= 2 && (
          <div className="compliance-panel__warning compliance-panel__warning--good">
            No critical compliance issues at this time
          </div>
        )}
      </div>
    </div>
  );
};
