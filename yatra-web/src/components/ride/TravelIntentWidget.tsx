import React, { useState } from 'react';
import { Compass, Clock, MapPin, Sparkles, Send } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import './TravelIntentWidget.css';

interface TravelIntentWidgetProps {
  onSubmitIntent?: (intent: {
    pickup: string;
    destination: string;
    time: string;
    flexibility: number;
  }) => void;
}

export const TravelIntentWidget: React.FC<TravelIntentWidgetProps> = ({
  onSubmitIntent
}) => {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [time, setTime] = useState('2:30 PM');
  const [flexibility, setFlexibility] = useState(15);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickup || !destination) return;
    onSubmitIntent?.({ pickup, destination, time, flexibility });
  };

  return (
    <Card variant="glass" className="intent-widget">
      <div className="intent-widget__header" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="intent-widget__title-group">
          <div className="intent-widget__badge">
            <Sparkles size={14} color="#f59e0b" />
            <span>YATRA EXCLUSIVE</span>
          </div>
          <h2 className="intent-widget__title">Tell Yatra Where You're Going</h2>
          <p className="intent-widget__subtitle">
            Not leaving right now? Broadcast your travel intent and let passing community drivers match your time.
          </p>
        </div>
      </div>

      <form className="intent-widget__form" onSubmit={handleSubmit}>
        <div className="intent-widget__inputs">
          <div className="intent-widget__field">
            <MapPin size={16} color="#0d9488" className="intent-widget__icon" />
            <input
              type="text"
              placeholder="Pickup Location (e.g. Bus Stand)"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="intent-widget__input"
              required
            />
          </div>

          <div className="intent-widget__field">
            <MapPin size={16} color="#f59e0b" className="intent-widget__icon" />
            <input
              type="text"
              placeholder="Destination (e.g. Mall Road Market)"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="intent-widget__input"
              required
            />
          </div>

          <div className="intent-widget__flex-row">
            <div className="intent-widget__field intent-widget__field--time">
              <Clock size={16} color="#64748b" className="intent-widget__icon" />
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="intent-widget__input"
              />
            </div>

            <div className="intent-widget__flexibility-selector">
              <span className="intent-widget__flex-label">Flexibility:</span>
              {[15, 30].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  className={`intent-widget__flex-chip ${flexibility === mins ? 'intent-widget__flex-chip--active' : ''}`}
                  onClick={() => setFlexibility(mins)}
                >
                  ±{mins}m
                </button>
              ))}
            </div>
          </div>
        </div>

        <Button
          type="submit"
          variant="amber"
          fullWidth
          icon={<Send size={16} />}
          className="intent-widget__submit"
        >
          Broadcast Travel Intent
        </Button>
      </form>
    </Card>
  );
};
