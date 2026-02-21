import React, { useState } from 'react';
import { useFleet } from '@/context/FleetContext';
import { FuelRecord } from '@/types';
import { formatDate, generateId } from '@/utils/helpers';
import { Fuel, Plus } from 'lucide-react';
import { toast } from 'sonner';

const FuelExpensePage: React.FC = () => {
  const { fuel, vehicles, drivers, addFuelRecord, getVehicleById, getDriverById } = useFleet();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ vehicleId: '', driverId: '', liters: '', costPerLiter: '', odometer: '', station: '' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const liters = Number(form.liters);
    const cpl = Number(form.costPerLiter);
    const record: FuelRecord = {
      id: generateId(),
      vehicleId: form.vehicleId,
      driverId: form.driverId,
      date: new Date().toISOString().split('T')[0],
      liters, costPerLiter: cpl, totalCost: liters * cpl,
      odometer: Number(form.odometer), station: form.station,
    };
    addFuelRecord(record);
    toast.success('Fuel record added');
    setShowForm(false);
    setForm({ vehicleId: '', driverId: '', liters: '', costPerLiter: '', odometer: '', station: '' });
  };

  const totalSpent = fuel.reduce((sum, f) => sum + f.totalCost, 0);
  const inputClass = "w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Fuel & Expenses</h1>
          <p className="text-sm text-muted-foreground mt-1">Total spent: <span className="font-semibold text-foreground">${totalSpent.toLocaleString()}</span></p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-premium text-primary-foreground text-sm font-medium hover:opacity-90 transition-all shadow-lg shadow-primary/20">
          <Plus className="w-4 h-4" /> Log Fuel
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-card rounded-xl border border-border p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Vehicle</label>
              <select value={form.vehicleId} onChange={e => setForm(f => ({ ...f, vehicleId: e.target.value }))} className={inputClass} required>
                <option value="">Select vehicle...</option>
                {vehicles.filter(v => v.status !== 'RETIRED').map(v => (
                  <option key={v.id} value={v.id}>{v.plateNumber}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Driver</label>
              <select value={form.driverId} onChange={e => setForm(f => ({ ...f, driverId: e.target.value }))} className={inputClass} required>
                <option value="">Select driver...</option>
                {drivers.map(d => (<option key={d.id} value={d.id}>{d.name}</option>))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Liters</label>
              <input type="number" value={form.liters} onChange={e => setForm(f => ({ ...f, liters: e.target.value }))} className={inputClass} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Cost/Liter ($)</label>
              <input type="number" step="0.01" value={form.costPerLiter} onChange={e => setForm(f => ({ ...f, costPerLiter: e.target.value }))} className={inputClass} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Odometer (km)</label>
              <input type="number" value={form.odometer} onChange={e => setForm(f => ({ ...f, odometer: e.target.value }))} className={inputClass} required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Station</label>
            <input type="text" value={form.station} onChange={e => setForm(f => ({ ...f, station: e.target.value }))} placeholder="e.g. Shell Hwy 90" className={inputClass} required />
          </div>
          <button type="submit" className="px-6 py-2.5 rounded-lg bg-gradient-premium text-primary-foreground text-sm font-semibold hover:opacity-90 transition-all shadow-lg shadow-primary/20">Add Record</button>
        </form>
      )}

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Vehicle</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Driver</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Date</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Liters</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Cost</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Station</th>
            </tr>
          </thead>
          <tbody>
            {fuel.map(f => (
              <tr key={f.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 flex items-center gap-2"><Fuel className="w-4 h-4 text-muted-foreground" /><span className="font-mono text-foreground">{getVehicleById(f.vehicleId)?.plateNumber ?? '—'}</span></td>
                <td className="px-4 py-3 text-foreground">{getDriverById(f.driverId)?.name ?? '—'}</td>
                <td className="px-4 py-3 text-foreground">{formatDate(f.date)}</td>
                <td className="px-4 py-3 text-foreground">{f.liters}L</td>
                <td className="px-4 py-3 font-semibold text-foreground">${f.totalCost.toFixed(2)}</td>
                <td className="px-4 py-3 text-foreground">{f.station}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FuelExpensePage;
