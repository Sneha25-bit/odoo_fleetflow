import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFleet } from '@/context/FleetContext';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import { Truck, Users, Route, Wrench, AlertTriangle, CheckCircle } from 'lucide-react';
import { formatDate } from '@/utils/helpers';

const DashboardPage: React.FC = () => {
  const { vehicles, drivers, trips, maintenance } = useFleet();
  const navigate = useNavigate();

  const availableCount = vehicles.filter(v => v.status === 'AVAILABLE').length;
  const onTripCount = vehicles.filter(v => v.status === 'ON_TRIP').length;
  const inShopCount = vehicles.filter(v => v.status === 'IN_SHOP').length;
  const activeDrivers = drivers.filter(d => d.status === 'ON_DUTY' || d.status === 'ON_TRIP').length;
  const activeTrips = trips.filter(t => t.status === 'DISPATCHED').length;

  // Alerts: expired licenses, overdue service
  const expiredLicenses = drivers.filter(d => new Date(d.licenseExpiry) < new Date());
  const overdueService = vehicles.filter(v => new Date(v.nextServiceDue) < new Date());
  const alerts = [
    ...expiredLicenses.map(d => ({ type: 'warning' as const, message: `${d.name} - License expired ${formatDate(d.licenseExpiry)}` })),
    ...overdueService.map(v => ({ type: 'warning' as const, message: `${v.plateNumber} - Service overdue since ${formatDate(v.nextServiceDue)}` })),
  ];

  const recentTrips = [...trips].sort((a, b) => new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Command Center</h1>
        <p className="text-sm text-muted-foreground mt-1">Real-time fleet overview and operational status</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard title="Available Vehicles" value={availableCount} icon={Truck} onClick={() => navigate('/vehicles')} className="hover:bg-gradient-premium hover:text-white group" iconClassName="group-hover:bg-white/20 group-hover:text-white" />
        <StatCard title="On Trip" value={onTripCount} icon={Route} onClick={() => navigate('/trips')} className="hover:bg-gradient-premium hover:text-white group" iconClassName="group-hover:bg-white/20 group-hover:text-white" />
        <StatCard title="In Maintenance" value={inShopCount} icon={Wrench} onClick={() => navigate('/maintenance')} className="hover:bg-gradient-premium hover:text-white group" iconClassName="group-hover:bg-white/20 group-hover:text-white" />
        <StatCard title="Active Drivers" value={activeDrivers} icon={Users} onClick={() => navigate('/drivers')} className="hover:bg-gradient-premium hover:text-white group" iconClassName="group-hover:bg-white/20 group-hover:text-white" />
        <StatCard title="Active Trips" value={activeTrips} icon={CheckCircle} onClick={() => navigate('/trips')} className="hover:bg-gradient-premium hover:text-white group" iconClassName="group-hover:bg-white/20 group-hover:text-white" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Trips */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Recent Trips</h3>
          <div className="space-y-3">
            {recentTrips.map(trip => (
              <button
                key={trip.id}
                onClick={() => navigate('/trips')}
                className="w-full flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors text-left"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{trip.origin} → {trip.destination}</p>
                  <p className="text-xs text-muted-foreground">{trip.cargoDescription} • {formatDate(trip.scheduledDate)}</p>
                </div>
                <StatusBadge status={trip.status} type="trip" />
              </button>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-accent" />
            Alerts ({alerts.length})
          </h3>
          {alerts.length === 0 ? (
            <p className="text-sm text-muted-foreground">No active alerts</p>
          ) : (
            <div className="space-y-2">
              {alerts.map((alert, i) => (
                <button
                  key={i}
                  onClick={() => navigate(alert.message.includes('License') ? '/drivers' : '/maintenance')}
                  className="w-full flex items-start gap-2 p-3 rounded-lg bg-accent/10 text-sm hover:bg-accent/20 transition-colors text-left"
                >
                  <AlertTriangle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{alert.message}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
