import { API_ENDPOINTS } from '../constants/api-endpoints';
import { logger } from '../../../utils/logger';
import type { User } from '../types/user';
import { API } from '../../../lib/axios-client';
export async function signOut() {
  try {
    await API.post(API_ENDPOINTS.AUTH.LOGOUT);
  } catch (error) {
    logger.error('Logout error:', error);
  }
}

export async function refreshAccessToken(): Promise<User | null> {
  try {
    const { data } = await API.post(API_ENDPOINTS.AUTH.REFRESH);
    return data.user || null;
  } catch (error: any) {
    if (error.response?.status === 401) {
      logger.warn('Refresh token expired or invalid');
      try {
        await signOut();
      } catch (e) {
        logger.error('Failed to clear cookies on refresh failure:', e);
      }
    }
    return null;
  }
}

export async function verifyAuth(): Promise<User | null> {
  try {
    const { data } = await API.get(`${API_ENDPOINTS.USERS}/me`, {
      skipAuthRedirect: true,
    });
    return data;
  } catch (error: any) {
    return null;
  }
}

export async function getUser(userId: string): Promise<User> {
  const { data } = await API.get(`${API_ENDPOINTS.USERS}/${userId}`);
  return data;
}
