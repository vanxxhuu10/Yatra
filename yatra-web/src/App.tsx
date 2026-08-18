import React, { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { NavTab } from './components/layout/BottomNav';
import { Home } from './pages/Home';
import { OfferRide } from './pages/OfferRide';
import { Vehicles } from './pages/Vehicles';
import { Profile } from './pages/Profile';
import './styles/global.css';

type AppView = 'tabs' | 'offer-ride';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [currentView, setCurrentView] = useState<AppView>('tabs');

  const handleTabChange = (tab: NavTab) => {
    setActiveTab(tab);
    setCurrentView('tabs');
  };

  return (
    <Layout activeTab={activeTab} onTabChange={handleTabChange}>
      {currentView === 'offer-ride' ? (
        <OfferRide
          onCancel={() => setCurrentView('tabs')}
          onSuccess={() => setCurrentView('tabs')}
        />
      ) : (
        <>
          {activeTab === 'home' && (
            <Home
              onNavigateToSearch={() => alert('Opening Find a Ride search filters...')}
              onNavigateToOffer={() => setCurrentView('offer-ride')}
              onNavigateToVehicles={() => setActiveTab('vehicles')}
            />
          )}
          {activeTab === 'explore' && (
            <div className="animate-fade-in" style={{ padding: '20px 0', textAlign: 'center' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '8px' }}>Explore Nearby Mobility</h2>
              <p style={{ color: 'var(--navy-600)', fontSize: '13px' }}>
                Interactive OpenStreetMap integration displaying live passing community drivers, travel intents, and route compatibility polylines.
              </p>
            </div>
          )}
          {activeTab === 'trips' && (
            <div className="animate-fade-in" style={{ padding: '20px 0' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '12px' }}>My Trips</h2>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <button style={{ padding: '6px 14px', borderRadius: '9999px', background: 'var(--primary-600)', color: '#fff', fontSize: '12px', fontWeight: 700 }}>Upcoming (1)</button>
                <button style={{ padding: '6px 14px', borderRadius: '9999px', background: 'var(--navy-100)', color: 'var(--navy-700)', fontSize: '12px', fontWeight: 600 }}>Completed (127)</button>
              </div>
            </div>
          )}
          {activeTab === 'vehicles' && <Vehicles />}
          {activeTab === 'profile' && <Profile />}
        </>
      )}
    </Layout>
  );
}

export default App;
