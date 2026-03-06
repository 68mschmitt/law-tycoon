import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { GameSpeed } from '../../types';
import './TimeControl.css';

export const TimeControl: React.FC = () => {
  const { gameSpeed, setGameSpeed, gameDate } = useGameStore();
  
  const speeds: { value: GameSpeed; label: string }[] = [
    { value: 0, label: '||' },
    { value: 1, label: '1x' },
    { value: 2, label: '2x' },
    { value: 3, label: '3x' }
  ];
  
  const formatTime = (hour: number) => {
    const h = hour % 12 || 12;
    const ampm = hour < 12 ? 'AM' : 'PM';
    return `${h}:00 ${ampm}`;
  };
  
  const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 
                      'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  
  return (
    <div className="time-control" data-tutorial="time-control">
      <div className="time-control__date">
        <span className="time-control__month">{monthNames[gameDate.month - 1]}</span>
        <span className="time-control__day">{gameDate.day}</span>
        <span className="time-control__year">{gameDate.year}</span>
      </div>
      <div className="time-control__time">
        {formatTime(gameDate.hour)}
      </div>
      <div className="time-control__speeds">
        {speeds.map(({ value, label }) => (
          <button
            key={value}
            className={`time-control__btn ${gameSpeed === value ? 'time-control__btn--active' : ''}`}
            onClick={() => setGameSpeed(value)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};
