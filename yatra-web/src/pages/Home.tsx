import React, { useState } from 'react';
import { Search, PlusCircle, Sparkles, Navigation, Shield, Car, MapPin, Zap } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { RideCard } from '../components/ride/RideCard';
import { TravelIntentWidget } from '../components/ride/TravelIntentWidget';
import { FareBreakdownModal } from '../components/ride/FareBreakdownModal';
import { mockJourneys } from '../api/mock/mockData';
import { Journey } from '../types/journey';
import './Home.css';

interface HomeProps {
  onNavigateToSearch: () => void;
  onNavigateToOffer: () => void;
  onNavigateToVehicles: () => void;
}

export const Home: React.FC<HomeProps> = ({
  onNavigateToSearch,
  onNavigateToOffer,
  onNavigateToVehicles
}) => {
  const [selectedFareJourney, setSelectedFareJourney] = useState<Journey | null>(null);
  const [filterMode, setFilterMode] = useState<'ALL' | 'FLEXIBLE' | 'SHORT'>('ALL');

  const filteredJourneys = mockJourneys.filter(j => {
    if (filterMode === 'FLEXIBLE') return j.rideMode === 'FLEXIBLE';
    if (filterMode === 'SHORT') return j.distanceKm <= 5;
    return true;
  });

  return (
    <div className="yatra-home animate-fade-in">
      {/* Hero Dual Action Cards */}
      <section className="yatra-home__hero">
        <div className="yatra-home__action-card yatra-home__action-card--need" onClick={onNavigateToSearch}>
          <div className="yatra-home__action-icon yatra-home__action-icon--need">
            <Search size={22} color="#ffffff" />
          </div>
          <div className="yatra-home__action-text">
            <span className="yatra-home__action-tag">PASSENGER</span>
            <h3 className="yatra-home__action-title">Need a Ride</h3>
            <p className="yatra-home__action-desc">Find 2–3 km local rides or longer journeys nearby.</p>
          </div>
        </div>

        <div className="yatra-home__action-card yatra-home__action-card--offer" onClick={onNavigateToOffer}>
          <div className="yatra-home__action-icon yatra-home__action-icon--offer">
            <PlusCircle size={22} color="#ffffff" />
          </div>
          <div className="yatra-home__action-text">
            <span className="yatra-home__action-tag">PROVIDER</span>
            <h3 className="yatra-home__action-title">Offer a Ride</h3>
            <p className="yatra-home__action-desc">Travelling somewhere? Share empty seats & cost.</p>
          </div>
        </div>
      </section>

      {/* Yatra Travel Intent Feature Widget */}
      <TravelIntentWidget
        onSubmitIntent={(intent) => {
          alert(`Travel Intent Broadcasted!\nFrom: ${intent.pickup}\nTo: ${intent.destination}\nAround: ${intent.time} (±${intent.flexibility}m)\n\nYatra matching engine is monitoring passing community drivers!`);
        }}
      />

      {/* Quick Access Grid */}
      <section className="yatra-home__quick-grid">
        <Card variant="interactive" className="yatra-home__quick-item" onClick={onNavigateToSearch}>
          <Zap size={20} color="#8b5cf6" />
          <span>2–3 km Local</span>
        </Card>
        <Card variant="interactive" className="yatra-home__quick-item" onClick={onNavigateToVehicles}>
          <Car size={20} color="#0d9488" />
          <span>My Vehicles</span>
        </Card>
        <Card variant="interactive" className="yatra-home__quick-item">
          <Shield size={20} color="#10b981" />
          <span>Safety Center</span>
        </Card>
      </section>

      {/* Live Community Journeys List */}
      <section className="yatra-home__journeys-section">
        <div className="yatra-home__section-header">
          <div>
            <h2 className="yatra-home__section-title">Nearby Community Journeys</h2>
            <span className="yatra-home__section-sub">Verified community members passing your way</span>
          </div>

          {/* Filter Pills */}
          <div className="yatra-home__filters">
            {(['ALL', 'FLEXIBLE', 'SHORT'] as const).map(mode => (
              <button
                key={mode}
                className={`yatra-home__filter-btn ${filterMode === mode ? 'yatra-home__filter-btn--active' : ''}`}
                onClick={() => setFilterMode(mode)}
              >
                {mode === 'ALL' ? 'All' : mode === 'FLEXIBLE' ? 'Flexible' : '≤ 5km'}
              </button>
            ))}
          </div>
        </div>

        <div className="yatra-home__journey-list">
          {filteredJourneys.map(journey => (
            <RideCard
              key={journey.id}
              journey={journey}
              onSelect={(j) => alert(`Requested ride with ${j.provider.name} (${j.pickupLocation} → ${j.destinationLocation})!`)}
              onViewFareDetails={(j) => setSelectedFareJourney(j)}
            />
          ))}
        </div>
      </section>

      {/* Fare Calculation Modal */}
      <FareBreakdownModal
        journey={selectedFareJourney}
        onClose={() => setSelectedFareJourney(null)}
      />
    </div>
  );
};
