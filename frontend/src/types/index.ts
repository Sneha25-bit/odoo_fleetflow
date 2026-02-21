// === Roles ===
export type UserRole = 'DISPATCHER' | 'FLEET_MANAGER' | 'SAFETY_OFFICER' | 'FINANCE';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

// === Vehicles ===
export type VehicleStatus = 'AVAILABLE' | 'ON_TRIP' | 'IN_SHOP' | 'RETIRED';

export interface Vehicle {
  id: string;
  plateNumber: string;
  make: string;
  model: string;
  year: number;
  status: VehicleStatus;
  capacityKg: number;
  mileage: number;
  lastServiceDate: string;
  nextServiceDue: string;
  fuelType: 'Diesel' | 'Petrol' | 'Electric' | 'Hybrid';
}

// === Drivers ===
export type DriverStatus = 'ON_DUTY' | 'ON_TRIP' | 'SUSPENDED';

export interface Driver {
  id: string;
  name: string;
  phone: string;
  licenseNumber: string;
  licenseExpiry: string;
  status: DriverStatus;
  totalTrips: number;
  rating: number;
}

// === Trips ===
export type TripStatus = 'DRAFT' | 'DISPATCHED' | 'COMPLETED' | 'CANCELLED';

export interface Trip {
  id: string;
  origin: string;
  destination: string;
  vehicleId: string;
  driverId: string;
  status: TripStatus;
  cargoDescription: string;
  cargoWeightKg: number;
  scheduledDate: string;
  completedDate?: string;
  distance?: number;
  estimatedCost?: number;
}

// === Maintenance ===
export interface MaintenanceRecord {
  id: string;
  vehicleId: string;
  type: 'Preventive' | 'Corrective' | 'Emergency';
  description: string;
  date: string;
  cost: number;
  status: 'Scheduled' | 'In Progress' | 'Completed';
}

// === Fuel & Expense ===
export interface FuelRecord {
  id: string;
  vehicleId: string;
  driverId: string;
  date: string;
  liters: number;
  costPerLiter: number;
  totalCost: number;
  odometer: number;
  station: string;
}

// === Role‑based route access ===
export const ROLE_ROUTES: Record<UserRole, string[]> = {
  DISPATCHER: ['/dashboard', '/trips', '/trips/create', '/vehicles', '/drivers', '/profile', '/settings'],
  FLEET_MANAGER: ['/dashboard', '/vehicles', '/drivers', '/trips', '/trips/create', '/maintenance', '/fuel-expense', '/analytics', '/reports', '/profile', '/settings'],
  SAFETY_OFFICER: ['/dashboard', '/drivers', '/vehicles', '/maintenance', '/profile', '/settings'],
  FINANCE: ['/dashboard', '/analytics', '/fuel-expense', '/maintenance', '/reports', '/profile', '/settings'],
};

export const ROLE_DEFAULT_ROUTE: Record<UserRole, string> = {
  DISPATCHER: '/trips',
  FLEET_MANAGER: '/dashboard',
  SAFETY_OFFICER: '/drivers',
  FINANCE: '/analytics',
};
