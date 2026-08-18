export type VehicleType = 'Bike' | 'Scooter' | 'Car' | 'Auto' | 'E-Rickshaw';

export interface Vehicle {
  id: number;
  userId: number;
  vehicleType: VehicleType;
  registrationNumber: string;
  brandModel: string;
  capacity: number;
  fuelType?: 'Petrol' | 'Diesel' | 'Electric' | 'CNG';
  isRcVerified?: boolean;
  imageUrl?: string;
}
