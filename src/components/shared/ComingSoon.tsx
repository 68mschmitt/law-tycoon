import React from 'react';
import './ComingSoon.css';

interface ComingSoonProps {
  feature: string;
}

export const ComingSoon: React.FC<ComingSoonProps> = ({ feature }) => {
  return (
    <div className="coming-soon">
      <div className="coming-soon__icon">?</div>
      <div className="coming-soon__title">COMING SOON</div>
      <div className="coming-soon__feature">{feature}</div>
      <div className="coming-soon__desc">
        This feature is under development
      </div>
    </div>
  );
};
