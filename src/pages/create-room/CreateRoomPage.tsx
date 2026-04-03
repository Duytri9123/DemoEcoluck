import React, { useState } from 'react';
import { createRoom } from './utils';
import { TopAppBar } from '../../components/layout/TopAppBar';
import { RoomCodeDisplay } from '../../components/common/RoomCodeDisplay';

interface CreateRoomPageProps {
  onBack: () => void;
  onRoomCreated?: (roomCode: string) => void;
}

// ─── Hero Banner ──────────────────────────────────────────────────────────────
const CreateRoomHero: React.FC = () => (
  <div
    className="rounded-2xl overflow-hidden relative"
    style={{ background: 'linear-gradient(135deg, #ba0014 0%, #7a000d 100%)' }}
  >
    <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16" />
    <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#ffd709]/10 rounded-full -ml-8 -mb-8" />
    <div className="relative p-6">
      <p className="text-[#ffd709] text-[10px] font-black uppercase tracking-widest mb-1">EcoLuck</p>
      <h1 className="font-['Plus_Jakarta_Sans'] text-3xl font-black text-white italic leading-tight">
        PHÒNG<br />RIÊNG
      </h1>
      <p className="text-white/70 text-xs mt-2">Tạo phòng quay số riêng cho nhóm bạn bè</p>
    </div>
  </div>
);

// ─── Create Form ──────────────────────────────────────────────────────────────
interface CreateFormProps {
  name: string;
  maxTickets: number;
  loading: boolean;
  onNameChange: (v: string) => void;
  onMaxTicketsChange: (v: number) => void;
  onSubmit: () => void;
}

const CreateRoomForm: React.FC<CreateFormProps> = ({
  name, maxTickets, loading, onNameChange, onMaxTicketsChange, onSubmit,
}) => (
  <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
    <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128] text-base">Thông tin phòng</h2>

    <div className="space-y-1.5">
      <label className="text-xs font-bold text-[#824c54] uppercase tracking-wider">Tên phòng</label>
      <input
        type="text"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        placeholder="VD: Phòng bạn bè tháng 6"
        className="w-full bg-[#fff4f4] border border-[#ffd2d6] rounded-xl px-4 py-3 text-sm text-[#4d2128] placeholder-[#c9a0a7] focus:outline-none focus:ring-2 focus:ring-[#ba0014]/30"
      />
    </div>

    <div className="space-y-1.5">
      <label className="text-xs font-bold text-[#824c54] uppercase tracking-wider">Số vé tối đa</label>
      <input
        type="number"
        value={maxTickets}
        onChange={(e) => onMaxTicketsChange(Math.max(1, parseInt(e.target.value) || 1000))}
        min={1}
        className="w-full bg-[#fff4f4] border border-[#ffd2d6] rounded-xl px-4 py-3 text-sm text-[#4d2128] focus:outline-none focus:ring-2 focus:ring-[#ba0014]/30"
      />
    </div>

    <button
      onClick={onSubmit}
      disabled={loading || !name.trim()}
      className="w-full py-4 rounded-2xl bg-[#ba0014] text-white font-['Plus_Jakarta_Sans'] font-black text-base active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
    >
      {loading ? (
        <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
          <path d="M12 2a10 10 0 0 1 10 10" />
        </svg>
      ) : 'Tạo phòng'}
    </button>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
export const CreateRoomPage: React.FC<CreateRoomPageProps> = ({ onBack, onRoomCreated }) => {
  const [name, setName] = useState('');
  const [maxTickets, setMaxTickets] = useState(1000);
  const [loading, setLoading] = useState(false);
  const [roomCode, setRoomCode] = useState<string | null>(null);

  const handleCreate = async () => {
    if (!name.trim()) return;
    setLoading(true);
    try {
      const result = await createRoom(name.trim(), maxTickets);
      setRoomCode(result.code);
      onRoomCreated?.(result.code);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
      <TopAppBar showBack onBack={onBack} title="Tạo phòng riêng" />

      <main className="pt-16 pb-10 px-4 space-y-5">
        <CreateRoomHero />

        {!roomCode ? (
          <CreateRoomForm
            name={name}
            maxTickets={maxTickets}
            loading={loading}
            onNameChange={setName}
            onMaxTicketsChange={setMaxTickets}
            onSubmit={handleCreate}
          />
        ) : (
          <RoomCodeDisplay code={roomCode} />
        )}
      </main>
    </div>
  );
};
