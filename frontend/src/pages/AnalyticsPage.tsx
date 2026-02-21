import React from 'react';
import { useFleet } from '@/context/FleetContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, TrendingUp, Truck, Fuel } from 'lucide-react';
import StatCard from '@/components/StatCard';

const COLORS = ['hsl(221, 83%, 53%)', 'hsl(142, 71%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 0%, 45%)'];

const AnalyticsPage: React.FC = () => {
  const { vehicles, trips, fuel, maintenance } = useFleet();

  const totalFuelCost = fuel.reduce((s, f) => s + f.totalCost, 0);
  const totalMaintenanceCost = maintenance.reduce((s, m) => s + m.cost, 0);
  const completedTrips = trips.filter(t => t.status === 'COMPLETED').length;
  const activeFilter = vehicles.filter(v => v.status !== 'RETIRED');
  const utilizationRate = activeFilter.length > 0
    ? Math.round((vehicles.filter(v => v.status === 'ON_TRIP').length / activeFilter.length) * 100)
    : 0;

  const vehicleStatusData = [
    { name: 'Available', value: vehicles.filter(v => v.status === 'AVAILABLE').length },
    { name: 'On Trip', value: vehicles.filter(v => v.status === 'ON_TRIP').length },
    { name: 'In Shop', value: vehicles.filter(v => v.status === 'IN_SHOP').length },
    { name: 'Retired', value: vehicles.filter(v => v.status === 'RETIRED').length },
  ];

  const tripStatusData = [
    { name: 'Draft', count: trips.filter(t => t.status === 'DRAFT').length },
    { name: 'Dispatched', count: trips.filter(t => t.status === 'DISPATCHED').length },
    { name: 'Completed', count: trips.filter(t => t.status === 'COMPLETED').length },
    { name: 'Cancelled', count: trips.filter(t => t.status === 'CANCELLED').length },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Key performance indicators and fleet utilization</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Fuel Cost" value={`$${totalFuelCost.toLocaleString()}`} icon={Fuel} />
        <StatCard title="Maintenance Cost" value={`$${totalMaintenanceCost.toLocaleString()}`} icon={DollarSign} />
        <StatCard title="Completed Trips" value={completedTrips} icon={TrendingUp} iconClassName="text-[hsl(var(--status-available))]" />
        <StatCard title="Utilization Rate" value={`${utilizationRate}%`} icon={Truck} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trip Status Bar Chart */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Trip Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={tripStatusData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
              <XAxis dataKey="name" tick={{ fill: 'hsl(220, 9%, 46%)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'hsl(220, 9%, 46%)', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: 'hsl(0, 0%, 100%)', border: '1px solid hsl(220, 13%, 91%)', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="count" fill="hsl(221, 83%, 53%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Vehicle Status Pie Chart */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Fleet Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={vehicleStatusData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {vehicleStatusData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: 'hsl(0, 0%, 100%)', border: '1px solid hsl(220, 13%, 91%)', borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
