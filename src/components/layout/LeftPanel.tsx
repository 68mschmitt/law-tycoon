import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { PanelType } from '../../types';
import './LeftPanel.css';

interface NavItem {
  id: PanelType;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { id: 'intake-demo', label: 'DEMO', icon: '>' },
  { id: 'intake', label: 'INTAKE', icon: '+' },
  { id: 'matters', label: 'MATTERS', icon: '#' },
  { id: 'timekeeping', label: 'TIME', icon: '@' },
  { id: 'billing', label: 'BILLING', icon: '$' },
  { id: 'calendar', label: 'CALENDAR', icon: '!' },
  { id: 'recruiting', label: 'RECRUIT', icon: '*' },
  { id: 'compliance', label: 'COMPLY', icon: '%' }
];

export const LeftPanel: React.FC = () => {
  const { activePanel, setActivePanel, notifications } = useGameStore();
  
  const getNotificationCount = (panelId: PanelType): number => {
    const notification = notifications.find(n => n.panel === panelId);
    return notification?.count || 0;
  };
  
  return (
    <div className="leftpanel" data-tutorial="navigation">
      <nav className="leftpanel__nav">
        {navItems.map((item) => {
          const count = getNotificationCount(item.id);
          return (
            <button
              key={item.id}
              className={`leftpanel__item ${activePanel === item.id ? 'leftpanel__item--active' : ''}`}
              onClick={() => setActivePanel(item.id)}
            >
              <span className="leftpanel__icon">{item.icon}</span>
              <span className="leftpanel__label">{item.label}</span>
              {count > 0 && (
                <span className="leftpanel__badge">{count}</span>
              )}
            </button>
          );
        })}
      </nav>
      
      <div className="leftpanel__footer">
        <div className="leftpanel__version">v0.1 DEMO</div>
      </div>
    </div>
  );
};
