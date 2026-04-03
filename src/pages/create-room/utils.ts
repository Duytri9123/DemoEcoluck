import { delay } from '../../utils/helpers';

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export async function createRoom(name: string, maxTickets: number): Promise<{ code: string; name: string; maxTickets: number }> {
  await delay();
  const code = generateRoomCode();
  return { code, name, maxTickets };
}
