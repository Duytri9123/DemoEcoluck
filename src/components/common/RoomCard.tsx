import React from 'react';
import type { DrawRoom } from '../../types';
import { formatCurrency } from '../../utils/helpers';
import ProgressBar from './ProgressBar';
import StatusBadge from './StatusBadge';

interface RoomCardProps {
  room: DrawRoom;
  onJoin?: (roomId: string) => void;
  showParticipants?: boolean;
}

export const RoomCard: React.FC<RoomCardProps> = ({
  room,
  onJoin,
  showParticipants = true,
}) => {
  const canJoin = room.status === 'waiting' || room.status === 'filling';

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-zinc-100">
      <div className="bg-zinc-50 px-4 py-3 flex justify-between items-center border-b border-zinc-100">
        <span className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-zinc-700 truncate">
          {room.name}
        </span>
        <StatusBadge status={room.status} type="room" />
      </div>

      <div className="p-4 space-y-3">
        <div className="flex justify-between items-center">
          <p className="text-xs text-zinc-500">{room.prizeDescription}</p>
          <span className="font-['Plus_Jakarta_Sans'] font-black text-[#ba0014] text-sm">
            {formatCurrency(room.prizeValue)}
          </span>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-zinc-500">Tiến độ vé</span>
            <span className="text-xs font-bold text-zinc-600">
              {room.currentTickets}/{room.maxTickets}
            </span>
          </div>
          <ProgressBar
            value={room.currentTickets}
            max={room.maxTickets}
            color="secondary"
            size="md"
            animated={room.status === 'drawing'}
          />
        </div>

        {showParticipants && room.participants.length > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {room.participants.slice(0, 4).map((p) => (
                <img
                  key={p.userId}
                  src={p.avatarUrl}
                  alt={p.displayName}
                  className="w-7 h-7 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <span className="text-xs text-zinc-500">
              {room.participants.length} người tham gia
            </span>
          </div>
        )}

        {canJoin && onJoin && (
          <button
            onClick={() => onJoin(room.id)}
            className="w-full bg-[#ba0014] text-white font-bold text-sm py-2.5 rounded-lg active:scale-95 transition-transform"
          >
            Tham gia
          </button>
        )}
      </div>
    </div>
  );
};

export default RoomCard;
