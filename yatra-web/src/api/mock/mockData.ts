import { User } from '../../types/user';
import { Vehicle } from '../../types/vehicle';
import { Journey } from '../../types/journey';
import { TravelIntent, IntentMatch } from '../../types/intent';

export const mockUsers: User[] = [
  {
    id: 1,
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    rating: 4.9,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    trustScore: 96,
    isVerifiedIdentity: true,
    isVerifiedPhone: true,
    totalTripsCompleted: 142
  },
  {
    id: 2,
    name: 'Priya Verma',
    phone: '+91 98123 45678',
    rating: 4.8,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
    trustScore: 92,
    isVerifiedIdentity: true,
    isVerifiedPhone: true,
    totalTripsCompleted: 89
  },
  {
    id: 3,
    name: 'Amit Patel',
    phone: '+91 97111 22334',
    rating: 4.7,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    trustScore: 88,
    isVerifiedIdentity: true,
    isVerifiedPhone: true,
    totalTripsCompleted: 54
  }
];

export const mockVehicles: Vehicle[] = [
  {
    id: 101,
    userId: 1,
    vehicleType: 'Scooter',
    registrationNumber: 'UK 07 AB 1234',
    brandModel: 'Honda Activa 6G',
    capacity: 1,
    fuelType: 'Petrol',
    isRcVerified: true
  },
  {
    id: 102,
    userId: 2,
    vehicleType: 'Car',
    registrationNumber: 'DL 03 CA 9876',
    brandModel: 'Honda City i-VTEC',
    capacity: 3,
    fuelType: 'Petrol',
    isRcVerified: true
  },
  {
    id: 103,
    userId: 3,
    vehicleType: 'E-Rickshaw',
    registrationNumber: 'UP 14 ER 5544',
    brandModel: 'Mahindra Treo',
    capacity: 4,
    fuelType: 'Electric',
    isRcVerified: true
  }
];

export const mockJourneys: Journey[] = [
  {
    id: 'j-01',
    provider: mockUsers[0],
    vehicle: mockVehicles[0],
    pickupLocation: 'Bus Stand Junction',
    destinationLocation: 'Mall Road Market',
    departureTime: '2:30 PM (In 10 mins)',
    availableSeats: 1,
    rideMode: 'FLEXIBLE',
    estimatedContribution: 35,
    distanceKm: 2.8,
    estimatedDurationMins: 12,
    routeOptionName: 'Via Clock Tower Road',
    allowsMidwayHopOn: true,
    routeStops: [
      { stopName: 'Bus Stand Junction', order: 1, estimatedTime: '2:30 PM', isAvailableForMidwayPickup: true },
      { stopName: 'Clock Tower Circle', order: 2, estimatedTime: '2:36 PM', isAvailableForMidwayPickup: true },
      { stopName: 'Mall Road Market', order: 3, estimatedTime: '2:42 PM', isAvailableForMidwayPickup: true }
    ],
    fareBreakdown: {
      baseFare: 15,
      distanceKm: 2.8,
      fuelShare: 12,
      tolls: 0,
      platformFee: 8,
      totalContribution: 35
    }
  },
  {
    id: 'j-02',
    provider: mockUsers[1],
    vehicle: mockVehicles[1],
    pickupLocation: 'Railway Station Gate 1',
    destinationLocation: 'IT Park Sector 4',
    departureTime: '3:00 PM',
    availableSeats: 2,
    rideMode: 'RESERVED',
    estimatedContribution: 95,
    distanceKm: 11.5,
    estimatedDurationMins: 28,
    routeOptionName: 'Via Bypass Expressway',
    allowsMidwayHopOn: false,
    routeStops: [
      { stopName: 'Railway Station Gate 1', order: 1, estimatedTime: '3:00 PM', isAvailableForMidwayPickup: true },
      { stopName: 'IT Park Sector 4', order: 2, estimatedTime: '3:28 PM', isAvailableForMidwayPickup: true }
    ],
    fareBreakdown: {
      baseFare: 30,
      distanceKm: 11.5,
      fuelShare: 45,
      tolls: 10,
      platformFee: 10,
      totalContribution: 95
    }
  },
  {
    id: 'j-03',
    provider: mockUsers[2],
    vehicle: mockVehicles[2],
    pickupLocation: 'Subhash Chowk',
    destinationLocation: 'District Hospital',
    departureTime: '2:45 PM',
    availableSeats: 3,
    rideMode: 'FLEXIBLE',
    estimatedContribution: 25,
    distanceKm: 4.2,
    estimatedDurationMins: 16,
    routeOptionName: 'Via Main Bazaar Road',
    allowsMidwayHopOn: true,
    routeStops: [
      { stopName: 'Subhash Chowk', order: 1, estimatedTime: '2:45 PM', isAvailableForMidwayPickup: true },
      { stopName: 'Gandhi Statue', order: 2, estimatedTime: '2:52 PM', isAvailableForMidwayPickup: true },
      { stopName: 'District Hospital', order: 3, estimatedTime: '3:01 PM', isAvailableForMidwayPickup: true }
    ],
    fareBreakdown: {
      baseFare: 10,
      distanceKm: 4.2,
      fuelShare: 10,
      tolls: 0,
      platformFee: 5,
      totalContribution: 25
    }
  }
];

export const mockIntents: TravelIntent[] = [
  {
    id: 'intent-01',
    passengerId: 100,
    pickupLocation: 'Bus Stand Junction',
    destinationLocation: 'Mall Road Market',
    desiredTime: '2:30 PM',
    timeFlexibilityMins: 15,
    createdAt: new Date().toISOString(),
    status: 'ACTIVE'
  }
];

export const mockMatches: IntentMatch[] = [
  {
    intentId: 'intent-01',
    journey: mockJourneys[0],
    matchScorePercentage: 96,
    routeCompatibilityScore: 98,
    timeDifferenceMins: 0
  }
];
