import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { TimeControl } from '../controls/TimeControl';
import './TopBar.css';

export const TopBar: React.FC = () => {
  const { metrics } = useGameStore();
  
  const formatCurrency = (value: number) => {
    return `$${(value / 1000).toFixed(0)}K`;
  };
  
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-green';
      case 'Medium': return 'text-gold';
      case 'High': return 'text-red';
      default: return '';
    }
  };
  
  return (
    <div className="topbar" data-tutorial="topbar">
      <div className="topbar__logo">
        LAW FIRM TYCOON
      </div>
      
      <div className="topbar__metrics">
        <div className="topbar__metric">
          <span className="topbar__metric-label">CASH</span>
          <span className="topbar__metric-value text-green">
            {formatCurrency(metrics.cash)}
          </span>
        </div>
        
        <div className="topbar__metric">
          <span className="topbar__metric-label">WIP</span>
          <span className="topbar__metric-value text-blue">
            {formatCurrency(metrics.wip)}
          </span>
        </div>
        
        <div className="topbar__metric">
          <span className="topbar__metric-label">A/R</span>
          <span className="topbar__metric-value text-gold">
            {formatCurrency(metrics.ar)}
          </span>
        </div>
        
        <div className="topbar__metric">
          <span className="topbar__metric-label">REP</span>
          <span className="topbar__metric-value">
            {metrics.reputation}
          </span>
        </div>
        
        <div className="topbar__metric">
          <span className="topbar__metric-label">RISK</span>
          <span className={`topbar__metric-value ${getRiskColor(metrics.complianceRisk)}`}>
            {metrics.complianceRisk.toUpperCase()}
          </span>
        </div>
      </div>
      
      <TimeControl />
    </div>
  );
};
