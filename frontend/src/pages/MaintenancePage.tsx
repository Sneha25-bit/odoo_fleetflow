import React, { useState } from 'react';
import { useFleet } from '@/context/FleetContext';
import StatusBadge from '@/components/StatusBadge';
import { Wrench, Plus } from 'lucide-react';
import { MaintenanceRecord } from '@/types';
import { formatDate, generateId } from '@/utils/helpers';
import { toast } from 'sonner';

const MaintenancePage: React.FC = () => {
  const { maintenance, vehicles, addMaintenance, getVehicleById } = useFleet();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ vehicleId: '', type: 'Preventive' as MaintenanceRecord['type'], description: '', cost: '' });

  // Only non-retired vehicles can have maintenance
  const eligibleVehicles = vehicles.filter(v => v.status !== 'RETIRED');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const record: MaintenanceRecord = {
      id: generateId(),
      vehicleId: form.vehicleId,
      type: form.type,
      description: form.description,
      date: new Date().toISOString().split('T')[0],
      cost: Number(form.cost) || 0,
      status: 'In Progress',
    };
    addMaintenance(record);
    toast.success(`Maintenance added — vehicle moved to IN_SHOP`);
    setShowForm(false);
    setForm({ vehicleId: '', type: 'Preventive', description: '', cost: '' });
  };

  const inputClass = "w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Maintenance</h1>
          <p className="text-sm text-muted-foreground mt-1">Adding maintenance sets vehicle status to IN_SHOP</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-premium text-primary-foreground text-sm font-medium hover:opacity-90 transition-all shadow-lg shadow-primary/20">
          <Plus className="w-4 h-4" /> Add Record
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-card rounded-xl border border-border p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Vehicle</label>
              <select value={form.vehicleId} onChange={e => setForm(f => ({ ...f, vehicleId: e.target.value }))} className={inputClass} required>
                <option value="">Select vehicle...</option>
                {eligibleVehicles.map(v => (
                  <option key={v.id} value={v.id}>{v.plateNumber} — {v.make} {v.model}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Type</label>
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as MaintenanceRecord['type'] }))} className={inputClass}>
                <option value="Preventive">Preventive</option>
                <option value="Corrective">Corrective</option>
                <option value="Emergency">Emergency</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
            <input type="text" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="e.g. Brake pad replacement" className={inputClass} required />
          </div>
          <div className="max-w-xs">
            <label className="block text-sm font-medium text-foreground mb-1.5">Cost ($)</label>
            <input type="number" value={form.cost} onChange={e => setForm(f => ({ ...f, cost: e.target.value }))} placeholder="0" className={inputClass} />
          </div>
          <button type="submit" className="px-6 py-2.5 rounded-lg bg-gradient-premium text-primary-foreground text-sm font-semibold hover:opacity-90 transition-all shadow-lg shadow-primary/20">
            Add Maintenance
          </button>
        </form>
      )}

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Vehicle</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Type</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Description</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Date</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Cost</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {maintenance.map(m => {
              const v = getVehicleById(m.vehicleId);
              return (
                <tr key={m.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium text-foreground">{v?.plateNumber ?? '—'}</span>
                  </td>
                  <td className="px-4 py-3 text-foreground">{m.type}</td>
                  <td className="px-4 py-3 text-foreground">{m.description}</td>
                  <td className="px-4 py-3 text-foreground">{formatDate(m.date)}</td>
                  <td className="px-4 py-3 text-foreground">${m.cost.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`status-badge ${m.status === 'Completed' ? 'bg-[hsl(var(--status-completed-bg))] text-[hsl(var(--status-completed))]' : 'bg-[hsl(var(--status-in-shop-bg))] text-[hsl(var(--status-in-shop))]'}`}>
                      {m.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MaintenancePage;
