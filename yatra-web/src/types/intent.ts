import { Journey } from './journey';

export interface TravelIntent {
  id: string;
  passengerId: number;
  pickupLocation: string;
  destinationLocation: string;
  desiredTime: string;
  timeFlexibilityMins: number; // e.g. 15 for ±15 min
  createdAt: string;
  status: 'ACTIVE' | 'MATCHED' | 'EXPIRED';
}

export interface IntentMatch {
  intentId: string;
  journey: Journey;
  matchScorePercentage: number; // e.g. 94%
  routeCompatibilityScore: number;
  timeDifferenceMins: number;
}
