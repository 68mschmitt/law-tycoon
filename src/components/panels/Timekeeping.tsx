import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { Badge } from '../shared/Badge';
import { PixelButton } from '../shared/PixelButton';
import './Timekeeping.css';

export const Timekeeping: React.FC = () => {
  const { timeEntries, staff, writeDownTime } = useGameStore();
  
  // Group entries by staff
  const entriesByStaff = timeEntries.reduce((acc, entry) => {
    if (!acc[entry.staffId]) {
      acc[entry.staffId] = [];
    }
    acc[entry.staffId].push(entry);
    return acc;
  }, {} as Record<string, typeof timeEntries>);
  
  const getTotalHours = (staffId: string) => {
    return entriesByStaff[staffId]?.reduce((sum, e) => sum + e.hours, 0) || 0;
  };
  
  return (
    <div className="timekeeping">
      <div className="panel-header">TIME ENTRIES - TODAY</div>
      
      <div className="timekeeping__content">
        {Object.entries(entriesByStaff).map(([staffId, entries]) => {
          const staffMember = staff.find(s => s.id === staffId);
          const displayName = staffMember?.name || entries[0].staffName;
          const totalHours = getTotalHours(staffId);
          
          return (
            <div key={staffId} className="timekeeping__staff-group">
              <div className="timekeeping__staff-header">
                <span className="timekeeping__staff-name">
                  {displayName}
                </span>
                <span className="timekeeping__staff-role">
                  ({entries[0].staffRole})
                </span>
                <span className="timekeeping__total">
                  {totalHours.toFixed(1)} hrs
                </span>
              </div>
              
              <div className="timekeeping__entries">
                {entries.map(entry => (
                  <div key={entry.id} className="timekeeping__entry">
                    <span className="timekeeping__hours">{entry.hours.toFixed(1)} hrs</span>
                    <span className="timekeeping__desc">{entry.description}</span>
                    <div className="timekeeping__entry-actions">
                      {entry.warnings.length > 0 && (
                        <div className="timekeeping__warnings">
                          {entry.warnings.map((warning, i) => (
                            <Badge key={i} variant="warning" size="small">! {warning}</Badge>
                          ))}
                        </div>
                      )}
                      {entry.warnings.length > 0 && (
                        <PixelButton 
                          size="small" 
                          variant="secondary"
                          onClick={() => writeDownTime(entry.id, entry.hours * 0.8)}
                        >
                          Write Down
                        </PixelButton>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="timekeeping__footer">
        <div className="timekeeping__legend">
          <Badge variant="warning" size="small">!</Badge>
          <span>Entries with warnings may be disputed by client</span>
        </div>
        <PixelButton variant="success">Submit All</PixelButton>
      </div>
    </div>
  );
};
