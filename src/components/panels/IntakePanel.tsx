import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { PixelButton } from '../shared/PixelButton';
import { Badge } from '../shared/Badge';
import { getValueDisplay } from '../../data/mockClients';
import './IntakePanel.css';

export const IntakePanel: React.FC = () => {
  const { intakeQueue, acceptClient, declineClient, selectedClientId, selectClient } = useGameStore();
  
  return (
    <div className="intake-panel">
      <div className="panel-header">
        CLIENT INTAKE
      </div>
      
      <div className="intake-panel__subtitle">
        New Potential Clients
      </div>
      
      {intakeQueue.length === 0 ? (
        <div className="intake-panel__empty">
          No new clients in queue
        </div>
      ) : (
        <div className="intake-panel__list">
          {intakeQueue.map((client, index) => (
            <div 
              key={client.id}
              className={`intake-panel__card ${selectedClientId === client.id ? 'intake-panel__card--selected' : ''}`}
              onClick={() => selectClient(client.id)}
            >
              <div className="intake-panel__card-header">
                <span className="intake-panel__number">{index + 1}.</span>
                <span className="intake-panel__name">{client.name}</span>
              </div>
              
              <div className="intake-panel__matter">
                Matter: {client.matterType}
              </div>
              
              <div className="intake-panel__meta">
                <span className="intake-panel__value">
                  Est Value: <span className="text-gold">{getValueDisplay(client.estimatedValue)}</span>
                </span>
                <Badge 
                  variant={client.risk === 'Low' ? 'success' : client.risk === 'Medium' ? 'warning' : 'danger'}
                  size="small"
                >
                  {client.risk} Risk
                </Badge>
              </div>
              
              {client.description && (
                <div className="intake-panel__desc">
                  {client.description}
                </div>
              )}
              
              <div className="intake-panel__actions">
                <PixelButton 
                  variant="success" 
                  size="small"
                  onClick={(e) => {
                    e?.stopPropagation();
                    acceptClient(client.id);
                  }}
                >
                  Accept
                </PixelButton>
                <PixelButton 
                  variant="secondary" 
                  size="small"
                  onClick={(e) => {
                    e?.stopPropagation();
                    // This would open a "request info" modal in full implementation
                    alert('Coming soon: Request more information');
                  }}
                >
                  Info
                </PixelButton>
                <PixelButton 
                  variant="danger" 
                  size="small"
                  onClick={(e) => {
                    e?.stopPropagation();
                    declineClient(client.id);
                  }}
                >
                  Decline
                </PixelButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
