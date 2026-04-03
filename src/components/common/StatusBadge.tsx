import React from 'react';
import type { TicketStatus, OrderStatus, RoomStatus } from '../../types';
import { getTicketStatusLabel, getOrderStatusLabel, getRoomStatusLabel } from '../../utils/helpers';

type AnyStatus = TicketStatus | OrderStatus | RoomStatus;

interface StatusBadgeProps {
  status: AnyStatus;
  type: 'ticket' | 'order' | 'room';
  size?: 'sm' | 'md';
}

const COLOR_MAP: Record<string, string> = {
  // green
  available: 'bg-green-100 text-green-700',
  confirmed: 'bg-green-100 text-green-700',
  filling: 'bg-green-100 text-green-700',
  // yellow
  locked: 'bg-yellow-100 text-yellow-700',
  pending: 'bg-yellow-100 text-yellow-700',
  waiting: 'bg-yellow-100 text-yellow-700',
  // blue
  used: 'bg-blue-100 text-blue-700',
  delivered: 'bg-blue-100 text-blue-700',
  completed: 'bg-blue-100 text-blue-700',
  ready: 'bg-blue-100 text-blue-700',
  // gray
  expired: 'bg-zinc-100 text-zinc-500',
  cancelled: 'bg-zinc-100 text-zinc-500',
  // gold
  won: 'bg-yellow-400 text-yellow-900',
  full: 'bg-amber-100 text-amber-700',
  // red
  lost: 'bg-red-100 text-red-700',
  drawing: 'bg-red-100 text-red-700',
  preparing: 'bg-orange-100 text-orange-700',
};

function getLabel(status: AnyStatus, type: 'ticket' | 'order' | 'room'): string {
  if (type === 'ticket') return getTicketStatusLabel(status as TicketStatus);
  if (type === 'order') return getOrderStatusLabel(status as OrderStatus);
  return getRoomStatusLabel(status as RoomStatus);
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, type, size = 'sm' }) => {
  const colorClass = COLOR_MAP[status] ?? 'bg-zinc-100 text-zinc-500';
  const sizeClass = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-3 py-1';

  return (
    <span className={`inline-flex items-center font-bold rounded-full uppercase tracking-wide ${colorClass} ${sizeClass}`}>
      {getLabel(status, type)}
    </span>
  );
};

export default StatusBadge;
