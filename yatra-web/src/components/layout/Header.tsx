import React from 'react';
import { ShieldCheck, Bell, Compass } from 'lucide-react';
import './Header.css';

interface HeaderProps {
  userName?: string;
}

export const Header: React.FC<HeaderProps> = ({ userName = 'Vansh' }) => {
  return (
    <header className="yatra-header">
      <div className="yatra-header__container">
        <div className="yatra-header__brand">
          <div className="yatra-header__logo-icon">
            <Compass size={22} color="#ffffff" />
          </div>
          <div>
            <h1 className="yatra-header__title">YATRA</h1>
            <span className="yatra-header__subtitle">Community Mobility</span>
          </div>
        </div>

        <div className="yatra-header__user-greeting">
          <span className="yatra-header__greeting-text">Namaste, <strong>{userName}</strong></span>
          <div className="yatra-header__trust-chip">
            <ShieldCheck size={14} color="#10b981" />
            <span>96% Trust</span>
          </div>
        </div>

        <div className="yatra-header__actions">
          <button className="yatra-header__icon-btn" aria-label="Notifications">
            <Bell size={20} />
            <span className="yatra-header__notification-dot" />
          </button>
        </div>
      </div>
    </header>
  );
};
