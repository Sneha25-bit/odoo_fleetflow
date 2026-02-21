import React, { useState } from 'react';
import { useFleet } from '@/context/FleetContext';
import StatusBadge from '@/components/StatusBadge';
import { Search, Star, AlertTriangle } from 'lucide-react';
import { DriverStatus } from '@/types';
import { formatDate } from '@/utils/helpers';

const DriversPage: React.FC = () => {
  const { drivers, isDriverLicenseExpired } = useFleet();
  const [filter, setFilter] = useState<DriverStatus | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  const filtered = drivers
    .filter(d => filter === 'ALL' || d.status === filter)
    .filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Driver Management</h1>
        <p className="text-sm text-muted-foreground mt-1">Track driver compliance, licensing, and operational status</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input type="text" placeholder="Search drivers..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        {(['ALL', 'ON_DUTY', 'ON_TRIP', 'SUSPENDED'] as const).map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}>
            {s === 'ALL' ? 'All' : s.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(d => {
          const expired = isDriverLicenseExpired(d);
          return (
            <div key={d.id} className={`bg-card rounded-xl border p-5 space-y-3 ${expired ? 'border-destructive/50' : 'border-border'}`}>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">{d.name}</h3>
                  <p className="text-xs text-muted-foreground">{d.phone}</p>
                </div>
                <StatusBadge status={d.status} type="driver" />
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">License</span>
                  <span className="font-mono text-foreground">{d.licenseNumber}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Expiry</span>
                  <span className={`flex items-center gap-1 ${expired ? 'text-destructive font-semibold' : 'text-foreground'}`}>
                    {expired && <AlertTriangle className="w-3 h-3" />}
                    {formatDate(d.licenseExpiry)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Trips</span>
                  <span className="text-foreground">{d.totalTrips}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Rating</span>
                  <span className="flex items-center gap-1 text-foreground">
                    <Star className="w-3 h-3 fill-accent text-accent" />
                    {d.rating.toFixed(1)}
                  </span>
                </div>
              </div>
              {expired && (
                <div className="flex items-center gap-1.5 p-2 rounded-lg bg-destructive/10 text-xs text-destructive font-medium">
                  <AlertTriangle className="w-3 h-3" />
                  License expired — cannot be assigned to trips
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DriversPage;
