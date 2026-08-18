import React from 'react';
import { ArrowRight, Clock, MapPin, ShieldCheck, Users, Zap } from 'lucide-react';
import { Journey } from '../../types/journey';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Avatar } from '../common/Avatar';
import './RideCard.css';

interface RideCardProps {
  journey: Journey;
  onSelect?: (journey: Journey) => void;
  onViewFareDetails?: (journey: Journey) => void;
}

export const RideCard: React.FC<RideCardProps> = ({
  journey,
  onSelect,
  onViewFareDetails
}) => {
  const isFlexible = journey.rideMode === 'FLEXIBLE';

  return (
    <Card variant="interactive" className="ride-card animate-fade-in">
      {/* Top Provider Header */}
      <div className="ride-card__header">
        <div className="ride-card__provider">
          <Avatar
            src={journey.provider.avatarUrl}
            name={journey.provider.name}
            rating={journey.provider.rating}
            isVerified={journey.provider.isVerifiedIdentity}
            size="md"
          />
          <div className="ride-card__provider-info">
            <div className="ride-card__provider-name-row">
              <span className="ride-card__provider-name">{journey.provider.name}</span>
              {journey.provider.isVerifiedIdentity && (
                <ShieldCheck size={14} color="#10b981" />
              )}
            </div>
            <span className="ride-card__vehicle-detail">
              {journey.vehicle.brandModel} • {journey.vehicle.vehicleType}
            </span>
          </div>
        </div>

        <Badge type={isFlexible ? 'flexible' : 'reserved'}>
          {isFlexible ? 'Flexible Ride' : 'Reserved Seat'}
        </Badge>
      </div>

      {/* Route Timeline */}
      <div className="ride-card__route">
        <div className="ride-card__stop">
          <span className="ride-card__dot ride-card__dot--pickup" />
          <span className="ride-card__location">{journey.pickupLocation}</span>
        </div>
        <div className="ride-card__connector">
          <div className="ride-card__line" />
          <span className="ride-card__distance">{journey.distanceKm} km ({journey.estimatedDurationMins}m)</span>
        </div>
        <div className="ride-card__stop">
          <span className="ride-card__dot ride-card__dot--drop" />
          <span className="ride-card__location">{journey.destinationLocation}</span>
        </div>
      </div>

      {/* Midway Hop-On Callout if Flexible */}
      {isFlexible && journey.allowsMidwayHopOn && (
        <div className="ride-card__midway-banner">
          <Zap size={13} color="#8b5cf6" />
          <span>Supports midway hop-on & partial fare</span>
        </div>
      )}

      {/* Card Footer: Time, Seats & Contribution */}
      <div className="ride-card__footer">
        <div className="ride-card__meta">
          <div className="ride-card__meta-item">
            <Clock size={14} color="#64748b" />
            <span>{journey.departureTime}</span>
          </div>
          <div className="ride-card__meta-item">
            <Users size={14} color="#64748b" />
            <span>{journey.availableSeats} seat{journey.availableSeats > 1 ? 's' : ''} available</span>
          </div>
        </div>

        <div className="ride-card__pricing">
          <div className="ride-card__price-wrapper" onClick={() => onViewFareDetails?.(journey)}>
            <span className="ride-card__price-label">Fair Share</span>
            <span className="ride-card__price-amount">₹{journey.estimatedContribution}</span>
          </div>
          <button
            className="ride-card__action-btn"
            onClick={() => onSelect?.(journey)}
          >
            <span>Request</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </Card>
  );
};
