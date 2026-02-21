import { Vehicle, Driver, Trip, MaintenanceRecord, FuelRecord, User } from '@/types';

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'James Carter', email: 'dispatcher@fleetflow.com', role: 'DISPATCHER' },
  { id: 'u2', name: 'Sarah Mitchell', email: 'manager@fleetflow.com', role: 'FLEET_MANAGER' },
  { id: 'u3', name: 'Officer Ruiz', email: 'safety@fleetflow.com', role: 'SAFETY_OFFICER' },
  { id: 'u4', name: 'Linda Chen', email: 'finance@fleetflow.com', role: 'FINANCE' },
];

export const MOCK_VEHICLES: Vehicle[] = [
  { id: 'v1', plateNumber: 'FL-1024', make: 'Volvo', model: 'FH16', year: 2022, status: 'AVAILABLE', capacityKg: 25000, mileage: 45200, lastServiceDate: '2025-12-01', nextServiceDue: '2026-03-01', fuelType: 'Diesel' },
  { id: 'v2', plateNumber: 'FL-2048', make: 'Mercedes', model: 'Actros', year: 2023, status: 'ON_TRIP', capacityKg: 18000, mileage: 31000, lastServiceDate: '2026-01-15', nextServiceDue: '2026-04-15', fuelType: 'Diesel' },
  { id: 'v3', plateNumber: 'FL-3072', make: 'Scania', model: 'R500', year: 2021, status: 'IN_SHOP', capacityKg: 22000, mileage: 67800, lastServiceDate: '2026-02-01', nextServiceDue: '2026-02-28', fuelType: 'Diesel' },
  { id: 'v4', plateNumber: 'FL-4096', make: 'DAF', model: 'XF', year: 2023, status: 'AVAILABLE', capacityKg: 20000, mileage: 12500, lastServiceDate: '2026-01-20', nextServiceDue: '2026-04-20', fuelType: 'Diesel' },
  { id: 'v5', plateNumber: 'FL-5120', make: 'MAN', model: 'TGX', year: 2020, status: 'RETIRED', capacityKg: 24000, mileage: 150000, lastServiceDate: '2025-06-01', nextServiceDue: '2025-09-01', fuelType: 'Diesel' },
  { id: 'v6', plateNumber: 'FL-6144', make: 'Iveco', model: 'S-Way', year: 2024, status: 'AVAILABLE', capacityKg: 19000, mileage: 5200, lastServiceDate: '2026-02-10', nextServiceDue: '2026-05-10', fuelType: 'Hybrid' },
];

export const MOCK_DRIVERS: Driver[] = [
  { id: 'd1', name: 'Tom Harris', phone: '+1-555-0101', licenseNumber: 'CDL-78234', licenseExpiry: '2027-06-15', status: 'ON_DUTY', totalTrips: 234, rating: 4.8 },
  { id: 'd2', name: 'Mike Johnson', phone: '+1-555-0102', licenseNumber: 'CDL-45678', licenseExpiry: '2026-08-20', status: 'ON_TRIP', totalTrips: 189, rating: 4.5 },
  { id: 'd3', name: 'Carlos Mendez', phone: '+1-555-0103', licenseNumber: 'CDL-91234', licenseExpiry: '2025-11-30', status: 'ON_DUTY', totalTrips: 312, rating: 4.9 },
  { id: 'd4', name: 'Alex Petrov', phone: '+1-555-0104', licenseNumber: 'CDL-33456', licenseExpiry: '2026-12-01', status: 'SUSPENDED', totalTrips: 56, rating: 3.2 },
  { id: 'd5', name: 'Ryan Cooper', phone: '+1-555-0105', licenseNumber: 'CDL-55789', licenseExpiry: '2027-03-10', status: 'ON_DUTY', totalTrips: 145, rating: 4.6 },
];

export const MOCK_TRIPS: Trip[] = [
  { id: 't1', origin: 'Chicago, IL', destination: 'Detroit, MI', vehicleId: 'v2', driverId: 'd2', status: 'DISPATCHED', cargoDescription: 'Auto parts', cargoWeightKg: 12000, scheduledDate: '2026-02-20', distance: 450, estimatedCost: 1800 },
  { id: 't2', origin: 'Dallas, TX', destination: 'Houston, TX', vehicleId: 'v1', driverId: 'd1', status: 'COMPLETED', cargoDescription: 'Electronics', cargoWeightKg: 8500, scheduledDate: '2026-02-15', completedDate: '2026-02-16', distance: 385, estimatedCost: 1200 },
  { id: 't3', origin: 'Los Angeles, CA', destination: 'Phoenix, AZ', vehicleId: 'v4', driverId: 'd5', status: 'DRAFT', cargoDescription: 'Furniture', cargoWeightKg: 15000, scheduledDate: '2026-02-25', distance: 600, estimatedCost: 2100 },
  { id: 't4', origin: 'Miami, FL', destination: 'Atlanta, GA', vehicleId: 'v1', driverId: 'd3', status: 'CANCELLED', cargoDescription: 'Perishables', cargoWeightKg: 9000, scheduledDate: '2026-02-10', distance: 1060, estimatedCost: 3200 },
];

export const MOCK_MAINTENANCE: MaintenanceRecord[] = [
  { id: 'm1', vehicleId: 'v3', type: 'Corrective', description: 'Transmission repair', date: '2026-02-01', cost: 4500, status: 'In Progress' },
  { id: 'm2', vehicleId: 'v1', type: 'Preventive', description: 'Oil change and filter replacement', date: '2025-12-01', cost: 350, status: 'Completed' },
  { id: 'm3', vehicleId: 'v2', type: 'Preventive', description: 'Brake pad inspection', date: '2026-01-15', cost: 600, status: 'Completed' },
];

export const MOCK_FUEL: FuelRecord[] = [
  { id: 'f1', vehicleId: 'v1', driverId: 'd1', date: '2026-02-14', liters: 180, costPerLiter: 1.45, totalCost: 261, odometer: 45000, station: 'Shell Hwy 90' },
  { id: 'f2', vehicleId: 'v2', driverId: 'd2', date: '2026-02-19', liters: 200, costPerLiter: 1.52, totalCost: 304, odometer: 31000, station: 'BP Interstate' },
  { id: 'f3', vehicleId: 'v4', driverId: 'd5', date: '2026-02-18', liters: 150, costPerLiter: 1.48, totalCost: 222, odometer: 12300, station: 'Chevron Main St' },
];
