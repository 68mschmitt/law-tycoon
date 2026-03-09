import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { IntakePanel } from '../panels/IntakePanel';
import { MatterDetail } from '../panels/MatterDetail';
import { Timekeeping } from '../panels/Timekeeping';
import { BillingScreen } from '../panels/BillingScreen';
import { CalendarPanel } from '../panels/CalendarPanel';
import { RecruitingPanel } from '../panels/RecruitingPanel';
import { CompliancePanel } from '../panels/CompliancePanel';
import { IntakeDemo } from '../demo';
import './MainView.css';

export const MainView: React.FC = () => {
  const { activePanel } = useGameStore();
  
  const renderPanel = () => {
    switch (activePanel) {
      case 'intake':
        return <IntakePanel />;
      case 'intake-demo':
        return <IntakeDemo />;
      case 'matters':
        return <MatterDetail />;
      case 'timekeeping':
        return <Timekeeping />;
      case 'billing':
        return <BillingScreen />;
      case 'calendar':
        return <CalendarPanel />;
      case 'recruiting':
        return <RecruitingPanel />;
      case 'compliance':
        return <CompliancePanel />;
      default:
        return <IntakePanel />;
    }
  };
  
  return (
    <div className="main-view" data-tutorial="main-view">
      {renderPanel()}
    </div>
  );
};
