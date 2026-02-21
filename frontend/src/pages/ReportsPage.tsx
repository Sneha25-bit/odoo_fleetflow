import React from 'react';
import { FileText, Download, Filter, Calendar, BarChart3, TrendingUp, TrendingDown } from 'lucide-react';
import { toast } from 'sonner';
import { useFleet } from '@/context/FleetContext';

const ReportsPage: React.FC = () => {
    const { vehicles, trips, fuel } = useFleet();

    const handleAction = (action: string) => {
        toast.info(`${action} requested`, {
            description: 'The report engine is processing your request.',
        });
    };

    // Calculate live metrics
    const totalTrips = trips.length;
    const completedTrips = trips.filter(t => t.status === 'COMPLETED').length;
    const activeVehicles = vehicles.filter(v => v.status === 'ON_TRIP').length;
    const utilizationRate = vehicles.length > 0
        ? ((activeVehicles / vehicles.length) * 100).toFixed(1)
        : "0";

    const totalFuelLiters = fuel.reduce((acc, f) => acc + (f.liters || 0), 0);

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Operational Reports</h1>
                    <p className="text-muted-foreground mt-2">Historical data summaries and exportable analytics.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => handleAction('Report Filtering')}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors"
                    >
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                    <button
                        onClick={() => handleAction('Monthly Export')}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-premium text-primary-foreground text-sm font-medium hover:opacity-90 transition-all shadow-lg shadow-primary/20"
                    >
                        <Download className="w-4 h-4" />
                        Export Monthly
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-card p-6 rounded-2xl border border-border">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                            <BarChart3 className="w-5 h-5 text-primary" />
                        </div>
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <p className="text-sm text-muted-foreground">Fleet Utilization</p>
                    <h3 className="text-2xl font-bold mt-1">{utilizationRate}%</h3>
                    <p className="text-xs text-emerald-500 mt-2 font-medium">Real-time status</p>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 rounded-lg bg-accent/10">
                            <FileText className="w-5 h-5 text-accent" />
                        </div>
                        <TrendingDown className="w-4 h-4 text-emerald-500" />
                    </div>
                    <p className="text-sm text-muted-foreground">Total Fuel (Liters)</p>
                    <h3 className="text-2xl font-bold mt-1">{totalFuelLiters.toLocaleString()} L</h3>
                    <p className="text-xs text-emerald-500 mt-2 font-medium">Aggregate consumption</p>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 rounded-lg bg-emerald-500/10">
                            <Calendar className="w-5 h-5 text-emerald-500" />
                        </div>
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <p className="text-sm text-muted-foreground">Completed Trips</p>
                    <h3 className="text-2xl font-bold mt-1">{completedTrips}</h3>
                    <p className="text-xs text-emerald-500 mt-2 font-medium">Total Volume</p>
                </div>
            </div>

            <div className="bg-card rounded-2xl border border-border overflow-hidden">
                <div className="px-6 py-4 border-b border-border bg-muted/30 flex items-center justify-between">
                    <h3 className="font-semibold">Recent Generated Reports</h3>
                    <button className="text-xs font-semibold text-primary hover:underline">View All</button>
                </div>
                <div className="divide-y divide-border">
                    {[
                        { name: 'Monthly Performance Summary - Jan 2026', size: '2.4 MB', date: 'Feb 1, 2026' },
                        { name: 'Fuel Consumption Audit - Q4 2025', size: '5.1 MB', date: 'Jan 15, 2026' },
                        { name: 'Driver Safety & Compliance Record', size: '1.2 MB', date: 'Jan 10, 2026' },
                        { name: 'Vehicle Maintenance Forecast - 2026', size: '3.8 MB', date: 'Jan 5, 2026' },
                    ].map((report, i) => (
                        <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors cursor-pointer group">
                            <div className="flex items-center gap-4">
                                <div className="p-2 rounded bg-muted text-muted-foreground group-hover:text-primary transition-colors">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">{report.name}</p>
                                    <p className="text-xs text-muted-foreground">{report.date} • {report.size}</p>
                                </div>
                            </div>
                            <Download className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReportsPage;
