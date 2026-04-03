import React from 'react';
import type { Ticket } from '../../types';
import { formatDate } from '../../utils/helpers';
import StatusBadge from './StatusBadge';
import { QRCodeIcon, CasinoIcon } from '../icons';

interface TicketCardProps {
  ticket: Ticket;
  showActions?: boolean;
  onLock?: (ticketId: string) => void;
  compact?: boolean;
}

export const TicketCard: React.FC<TicketCardProps> = ({
  ticket,
  showActions = true,
  onLock,
  compact = false,
}) => {
  const isAvailable = ticket.status === 'available';

  return (
    <div
      className={`bg-white rounded-xl overflow-hidden shadow-sm border-2 ${
        isAvailable ? 'border-[#ba0014]' : 'border-zinc-200'
      } relative`}
      style={{
        maskImage:
          'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
        WebkitMaskImage:
          'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
      }}
    >
      {isAvailable && (
        <div className="absolute top-0 right-0 bg-[#ba0014] text-white text-[9px] font-black px-2 py-0.5 rounded-bl-lg uppercase tracking-widest">
          Mới
        </div>
      )}
      <div className={`p-${compact ? '3' : '5'}`}>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] font-bold text-[#ba0014] uppercase tracking-widest mb-1">
              Mã số may mắn
            </p>
            <h3 className="font-['Plus_Jakarta_Sans'] font-black text-2xl tracking-widest text-zinc-800">
              {ticket.code}
            </h3>
            {!compact && (
              <div className="flex gap-4 mt-2">
                <div>
                  <p className="text-[9px] text-zinc-400 font-bold uppercase">Ngày mua</p>
                  <p className="text-xs font-semibold">{formatDate(ticket.issuedAt)}</p>
                </div>
                <div>
                  <p className="text-[9px] text-zinc-400 font-bold uppercase">Hết hạn</p>
                  <p className="text-xs font-semibold">{formatDate(ticket.expiresAt)}</p>
                </div>
              </div>
            )}
          </div>
          <div className="flex flex-col items-center gap-1">
            <QRCodeIcon size={36} color={isAvailable ? '#ba0014' : '#9ca3af'} />
            <StatusBadge status={ticket.status} type="ticket" />
          </div>
        </div>

        {showActions && isAvailable && (
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => onLock?.(ticket.id)}
              className="flex-1 bg-[#ba0014] text-white text-xs font-bold py-2.5 rounded-lg active:scale-95 transition-transform flex items-center justify-center gap-1"
            >
              <CasinoIcon size={14} color="white" />
              Chọn phòng quay
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketCard;
