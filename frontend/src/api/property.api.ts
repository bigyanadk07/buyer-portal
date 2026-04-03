import axiosInstance from './axios';
import { Property } from '../types';

export const fetchPropertiesApi = async (): Promise<Property[]> => {
  const res = await axiosInstance.get<{ properties: Property[] }>('/properties');
  return res.data.properties;
};