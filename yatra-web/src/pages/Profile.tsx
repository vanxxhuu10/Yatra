import React from 'react';
import { ShieldCheck, Star, Award, CheckCircle2, Phone, FileCheck, MapPin } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Avatar } from '../components/common/Avatar';
import { Badge } from '../components/common/Badge';
import './Profile.css';

export const Profile: React.FC = () => {
  return (
    <div className="profile-page animate-fade-in">
      <Card className="profile-hero">
        <div className="profile-hero__top">
          <Avatar
            name="Vansh Sharma"
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250"
            size="lg"
            isVerified={true}
          />
          <div className="profile-hero__details">
            <h2 className="profile-hero__name">Vansh Sharma</h2>
            <span className="profile-hero__phone">+91 98765 12345</span>
            <div className="profile-hero__ratings">
              <Star size={14} fill="#f59e0b" color="#f59e0b" />
              <span className="profile-hero__rating-val">4.9</span>
              <span className="profile-hero__rating-count">(127 Completed Journeys)</span>
            </div>
          </div>
        </div>

        {/* Trust Score Gauge Card */}
        <div className="profile-trust-card">
          <div className="profile-trust-card__header">
            <div className="profile-trust-card__title-group">
              <ShieldCheck size={20} color="#10b981" />
              <h3>Community Trust Score</h3>
            </div>
            <span className="profile-trust-card__score">96 / 100</span>
          </div>

          <div className="profile-trust-card__progress-bar">
            <div className="profile-trust-card__fill" style={{ width: '96%' }} />
          </div>

          <p className="profile-trust-card__hint">
            Calculated based on verified government identity, verified vehicle RC, positive ratings, and emergency contact verification.
          </p>
        </div>
      </Card>

      {/* Verification Badges */}
      <Card className="profile-section">
        <h3 className="profile-section__title">Identity & Security Verifications</h3>
        <div className="profile-verifications-list">
          <div className="profile-verification-item">
            <div className="profile-verification-icon profile-verification-icon--success">
              <CheckCircle2 size={18} />
            </div>
            <div className="profile-verification-text">
              <span className="profile-verification-label">Government ID (Aadhaar/DL)</span>
              <span className="profile-verification-status">Verified on 12 Jan 2026</span>
            </div>
          </div>

          <div className="profile-verification-item">
            <div className="profile-verification-icon profile-verification-icon--success">
              <Phone size={18} />
            </div>
            <div className="profile-verification-text">
              <span className="profile-verification-label">Phone Number & OTP</span>
              <span className="profile-verification-status">+91 98765 12345 Verified</span>
            </div>
          </div>

          <div className="profile-verification-item">
            <div className="profile-verification-icon profile-verification-icon--success">
              <FileCheck size={18} />
            </div>
            <div className="profile-verification-text">
              <span className="profile-verification-label">Vehicle Registration (RC)</span>
              <span className="profile-verification-status">Honda Activa 6G Verified</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
