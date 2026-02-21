import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFleet } from '@/context/FleetContext';
import { Trip } from '@/types';
import { generateId } from '@/utils/helpers';
import { toast } from 'sonner';
import { AlertTriangle } from 'lucide-react';

/**
 * Trip Creation Form - enforces business rules:
 * - Only AVAILABLE vehicles shown
 * - Only ON_DUTY drivers with valid licenses shown
 * - Cargo weight must not exceed vehicle capacity
 * - Submit disabled until all rules pass
 */
const TripCreatePage: React.FC = () => {
  const { availableVehicles, availableDrivers, addTrip, updateTripStatus, getVehicleById } = useFleet();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    origin: '',
    destination: '',
    vehicleId: '',
    driverId: '',
    cargoDescription: '',
    cargoWeightKg: '',
    scheduledDate: '',
    dispatchNow: false,
  });

  const selectedVehicle = form.vehicleId ? getVehicleById(form.vehicleId) : null;
  const cargoWeight = Number(form.cargoWeightKg) || 0;
  const overweight = selectedVehicle ? cargoWeight > selectedVehicle.capacityKg : false;

  // Validation: all fields filled, no overweight
  const isValid =
    form.origin.trim() !== '' &&
    form.destination.trim() !== '' &&
    form.vehicleId !== '' &&
    form.driverId !== '' &&
    form.cargoDescription.trim() !== '' &&
    cargoWeight > 0 &&
    form.scheduledDate !== '' &&
    !overweight;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    const trip: Trip = {
      id: generateId(),
      origin: form.origin,
      destination: form.destination,
      vehicleId: form.vehicleId,
      driverId: form.driverId,
      cargoDescription: form.cargoDescription,
      cargoWeightKg: cargoWeight,
      scheduledDate: form.scheduledDate,
      status: 'DRAFT',
    };

    addTrip(trip);

    // If dispatch now, immediately move to DISPATCHED (sets vehicle/driver to ON_TRIP)
    if (form.dispatchNow) {
      updateTripStatus(trip.id, 'DISPATCHED');
      toast.success('Trip created and dispatched');
    } else {
      toast.success('Trip saved as draft');
    }

    navigate('/trips');
  };

  const inputClass = "w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Create New Trip</h1>
        <p className="text-sm text-muted-foreground mt-1">Rule-based dispatch — only eligible vehicles and drivers are shown</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-card rounded-xl border border-border p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Origin</label>
            <input type="text" value={form.origin} onChange={e => setForm(f => ({ ...f, origin: e.target.value }))} placeholder="e.g. Chicago, IL" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Destination</label>
            <input type="text" value={form.destination} onChange={e => setForm(f => ({ ...f, destination: e.target.value }))} placeholder="e.g. Detroit, MI" className={inputClass} />
          </div>
        </div>

        {/* Vehicle — only AVAILABLE */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Vehicle <span className="text-xs text-muted-foreground">(only available vehicles)</span>
          </label>
          <select value={form.vehicleId} onChange={e => setForm(f => ({ ...f, vehicleId: e.target.value }))} className={inputClass}>
            <option value="">Select vehicle...</option>
            {availableVehicles.map(v => (
              <option key={v.id} value={v.id}>{v.plateNumber} — {v.make} {v.model} ({(v.capacityKg / 1000).toFixed(0)}t capacity)</option>
            ))}
          </select>
          {availableVehicles.length === 0 && (
            <p className="text-xs text-destructive mt-1">No vehicles available. All are on trip, in maintenance, or retired.</p>
          )}
        </div>

        {/* Driver — only ON_DUTY with valid license */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Driver <span className="text-xs text-muted-foreground">(on-duty, valid license only)</span>
          </label>
          <select value={form.driverId} onChange={e => setForm(f => ({ ...f, driverId: e.target.value }))} className={inputClass}>
            <option value="">Select driver...</option>
            {availableDrivers.map(d => (
              <option key={d.id} value={d.id}>{d.name} — Rating {d.rating}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Cargo Description</label>
            <input type="text" value={form.cargoDescription} onChange={e => setForm(f => ({ ...f, cargoDescription: e.target.value }))} placeholder="e.g. Auto parts" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Cargo Weight (kg)</label>
            <input type="number" value={form.cargoWeightKg} onChange={e => setForm(f => ({ ...f, cargoWeightKg: e.target.value }))} placeholder="e.g. 12000" className={inputClass} />
            {overweight && (
              <div className="flex items-center gap-1 mt-1 text-xs text-destructive">
                <AlertTriangle className="w-3 h-3" />
                Exceeds vehicle capacity of {selectedVehicle && (selectedVehicle.capacityKg / 1000).toFixed(0)}t
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Scheduled Date</label>
          <input type="date" value={form.scheduledDate} onChange={e => setForm(f => ({ ...f, scheduledDate: e.target.value }))} className={inputClass} />
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={form.dispatchNow} onChange={e => setForm(f => ({ ...f, dispatchNow: e.target.checked }))}
            className="rounded border-input" />
          <span className="text-sm text-foreground">Dispatch immediately after creation</span>
        </label>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={!isValid}
            className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
            title={!isValid ? 'Complete all fields and ensure cargo weight is within vehicle capacity' : ''}>
            {form.dispatchNow ? 'Create & Dispatch' : 'Save as Draft'}
          </button>
          <button type="button" onClick={() => navigate('/trips')}
            className="px-6 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TripCreatePage;
