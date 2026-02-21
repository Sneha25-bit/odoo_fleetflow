import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  onClick?: () => void;
  iconClassName?: string;
  className?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, trendUp, onClick, iconClassName = 'text-primary', className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col gap-3 rounded-xl border border-border bg-card p-5 text-left transition-all hover:shadow-md hover:border-primary/30 w-full ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <div className={`rounded-lg p-2 bg-primary/10 ${iconClassName}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-2xl font-bold text-foreground">{value}</span>
        {trend && (
          <span className={`text-xs font-medium ${trendUp ? 'text-[hsl(var(--status-available))]' : 'text-destructive'}`}>
            {trend}
          </span>
        )}
      </div>
    </button>
  );
};

export default StatCard;
