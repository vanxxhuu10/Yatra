import React from 'react';
import { Header } from './Header';
import { BottomNav, NavTab } from './BottomNav';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  activeTab,
  onTabChange
}) => {
  return (
    <div className="yatra-layout">
      <Header />
      <main className="yatra-layout__main">
        <div className="yatra-layout__content">
          {children}
        </div>
      </main>
      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
};
