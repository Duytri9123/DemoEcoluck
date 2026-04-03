import React from 'react';
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { BottomNavBar } from './components/layout/BottomNavBar';
import { TopAppBar } from './components/layout/TopAppBar';
import { NotificationIcon } from './components/icons';
import { IconButton } from './components/buttons/IconButton';
import { useCartContext } from './contexts/CartContext';
import type { DrawRoom, Order } from './types';
import { HomePage } from './pages/home/HomePage';
import { SpinPage } from './pages/spin/SpinPage';
import { WheelPage } from './pages/wheel/WheelPage';
import { ProfilePage } from './pages/profile/ProfilePage';
import { ResultsPage } from './pages/results/ResultsPage';
import { DrawRoomPage } from './pages/draw-room/DrawRoomPage';
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { HistoryPage } from './pages/history/HistoryPage';
import { MyRoomsPage } from './pages/my-rooms/MyRoomsPage';
import { JoinRoomPage } from './pages/join-room/JoinRoomPage';
import { CreateRoomPage } from './pages/create-room/CreateRoomPage';
import { TicketDetailPage } from './pages/ticket-detail/TicketDetailPage';
import { RulesPage } from './pages/rules/RulesPage';
import CartPage from './pages/cart/CartPage';
import OrderSuccessPage from './pages/order-success/OrderSuccessPage';
import { JoinRoomConfirmPage } from './pages/join-room-confirm/JoinRoomConfirmPage';
import { drawRoomService } from './services/drawRoomService';

// ─── Helpers ──────────────────────────────────────────────────────────────────
type TabId = 'home' | 'chat' | 'news' | 'spin' | 'profile';

function getActiveTab(pathname: string): TabId {
  if (pathname.startsWith('/spin')) return 'spin';
  if (pathname.startsWith('/news')) return 'news';
  if (pathname.startsWith('/chat')) return 'chat';
  if (pathname.startsWith('/profile')) return 'profile';
  return 'home';
}

// ─── Shell ────────────────────────────────────────────────────────────────────
function Shell({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const activeTab = getActiveTab(location.pathname);

  return (
    <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
      <TopAppBar
        showLogo
        actions={
          <IconButton
            icon={<NotificationIcon size={22} />}
            badge={3}
            label="Thông báo"
            onClick={() => navigate('/notifications')}
          />
        }
      />
      <main className="pt-16 pb-32 px-4">{children}</main>
      <BottomNavBar
        activeTab={activeTab}
        onTabChange={(tab) => navigate(`/${tab}`)}
        notificationCount={3}
      />
    </div>
  );
}

// ─── Route components ─────────────────────────────────────────────────────────
function HomeRoute() {
  const navigate = useNavigate();
  const cart = useCartContext();
  return (
    <Shell>
      <HomePage
        cartItems={cart.items}
        onAddToCart={cart.addItem}
        onRemoveFromCart={cart.removeItem}
        totalCount={cart.totalCount}
        totalAmount={cart.totalAmount}
        onOpenCart={() => navigate('/cart')}
        onViewDrawRoom={() => navigate('/draw-room')}
      />
    </Shell>
  );
}

function CartRoute() {
  const navigate = useNavigate();
  const cart = useCartContext();
  return (
    <CartPage
      items={cart.items}
      onAdd={cart.addItem}
      onRemove={cart.removeItem}
      onBack={() => navigate(-1)}
      onOrderPlaced={(order) => {
        cart.clearCart();
        if (order) sessionStorage.setItem('lastOrder', JSON.stringify(order));
        navigate('/order-success');
      }}
    />
  );
}

function OrderSuccessRoute() {
  const navigate = useNavigate();
  const raw = sessionStorage.getItem('lastOrder');
  if (!raw) { navigate('/home'); return null; }
  const order: Order = JSON.parse(raw, (k, v) =>
    ['createdAt', 'updatedAt', 'issuedAt', 'expiresAt'].includes(k) ? new Date(v) : v
  );
  return (
    <OrderSuccessPage
      order={order}
      onGoHome={() => navigate('/home')}
      onChooseRoom={() => navigate('/draw-room')}
    />
  );
}

function DrawRoomRoute() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
      <TopAppBar showBack onBack={() => navigate(-1)} title="Phòng quay" />
      <main className="pt-16 pb-8 px-4">
        <DrawRoomPage
          onJoinRoom={(roomId, ticketCount) =>
            navigate(`/join-room-confirm?roomId=${roomId}&ticketCount=${ticketCount}`)
          }
          onGoToJoinRoom={() => navigate('/join-room')}
        />
      </main>
    </div>
  );
}

function TicketDetailRoute() {
  const navigate = useNavigate();
  const { ticketId } = useParams<{ ticketId: string }>();
  return <TicketDetailPage ticketId={ticketId ?? 'ticket-001'} onBack={() => navigate(-1)} />;
}

