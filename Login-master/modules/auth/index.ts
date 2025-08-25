// Auth Module Exports
export { AuthService } from './domain/auth.service';
export { AuthController } from './application/auth.controller';

// Re-export types
export type { LoginRequest, RegisterRequest, LoginResponse, RegisterResponse, JWTPayload } from '../shared/types/auth.types';
