import { createAuthClient } from '@/lib/api';
import type { User } from '@/types';

export async function getNotificationRequests(token: string): Promise<User[]> {
  const client = createAuthClient(token);
  const res = await client.get<User[]>('/notifications/requests');
  return res.data;
}

export async function getUnreadCount(token: string): Promise<{ count: number }> {
  const client = createAuthClient(token);
  const res = await client.get<{ count: number }>('/notifications/unread-count');
  return res.data;
}
