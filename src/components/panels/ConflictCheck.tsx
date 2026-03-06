import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { Modal } from '../shared/Modal';
import { PixelButton } from '../shared/PixelButton';
import { Badge } from '../shared/Badge';
import './ConflictCheck.css';

export const ConflictCheck: React.FC = () => {
  const { showConflictCheck, pendingClient, checkConflicts, resolveConflict, closeConflictCheck } = useGameStore();
  
  if (!pendingClient) return null;
  
  const conflictResult = checkConflicts(pendingClient);
  
  return (
    <Modal
      isOpen={showConflictCheck}
      onClose={closeConflictCheck}
      title="CONFLICT CHECK"
    >
      <div className="conflict-check">
        <div className="conflict-check__matter">
          <span className="conflict-check__label">Matter:</span>
          <span className="conflict-check__value">{pendingClient.name}</span>
          <span className="conflict-check__type">{pendingClient.matterType}</span>
        </div>
        
        <div className="conflict-check__divider" />
        
        <div className="conflict-check__results">
          <div className="conflict-check__header">
            {conflictResult.hasConflict ? (
              <Badge variant="warning">Potential Conflicts Found</Badge>
            ) : (
              <Badge variant="success">No Conflicts Found</Badge>
            )}
          </div>
          
          {conflictResult.hasConflict && (
            <div className="conflict-check__details">
              <div className="conflict-check__item">
                <span className="conflict-check__check">!</span>
                <span>Conflict with: {conflictResult.conflictingParty}</span>
              </div>
              {conflictResult.waivable && (
                <>
                  <div className="conflict-check__item">
                    <span className="conflict-check__check text-gold">*</span>
                    <span>Waivable conflict</span>
                  </div>
                  <div className="conflict-check__item">
                    <span className="conflict-check__check text-gold">*</span>
                    <span>Requires written consent</span>
                  </div>
                </>
              )}
            </div>
          )}
          
          <div className="conflict-check__description">
            {conflictResult.description}
          </div>
        </div>
        
        <div className="conflict-check__divider" />
        
        <div className="conflict-check__actions">
          {conflictResult.hasConflict ? (
            <>
              <PixelButton 
                variant="primary"
                onClick={() => resolveConflict('waive')}
              >
                Seek Waiver
              </PixelButton>
              <PixelButton 
                variant="danger"
                onClick={() => resolveConflict('override')}
              >
                Override Risk
              </PixelButton>
              <PixelButton 
                variant="secondary"
                onClick={() => resolveConflict('decline')}
              >
                Decline
              </PixelButton>
            </>
          ) : (
            <>
              <PixelButton 
                variant="success"
                onClick={() => resolveConflict('waive')}
              >
                Proceed
              </PixelButton>
              <PixelButton 
                variant="secondary"
                onClick={() => resolveConflict('decline')}
              >
                Decline Anyway
              </PixelButton>
            </>
          )}
        </div>
        
        {conflictResult.hasConflict && (
          <div className="conflict-check__warning">
            ! Overriding without waiver increases compliance risk
          </div>
        )}
      </div>
    </Modal>
  );
};
