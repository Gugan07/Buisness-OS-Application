import Cookies from 'js-cookie';
import api from './api';
import type { AuthResponse, User } from '@/types/auth';

export async function register(name: string, email: string, password: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/register', { name, email, password });
  saveTokens(data.accessToken, data.refreshToken);
  return data;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/login', { email, password });
  saveTokens(data.accessToken, data.refreshToken);
  return data;
}

export async function logout(): Promise<void> {
  try {
    await api.post('/auth/logout');
  } finally {
    Cookies.remove('accessToken');
    Cookies.remove('refreshToken');
  }
}

export async function getProfile(): Promise<User> {
  const { data } = await api.get<User>('/auth/profile');
  return data;
}

function saveTokens(accessToken: string, refreshToken: string) {
  Cookies.set('accessToken', accessToken, { expires: 1 / 96, sameSite: 'strict' }); // 15 min
  Cookies.set('refreshToken', refreshToken, { expires: 7, sameSite: 'strict' });    // 7 days
}
