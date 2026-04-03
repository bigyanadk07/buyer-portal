import axiosInstance from './axios';
import { AuthResponse, User } from '../types';

export const loginApi = async (email: string, password: string): Promise<AuthResponse> => {
  const res = await axiosInstance.post<AuthResponse>('/auth/login', { email, password });
  return res.data;
};

export const registerApi = async (
  name: string,
  email: string,
  password: string
): Promise<AuthResponse> => {
  const res = await axiosInstance.post<AuthResponse>('/auth/register', { name, email, password });
  return res.data;
};

export const fetchMeApi = async (): Promise<User> => {
  const res = await axiosInstance.get<{ user: User }>('/user/me');
  return res.data.user;
};