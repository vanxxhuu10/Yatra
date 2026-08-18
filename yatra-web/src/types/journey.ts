import { User } from './user';
import { Vehicle } from './vehicle';

export type RideMode = 'FLEXIBLE' | 'RESERVED';

export interface RouteStop {
  stopName: string;
  order: number;
  estimatedTime?: string;
  isAvailableForMidwayPickup?: boolean;
}

export interface FareBreakdown {
  baseFare: number;
  distanceKm: number;
  fuelShare: number;
  tolls: number;
  platformFee: number;
  totalContribution: number;
}

export interface Journey {
  id: string;
  provider: User;
  vehicle: Vehicle;
  pickupLocation: string;
  destinationLocation: string;
  departureTime: string;
  availableSeats: number;
  rideMode: RideMode;
  estimatedContribution: number;
  distanceKm: number;
  estimatedDurationMins: number;
  routeStops: RouteStop[];
  fareBreakdown: FareBreakdown;
  routeOptionName?: string;
  allowsMidwayHopOn: boolean;
}
