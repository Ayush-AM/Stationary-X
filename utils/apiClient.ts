import { getToken, saveToken, deleteToken } from './tokenStorage';

const BASE_URL = 'https://stationaryx-bd.onrender.com/api/v1';

export const apiRequest = async (endpoint: string, options: RequestInit = {}): Promise<Response> => {
  const token = await getToken();
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });
};

export const refreshToken = async (): Promise<boolean> => {
  try {
    const response = await apiRequest('/refresh_token', { method: 'POST' });
    if (response.ok) {
      const data = await response.json();
      await saveToken(data.token);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Token refresh failed:', error);
    await deleteToken();
    return false;
  }
};