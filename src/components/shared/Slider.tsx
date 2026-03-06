import React from 'react';
import './Slider.css';

interface SliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export const Slider: React.FC<SliderProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100
}) => {
  const percentage = ((value - min) / (max - min)) * 100;
  
  return (
    <div className="slider">
      <div className="slider__header">
        <span className="slider__label">{label}</span>
        <span className="slider__value">{value}%</span>
      </div>
      <div className="slider__track">
        <div 
          className="slider__fill"
          style={{ width: `${percentage}%` }}
        />
        <input
          type="range"
          className="slider__input"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </div>
      <div className="slider__bar-display">
        {Array.from({ length: 10 }).map((_, i) => (
          <div 
            key={i}
            className={`slider__bar-segment ${i < percentage / 10 ? 'slider__bar-segment--active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
};
