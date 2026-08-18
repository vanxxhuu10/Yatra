export interface User {
  id: number;
  name: string;
  phone: string;
  rating?: number;
  avatarUrl?: string;
  trustScore?: number;
  isVerifiedIdentity?: boolean;
  isVerifiedPhone?: boolean;
  totalTripsCompleted?: number;
}
