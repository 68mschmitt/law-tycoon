import React from 'react';
import './ProgressBar.css';

interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  showValue?: boolean;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  size?: 'small' | 'medium' | 'large';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max,
  label,
  showValue = true,
  variant = 'default',
  size = 'medium'
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  const getVariant = () => {
    if (variant !== 'default') return variant;
    if (percentage >= 90) return 'danger';
    if (percentage >= 70) return 'warning';
    return 'success';
  };
  
  return (
    <div className={`progress-bar progress-bar--${size}`}>
      {label && <div className="progress-bar__label">{label}</div>}
      <div className="progress-bar__track">
        <div 
          className={`progress-bar__fill progress-bar__fill--${getVariant()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showValue && (
        <div className="progress-bar__value">
          {value.toLocaleString()} / {max.toLocaleString()}
        </div>
      )}
    </div>
  );
};
