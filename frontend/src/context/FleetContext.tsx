import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Vehicle, Driver, Trip, MaintenanceRecord, FuelRecord, VehicleStatus, DriverStatus, TripStatus } from '@/types';

interface FleetContextType {
  vehicles: Vehicle[];
  drivers: Driver[];
  trips: Trip[];
  maintenance: MaintenanceRecord[];
  fuel: FuelRecord[];
  loading: boolean;
  // Vehicle actions
  updateVehicleStatus: (id: string, status: VehicleStatus) => Promise<void>;
  // Driver actions
  updateDriverStatus: (id: string, status: DriverStatus) => Promise<void>;
  // Trip actions
  addTrip: (trip: Trip) => Promise<void>;
  updateTripStatus: (id: string, status: TripStatus) => Promise<void>;
  // Maintenance actions
  addMaintenance: (record: MaintenanceRecord) => Promise<void>;
  // Fuel actions
  addFuelRecord: (record: FuelRecord) => Promise<void>;
  // Helpers
  getVehicleById: (id: string) => Vehicle | undefined;
  getDriverById: (id: string) => Driver | undefined;
  availableVehicles: Vehicle[];
  availableDrivers: Driver[];
  isDriverLicenseExpired: (driver: Driver) => boolean;
  refreshData: () => Promise<void>;
}

const FleetContext = createContext<FleetContextType | null>(null);

const API_BASE = 'http://localhost:5001/api/fleet';

export const FleetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [maintenance, setMaintenance] = useState<MaintenanceRecord[]>([]);
  const [fuel, setFuel] = useState<FuelRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
    const token = localStorage.getItem('fleetflow-token');
    return fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
  };

  const refreshData = useCallback(async () => {
    try {
      const [vRes, dRes, tRes, mRes, fRes] = await Promise.all([
        fetchWithAuth(`${API_BASE}/vehicles`),
        fetchWithAuth(`${API_BASE}/drivers`),
        fetchWithAuth(`${API_BASE}/trips`),
        fetchWithAuth(`${API_BASE}/maintenance`),
        fetchWithAuth(`${API_BASE}/fuel`),
      ]);

      const [vDataRaw, dDataRaw, tDataRaw, mDataRaw, fDataRaw] = await Promise.all([
        vRes.json(), dRes.json(), tRes.json(), mRes.json(), fRes.json()
      ]);

      // Map snake_case from MySQL to camelCase for Frontend
      const vData = vDataRaw.map((v: any) => ({
        id: v.id,
        plateNumber: v.plate_number,
        make: v.make,
        model: v.model,
        year: v.year,
        status: v.status,
        capacityKg: v.capacity_kg || 0,
        mileage: v.mileage || 0,
        lastServiceDate: v.last_service_date || new Date().toISOString(),
        nextServiceDue: v.next_service_due || new Date().toISOString(),
        fuelType: v.fuel_type
      }));

      const dData = dDataRaw.map((d: any) => ({
        id: d.id,
        name: d.name,
        phone: d.phone,
        licenseNumber: d.license_number,
        licenseExpiry: d.license_expiry || new Date().toISOString(),
        status: d.status,
        totalTrips: d.total_trips || 0,
        rating: Number(d.rating || 0)
      }));

      const tData = tDataRaw.map((t: any) => ({
        id: t.id,
        origin: t.origin,
        destination: t.destination,
        vehicleId: t.vehicle_id,
        driverId: t.driver_id,
        status: t.status,
        cargoDescription: t.cargo_description,
        cargoWeightKg: t.cargo_weight_kg || 0,
        scheduledDate: t.scheduled_date
      }));

      const mData = mDataRaw.map((m: any) => ({
        id: m.id,
        vehicleId: m.vehicle_id,
        type: m.type,
        date: m.date,
        cost: m.cost || 0,
        description: m.description,
        status: m.status
      }));

      const fData = fDataRaw.map((f: any) => ({
        id: f.id,
        vehicleId: f.vehicle_id,
        date: f.date,
        liters: f.amount_liters || 0,
        totalCost: f.total_cost || 0,
        location: f.location,
        receiptUrl: f.receipt_url
      }));

      setVehicles(vData);
      setDrivers(dData);
      setTrips(tData);
      setMaintenance(mData);
      setFuel(fData);
    } catch (error) {
      console.error('Error fetching fleet data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const updateVehicleStatus = useCallback(async (id: string, status: VehicleStatus) => {
    await fetchWithAuth(`${API_BASE}/vehicles/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await refreshData();
  }, [refreshData]);

  const updateDriverStatus = useCallback(async (id: string, status: DriverStatus) => {
    await fetchWithAuth(`${API_BASE}/drivers/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await refreshData();
  }, [refreshData]);

  const addTrip = useCallback(async (trip: any) => {
    await fetchWithAuth(`${API_BASE}/trips`, {
      method: 'POST',
      body: JSON.stringify({
        vehicle_id: trip.vehicleId,
        driver_id: trip.driverId,
        origin: trip.origin,
        destination: trip.destination,
        scheduled_date: trip.scheduledDate,
        cargo_description: trip.cargoDescription,
        status: trip.status || 'DRAFT'
      }),
    });
    await refreshData();
  }, [refreshData]);

  const updateTripStatus = useCallback(async (id: string, status: TripStatus) => {
    await fetchWithAuth(`${API_BASE}/trips/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await refreshData();
  }, [refreshData]);

  const addMaintenance = useCallback(async (record: any) => {
    await fetchWithAuth(`${API_BASE}/maintenance`, {
      method: 'POST',
      body: JSON.stringify({
        vehicle_id: record.vehicleId,
        type: record.type,
        date: record.date,
        cost: record.cost,
        description: record.description,
        status: record.status
      }),
    });
    await refreshData();
  }, [refreshData]);

  const addFuelRecord = useCallback(async (record: any) => {
    await fetchWithAuth(`${API_BASE}/fuel`, {
      method: 'POST',
      body: JSON.stringify({
        vehicle_id: record.vehicleId,
        date: record.date,
        amount_liters: record.amountLiters,
        total_cost: record.totalCost,
        location: record.location,
        receipt_url: record.receiptUrl
      }),
    });
    await refreshData();
  }, [refreshData]);

  const getVehicleById = useCallback((id: string) => vehicles.find(v => v.id === id), [vehicles]);
  const getDriverById = useCallback((id: string) => drivers.find(d => d.id === id), [drivers]);

  const isDriverLicenseExpired = useCallback((driver: Driver) => {
    return new Date(driver.licenseExpiry) < new Date();
  }, []);

  const availableVehicles = vehicles.filter(v => v.status === 'AVAILABLE');
  const availableDrivers = drivers.filter(d => d.status === 'ON_DUTY' && !isDriverLicenseExpired(d));

  return (
    <FleetContext.Provider value={{
      vehicles, drivers, trips, maintenance, fuel, loading,
      updateVehicleStatus, updateDriverStatus,
      addTrip, updateTripStatus,
      addMaintenance, addFuelRecord,
      getVehicleById, getDriverById,
      availableVehicles, availableDrivers,
      isDriverLicenseExpired, refreshData
    }}>
      {children}
    </FleetContext.Provider>
  );
};

export const useFleet = () => {
  const ctx = useContext(FleetContext);
  if (!ctx) throw new Error('useFleet must be used within FleetProvider');
  return ctx;
};
