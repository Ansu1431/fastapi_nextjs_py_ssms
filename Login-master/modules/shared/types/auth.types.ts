import { User } from './user.types';

// Authentication request types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

// Authentication response types
export interface LoginResponse {
  token: string;
  user: Omit<User, 'password'>;
}

export interface RegisterResponse {
  token: string;
  user: Omit<User, 'password'>;
}

// JWT Payload
export interface JWTPayload {
  userId: number;
  email: string;
  iat?: number;
  exp?: number;
}
