import React, { useState } from 'react';
import { useFleet } from '@/context/FleetContext';
import StatusBadge from '@/components/StatusBadge';
import { Truck, Search } from 'lucide-react';
import { VehicleStatus } from '@/types';
import { formatDate } from '@/utils/helpers';

const VehiclesPage: React.FC = () => {
  const { vehicles } = useFleet();
  const [filter, setFilter] = useState<VehicleStatus | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  const filtered = vehicles
    .filter(v => filter === 'ALL' || v.status === filter)
    .filter(v => v.plateNumber.toLowerCase().includes(search.toLowerCase()) || v.make.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Vehicle Registry</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage fleet vehicles and their lifecycle status</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search vehicles..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        {(['ALL', 'AVAILABLE', 'ON_TRIP', 'IN_SHOP', 'RETIRED'] as const).map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
          >
            {s === 'ALL' ? 'All' : s.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Vehicle</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Plate</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Capacity</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Mileage</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Next Service</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Fuel</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(v => (
                <tr key={v.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">{v.make} {v.model}</span>
                      <span className="text-xs text-muted-foreground">{v.year}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-foreground">{v.plateNumber}</td>
                  <td className="px-4 py-3"><StatusBadge status={v.status} type="vehicle" /></td>
                  <td className="px-4 py-3 text-foreground">{(v.capacityKg / 1000).toFixed(0)}t</td>
                  <td className="px-4 py-3 text-foreground">{v.mileage.toLocaleString()} km</td>
                  <td className="px-4 py-3 text-foreground">
                    <span className={new Date(v.nextServiceDue) < new Date() ? 'text-destructive font-semibold' : ''}>
                      {formatDate(v.nextServiceDue)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-foreground">{v.fuelType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VehiclesPage;
