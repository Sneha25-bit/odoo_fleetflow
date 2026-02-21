import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFleet } from '@/context/FleetContext';
import { useAuth } from '@/context/AuthContext';
import StatusBadge from '@/components/StatusBadge';
import { Plus, Search } from 'lucide-react';
import { TripStatus } from '@/types';
import { formatDate } from '@/utils/helpers';
import { toast } from 'sonner';

const TripsPage: React.FC = () => {
  const { trips, updateTripStatus, getVehicleById, getDriverById } = useFleet();
  const { hasAccess } = useAuth();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<TripStatus | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  const canDispatch = hasAccess(['DISPATCHER', 'FLEET_MANAGER']);

  const filtered = trips
    .filter(t => filter === 'ALL' || t.status === filter)
    .filter(t => t.origin.toLowerCase().includes(search.toLowerCase()) || t.destination.toLowerCase().includes(search.toLowerCase()));

  const handleStatusChange = (tripId: string, newStatus: TripStatus) => {
    updateTripStatus(tripId, newStatus);
    toast.success(`Trip updated to ${newStatus}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Trip Management</h1>
          <p className="text-sm text-muted-foreground mt-1">Lifecycle tracking from draft to completion</p>
        </div>
        {canDispatch && (
          <button onClick={() => navigate('/trips/create')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-premium text-primary-foreground text-sm font-medium hover:opacity-90 transition-all shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4" /> New Trip
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input type="text" placeholder="Search routes..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        {(['ALL', 'DRAFT', 'DISPATCHED', 'COMPLETED', 'CANCELLED'] as const).map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}>
            {s === 'ALL' ? 'All' : s}
          </button>
        ))}
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Route</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Vehicle</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Driver</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Cargo</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Date</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                {canDispatch && <th className="text-left px-4 py-3 font-medium text-muted-foreground">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => {
                const vehicle = getVehicleById(t.vehicleId);
                const driver = getDriverById(t.driverId);
                return (
                  <tr key={t.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <span className="font-medium text-foreground">{t.origin}</span>
                      <span className="text-muted-foreground"> → </span>
                      <span className="font-medium text-foreground">{t.destination}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-foreground text-xs">{vehicle?.plateNumber ?? '—'}</td>
                    <td className="px-4 py-3 text-foreground">{driver?.name ?? '—'}</td>
                    <td className="px-4 py-3 text-foreground">{t.cargoDescription} ({(t.cargoWeightKg / 1000).toFixed(1)}t)</td>
                    <td className="px-4 py-3 text-foreground">{formatDate(t.scheduledDate)}</td>
                    <td className="px-4 py-3"><StatusBadge status={t.status} type="trip" /></td>
                    {canDispatch && (
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          {t.status === 'DRAFT' && (
                            <button onClick={() => handleStatusChange(t.id, 'DISPATCHED')}
                              className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary hover:bg-primary/20 transition">
                              Dispatch
                            </button>
                          )}
                          {t.status === 'DISPATCHED' && (
                            <button onClick={() => handleStatusChange(t.id, 'COMPLETED')}
                              className="px-2 py-1 rounded text-xs font-medium bg-[hsl(var(--status-available))]/10 text-[hsl(var(--status-available))] hover:bg-[hsl(var(--status-available))]/20 transition">
                              Complete
                            </button>
                          )}
                          {(t.status === 'DRAFT' || t.status === 'DISPATCHED') && (
                            <button onClick={() => handleStatusChange(t.id, 'CANCELLED')}
                              className="px-2 py-1 rounded text-xs font-medium bg-destructive/10 text-destructive hover:bg-destructive/20 transition">
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TripsPage;
