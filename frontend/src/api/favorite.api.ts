import axiosInstance from './axios';
import { Favourite } from '../types';

export const fetchFavouritesApi = async (): Promise<Favourite[]> => {
  const res = await axiosInstance.get<{ favourites: Favourite[] }>('/favourites');
  return res.data.favourites;
};

export const addFavouriteApi = async (propertyId: string): Promise<Favourite> => {
  const res = await axiosInstance.post<{ favourite: Favourite }>(`/favourites/${propertyId}`);
  return res.data.favourite;
};

export const removeFavouriteApi = async (propertyId: string): Promise<void> => {
  await axiosInstance.delete(`/favourites/${propertyId}`);
};