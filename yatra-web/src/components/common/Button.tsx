import React from 'react';
import './Button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'amber';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  children,
  className = '',
  ...props
}) => {
  const classNames = [
    'yatra-btn',
    `yatra-btn--${variant}`,
    `yatra-btn--${size}`,
    fullWidth ? 'yatra-btn--full' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button className={classNames} {...props}>
      {icon && <span className="yatra-btn__icon">{icon}</span>}
      <span className="yatra-btn__label">{children}</span>
    </button>
  );
};
