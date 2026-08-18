import React from 'react';
import './Card.css';

interface CardProps {
  children: React.ReactNode;
  variant?: 'flat' | 'elevated' | 'glass' | 'interactive';
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'flat',
  className = '',
  onClick
}) => {
  const classNames = [
    'yatra-card',
    `yatra-card--${variant}`,
    onClick ? 'yatra-card--clickable' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classNames} onClick={onClick}>
      {children}
    </div>
  );
};
