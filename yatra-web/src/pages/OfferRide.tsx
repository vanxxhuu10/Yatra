import React, { useState } from 'react';
import { Car, MapPin, Clock, Users, Shield, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { mockVehicles } from '../api/mock/mockData';
import { RideMode } from '../types/journey';
import './OfferRide.css';

interface OfferRideProps {
  onCancel: () => void;
  onSuccess: () => void;
}

export const OfferRide: React.FC<OfferRideProps> = ({ onCancel, onSuccess }) => {
  const [selectedVehicleId, setSelectedVehicleId] = useState(mockVehicles[0].id);
  const [pickup, setPickup] = useState('Home (Civil Lines)');
  const [destination, setDestination] = useState('Mall Road Market');
  const [departureTime, setDepartureTime] = useState('2:30 PM');
  const [seats, setSeats] = useState(1);
  const [rideMode, setRideMode] = useState<RideMode>('FLEXIBLE');
  const [selectedRoute, setSelectedRoute] = useState('Route A (Clock Tower - 12 mins)');

  const selectedVehicle = mockVehicles.find(v => v.id === selectedVehicleId) || mockVehicles[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Journey Published Successfully!\n\nVehicle: ${selectedVehicle.brandModel}\nPickup: ${pickup}\nDestination: ${destination}\nMode: ${rideMode}\nAvailable Seats: ${seats}\n\nNearby passengers and Travel Intent matches are now being notified.`);
    onSuccess();
  };

  return (
    <div className="offer-ride animate-fade-in">
      <div className="offer-ride__header">
        <h2 className="offer-ride__title">Offer a Community Ride</h2>
        <p className="offer-ride__subtitle">Share your empty seats and split vehicle operating costs.</p>
      </div>

      <form onSubmit={handleSubmit} className="offer-ride__form">
        {/* Step 1: Select Registered Vehicle */}
        <Card className="offer-ride__section">
          <label className="offer-ride__label">1. Select Your Vehicle</label>
          <div className="offer-ride__vehicle-list">
            {mockVehicles.map(v => (
              <div
                key={v.id}
                className={`offer-ride__vehicle-item ${selectedVehicleId === v.id ? 'offer-ride__vehicle-item--selected' : ''}`}
                onClick={() => setSelectedVehicleId(v.id)}
              >
                <div className="offer-ride__vehicle-icon">
                  <Car size={20} color={selectedVehicleId === v.id ? '#0d9488' : '#64748b'} />
                </div>
                <div className="offer-ride__vehicle-info">
                  <span className="offer-ride__vehicle-name">{v.brandModel}</span>
                  <span className="offer-ride__vehicle-reg">{v.registrationNumber} • {v.vehicleType}</span>
                </div>
                {selectedVehicleId === v.id && (
                  <CheckCircle2 size={18} color="#0d9488" className="offer-ride__check" />
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Step 2: Route & Stops */}
        <Card className="offer-ride__section">
          <label className="offer-ride__label">2. Origin & Destination</label>
          <div className="offer-ride__input-group">
            <div className="offer-ride__field">
              <MapPin size={16} color="#0d9488" />
              <input
                type="text"
                value={pickup}
                onChange={e => setPickup(e.target.value)}
                placeholder="Pickup point"
                className="offer-ride__input"
                required
              />
            </div>
            <div className="offer-ride__field">
              <MapPin size={16} color="#f59e0b" />
              <input
                type="text"
                value={destination}
                onChange={e => setDestination(e.target.value)}
                placeholder="Destination"
                className="offer-ride__input"
                required
              />
            </div>
          </div>

          <div className="offer-ride__route-options">
            <span className="offer-ride__sublabel">Select Preferred Route:</span>
            {[
              'Route A (Clock Tower - 12 mins)',
              'Route B (Bypass Road - 16 mins)'
            ].map(route => (
              <button
                type="button"
                key={route}
                className={`offer-ride__route-chip ${selectedRoute === route ? 'offer-ride__route-chip--active' : ''}`}
                onClick={() => setSelectedRoute(route)}
              >
                {route}
              </button>
            ))}
          </div>
        </Card>

        {/* Step 3: Ride Mode (Flexible vs Reserved) */}
        <Card className="offer-ride__section">
          <label className="offer-ride__label">3. Select Ride Mode</label>
          <div className="offer-ride__mode-grid">
            <div
              className={`offer-ride__mode-card ${rideMode === 'FLEXIBLE' ? 'offer-ride__mode-card--flexible-active' : ''}`}
              onClick={() => setRideMode('FLEXIBLE')}
            >
              <div className="offer-ride__mode-header">
                <Badge type="flexible">FLEXIBLE MODE</Badge>
                <Zap size={16} color="#8b5cf6" />
              </div>
              <h4 className="offer-ride__mode-title">Midway Hop-On</h4>
              <p className="offer-ride__mode-desc">
                Allows community members to join or leave along your route. Maximum cost recovery!
              </p>
            </div>

            <div
              className={`offer-ride__mode-card ${rideMode === 'RESERVED' ? 'offer-ride__mode-card--reserved-active' : ''}`}
              onClick={() => setRideMode('RESERVED')}
            >
              <div className="offer-ride__mode-header">
                <Badge type="reserved">RESERVED MODE</Badge>
                <Shield size={16} color="#0284c7" />
              </div>
              <h4 className="offer-ride__mode-title">Guaranteed Direct</h4>
              <p className="offer-ride__mode-desc">
                Fixed passengers for the entire route. No midway hop-ons.
              </p>
            </div>
          </div>
        </Card>

        {/* Step 4: Time & Seats */}
        <Card className="offer-ride__section">
          <label className="offer-ride__label">4. Departure Time & Available Seats</label>
          <div className="offer-ride__row">
            <div className="offer-ride__field offer-ride__field--time">
              <Clock size={16} color="#64748b" />
              <input
                type="text"
                value={departureTime}
                onChange={e => setDepartureTime(e.target.value)}
                className="offer-ride__input"
              />
            </div>
            <div className="offer-ride__seat-counter">
              <span className="offer-ride__seat-label">Seats:</span>
              <button type="button" onClick={() => setSeats(Math.max(1, seats - 1))}>-</button>
              <span>{seats}</span>
              <button type="button" onClick={() => setSeats(Math.min(selectedVehicle.capacity, seats + 1))}>+</button>
            </div>
          </div>
        </Card>

        {/* Fare Sharing Preview */}
        <div className="offer-ride__estimate-banner">
          <span>Estimated Cost Recovery:</span>
          <strong>₹35 – ₹70</strong>
        </div>

        <div className="offer-ride__actions">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" icon={<ArrowRight size={16} />}>
            Publish Journey
          </Button>
        </div>
      </form>
    </div>
  );
};
