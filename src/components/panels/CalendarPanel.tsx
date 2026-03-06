import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { Badge } from '../shared/Badge';
import './CalendarPanel.css';

export const CalendarPanel: React.FC = () => {
  const { calendarEvents, gameDate } = useGameStore();
  
  // Sort events by date
  const sortedEvents = [...calendarEvents].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  const formatDate = (date: Date) => {
    const d = new Date(date);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[d.getMonth()]} ${d.getDate()}`;
  };
  
  const getDaysUntil = (date: Date) => {
    const eventDate = new Date(date);
    const currentDate = new Date(gameDate.year, gameDate.month - 1, gameDate.day);
    const diffTime = eventDate.getTime() - currentDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'deadline': return '!';
      case 'deposition': return 'D';
      case 'hearing': return 'H';
      case 'meeting': return 'M';
      default: return '*';
    }
  };
  
  const getTypeVariant = (type: string): 'danger' | 'info' | 'warning' | 'success' => {
    switch (type) {
      case 'deadline': return 'danger';
      case 'deposition': return 'info';
      case 'hearing': return 'warning';
      case 'meeting': return 'success';
      default: return 'info';
    }
  };
  
  // Check for high workload weeks
  const upcomingEvents = sortedEvents.filter(e => getDaysUntil(e.date) <= 7 && getDaysUntil(e.date) >= 0);
  const highWorkload = upcomingEvents.length >= 3;
  
  return (
    <div className="calendar-panel">
      <div className="panel-header">FIRM CALENDAR</div>
      
      {highWorkload && (
        <div className="calendar-panel__warning">
          ! HIGH WORKLOAD WEEK - {upcomingEvents.length} events in next 7 days
        </div>
      )}
      
      <div className="calendar-panel__events">
        {sortedEvents.map(event => {
          const daysUntil = getDaysUntil(event.date);
          const isPast = daysUntil < 0;
          const isUrgent = daysUntil <= 3 && daysUntil >= 0;
          
          return (
            <div 
              key={event.id} 
              className={`calendar-panel__event ${isPast ? 'calendar-panel__event--past' : ''} ${isUrgent ? 'calendar-panel__event--urgent' : ''}`}
            >
              <div className="calendar-panel__event-date">
                <span className="calendar-panel__date-text">{formatDate(event.date)}</span>
                {!isPast && (
                  <span className={`calendar-panel__days-until ${isUrgent ? 'text-red' : ''}`}>
                    {daysUntil === 0 ? 'TODAY' : `${daysUntil}d`}
                  </span>
                )}
              </div>
              
              <div className="calendar-panel__event-icon">
                <Badge variant={getTypeVariant(event.type)} size="small">
                  {getTypeIcon(event.type)}
                </Badge>
              </div>
              
              <div className="calendar-panel__event-title">
                {event.title}
              </div>
              
              {event.urgent && !isPast && (
                <Badge variant="danger" size="small">URGENT</Badge>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="calendar-panel__legend">
        <div className="calendar-panel__legend-item">
          <Badge variant="danger" size="small">!</Badge>
          <span>Deadline</span>
        </div>
        <div className="calendar-panel__legend-item">
          <Badge variant="info" size="small">D</Badge>
          <span>Deposition</span>
        </div>
        <div className="calendar-panel__legend-item">
          <Badge variant="warning" size="small">H</Badge>
          <span>Hearing</span>
        </div>
        <div className="calendar-panel__legend-item">
          <Badge variant="success" size="small">M</Badge>
          <span>Meeting</span>
        </div>
      </div>
    </div>
  );
};
