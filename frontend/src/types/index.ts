export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export interface Property {
  _id: string;
  title: string;
  location: string;
  price?: number;
  type?: string;
  bedrooms?: number;
  bathrooms?: number;
  description?: string;
}

export interface Favourite {
  _id: string;
  userId: string;
  propertyId: Property;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ApiError {
  error: string;
}