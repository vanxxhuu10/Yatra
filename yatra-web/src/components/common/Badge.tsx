import React from 'react';
import './Badge.css';

interface BadgeProps {
  type?: 'flexible' | 'reserved' | 'verified' | 'match' | 'neutral';
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  type = 'neutral',
  children,
  icon
}) => {
  return (
    <span className={`yatra-badge yatra-badge--${type}`}>
      {icon && <span className="yatra-badge__icon">{icon}</span>}
      {children}
    </span>
  );
};
