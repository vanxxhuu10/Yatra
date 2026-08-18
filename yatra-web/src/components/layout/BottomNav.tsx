import React from 'react';
import { Home, Compass, MapPin, Car, User as UserIcon } from 'lucide-react';
import './BottomNav.css';

export type NavTab = 'home' | 'explore' | 'trips' | 'vehicles' | 'profile';

interface BottomNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'trips', label: 'Trips', icon: MapPin },
    { id: 'vehicles', label: 'Vehicles', icon: Car },
    { id: 'profile', label: 'Profile', icon: UserIcon }
  ] as const;

  return (
    <nav className="yatra-bottom-nav">
      <div className="yatra-bottom-nav__container">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              className={`yatra-bottom-nav__item ${isActive ? 'yatra-bottom-nav__item--active' : ''}`}
              onClick={() => onTabChange(tab.id as NavTab)}
            >
              <Icon size={20} className="yatra-bottom-nav__icon" />
              <span className="yatra-bottom-nav__label">{tab.label}</span>
              {isActive && <span className="yatra-bottom-nav__active-indicator" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
