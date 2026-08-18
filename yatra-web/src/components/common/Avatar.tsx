import React from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import './Avatar.css';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  isVerified?: boolean;
  rating?: number;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name,
  size = 'md',
  isVerified = false,
  rating
}) => {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('');

  return (
    <div className={`yatra-avatar-wrapper yatra-avatar-wrapper--${size}`}>
      {src ? (
        <img src={src} alt={name} className="yatra-avatar__img" />
      ) : (
        <div className="yatra-avatar__fallback">{initials}</div>
      )}
      {isVerified && (
        <span className="yatra-avatar__verified-badge" title="Verified Member">
          <CheckCircle2 size={12} />
        </span>
      )}
      {rating && (
        <span className="yatra-avatar__rating-pill">
          <Star size={10} fill="#f59e0b" color="#f59e0b" />
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};
