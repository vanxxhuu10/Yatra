import React from 'react';
import { X, Info, ShieldCheck, Calculator } from 'lucide-react';
import { Journey } from '../../types/journey';
import { Button } from '../common/Button';
import './FareBreakdownModal.css';

interface FareBreakdownModalProps {
  journey: Journey | null;
  onClose: () => void;
}

export const FareBreakdownModal: React.FC<FareBreakdownModalProps> = ({
  journey,
  onClose
}) => {
  if (!journey) return null;

  const { fareBreakdown } = journey;

  return (
    <div className="fare-modal-overlay animate-fade-in" onClick={onClose}>
      <div className="fare-modal" onClick={(e) => e.stopPropagation()}>
        <div className="fare-modal__header">
          <div className="fare-modal__title-group">
            <Calculator size={20} color="#0d9488" />
            <h3 className="fare-modal__title">Fair Cost Sharing Calculation</h3>
          </div>
          <button className="fare-modal__close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="fare-modal__content">
          <div className="fare-modal__banner">
            <Info size={16} color="#0d9488" />
            <span>
              Yatra is not a commercial taxi fare. You are sharing actual vehicle operating expenses for your segment.
            </span>
          </div>

          <div className="fare-modal__route-summary">
            <span className="fare-modal__label">Route Segment ({journey.distanceKm} km)</span>
            <span className="fare-modal__val">{journey.pickupLocation} → {journey.destinationLocation}</span>
          </div>

          <div className="fare-modal__list">
            <div className="fare-modal__row">
              <span>Base Pickup & Handling</span>
              <span className="fare-modal__amount">₹{fareBreakdown.baseFare}</span>
            </div>
            <div className="fare-modal__row">
              <span>Shared Fuel ({journey.vehicle.fuelType || 'Petrol'})</span>
              <span className="fare-modal__amount">₹{fareBreakdown.fuelShare}</span>
            </div>
            {fareBreakdown.tolls > 0 && (
              <div className="fare-modal__row">
                <span>Highway Toll Share</span>
                <span className="fare-modal__amount">₹{fareBreakdown.tolls}</span>
              </div>
            )}
            <div className="fare-modal__row">
              <span>Yatra Platform Fee</span>
              <span className="fare-modal__amount">₹{fareBreakdown.platformFee}</span>
            </div>
          </div>

          <div className="fare-modal__total-row">
            <span>Your Fair Contribution</span>
            <span className="fare-modal__total-amount">₹{fareBreakdown.totalContribution}</span>
          </div>

          <div className="fare-modal__comparison">
            <span>Estimated Uber/Ola taxi fare for this trip: ~₹85 - ₹100</span>
            <span className="fare-modal__savings">You save ~60%!</span>
          </div>
        </div>

        <div className="fare-modal__footer">
          <Button variant="primary" fullWidth onClick={onClose}>
            Got it
          </Button>
        </div>
      </div>
    </div>
  );
};
