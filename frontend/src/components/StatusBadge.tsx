import React from 'react';
import { VehicleStatus, DriverStatus, TripStatus } from '@/types';
import { vehicleStatusConfig, driverStatusConfig, tripStatusConfig } from '@/utils/helpers';

type StatusType = VehicleStatus | DriverStatus | TripStatus;

interface StatusBadgeProps {
  status: StatusType;
  type: 'vehicle' | 'driver' | 'trip';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, type }) => {
  const config = type === 'vehicle'
    ? vehicleStatusConfig[status as VehicleStatus]
    : type === 'driver'
      ? driverStatusConfig[status as DriverStatus]
      : tripStatusConfig[status as TripStatus];

  return (
    <span className={`status-badge ${config.className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  );
};

export default StatusBadge;