function ProfileRoute() {
  const navigate = useNavigate();
  return (
    <Shell>
      <ProfilePage
        onNavigateHistory={() => navigate('/history')}
        onNavigateMyRooms={() => navigate('/my-rooms')}
        onNavigateRules={() => navigate('/rules')}
        onNavigateOrders={() => navigate('/history')}
      />
    </Shell>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <Routes>
      {/* Tab pages */}
      <Route path="/" element={<HomeRoute />} />
      <Route path="/home" element={<HomeRoute />} />
      <Route path="/chat" element={<Shell><WheelPage /></Shell>} />
      <Route path="/news" element={<Shell><NewsRoute /></Shell>} />
      <Route path="/spin" element={<Shell><SpinRoute /></Shell>} />
      <Route path="/profile" element={<ProfileRoute />} />

      {/* Full-screen pages */}
      <Route path="/cart" element={<CartRoute />} />
      <Route path="/order-success" element={<OrderSuccessRoute />} />
      <Route path="/draw-room" element={<DrawRoomRoute />} />
      <Route path="/notifications" element={<NotificationsWrapper />} />
      <Route path="/history" element={<HistoryWrapper />} />
      <Route path="/my-rooms" element={<MyRoomsWrapper />} />
      <Route path="/join-room" element={<JoinRoomWrapper />} />
      <Route path="/create-room" element={<CreateRoomWrapper />} />
      <Route path="/join-room-confirm" element={<JoinRoomConfirmWrapper />} />
      <Route path="/rules" element={<RulesWrapper />} />

      {/* Param routes */}
      <Route path="/ticket/:ticketId" element={<TicketDetailRoute />} />

      {/* Fallback */}
      <Route path="*" element={<HomeRoute />} />
    </Routes>
  );
}

function NewsRoute() {
  const navigate = useNavigate();
  return <ResultsPage onViewHistory={() => navigate('/history')} />;
}

function SpinRoute() {
  const navigate = useNavigate();
  return (
    <SpinPage
      onGoToDrawRoom={() => navigate('/draw-room')}
      onGoToHome={() => navigate('/home')}
      onViewTicket={(id) => navigate(`/ticket/${id}`)}
    />
  );
}


function NotificationsWrapper() {
  const navigate = useNavigate();

  const handleNotifNavigate = (actionUrl: string) => {
    // Map actionUrl patterns to actual app routes
    if (actionUrl.startsWith('/rooms/')) {
      const roomId = actionUrl.replace('/rooms/', '');
      navigate(`/join-room-confirm?roomId=${roomId}&ticketCount=1`);
    } else if (actionUrl.startsWith('/draw-result/')) {
      navigate('/history');
    } else if (actionUrl.startsWith('/orders/')) {
      navigate('/history');
    } else if (actionUrl === '/tickets') {
      navigate('/spin');
    } else {
      navigate(actionUrl);
    }
  };

  return <NotificationsPage onBack={() => navigate(-1)} onNavigate={handleNotifNavigate} />;
}
function HistoryWrapper() {
  const navigate = useNavigate();
  return (
    <HistoryPage
      onBack={() => navigate(-1)}
      onViewTicket={(ticketId) => navigate(`/ticket/${ticketId}`)}
    />
  );
}
function MyRoomsWrapper() {
  const navigate = useNavigate();
  return (
    <MyRoomsPage
      onBack={() => navigate(-1)}
      onEarnTickets={() => navigate('/home')}
      onViewRoom={(roomId) => navigate(`/join-room-confirm?roomId=${roomId}&ticketCount=1`)}
    />
  );
}
function JoinRoomWrapper() {
  const navigate = useNavigate();
  return (
    <JoinRoomPage
      onBack={() => navigate(-1)}
      onCreateRoom={() => navigate('/create-room')}
      onJoinSuccess={(roomId) => navigate(`/join-room-confirm?roomId=${roomId}&ticketCount=1`)}
    />
  );
}
function CreateRoomWrapper() {
  const navigate = useNavigate();
  return (
    <CreateRoomPage
      onBack={() => navigate(-1)}
      onRoomCreated={(code) => navigate(`/join-room-confirm?roomId=${code}&ticketCount=1`)}
    />
  );
}
function JoinRoomConfirmWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const roomId = params.get('roomId') ?? '';
  const ticketCount = parseInt(params.get('ticketCount') ?? '1', 10);

  const [room, setRoom] = React.useState<DrawRoom | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!roomId) { navigate('/draw-room'); return; }
    drawRoomService.getRoomById(roomId).then((r) => {
      if (!r) navigate('/draw-room');
      else setRoom(r);
      setLoading(false);
    });
  }, [roomId, navigate]);

  if (loading) {
    return (
      <div className="fixed-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="w-12 h-12 rounded-full border-4 border-white border-t-transparent animate-spin" />
      </div>
    );
  }
  if (!room) return null;

  return (
    <JoinRoomConfirmPage
      room={room}
      ticketCount={ticketCount}
      onConfirm={() => navigate('/draw-room')}
      onCancel={() => navigate(-1)}
    />
  );
}
function RulesWrapper() {
  const navigate = useNavigate();
  return <RulesPage onBack={() => navigate(-1)} onStartPlaying={() => navigate('/home')} />;
}
