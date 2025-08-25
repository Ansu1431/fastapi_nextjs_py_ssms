// User Module Exports
export { UserService } from './domain/user.service';
export { UserController } from './application/user.controller';
export { UserRepository } from './infrastructure/user.repository';

// Re-export types
export type { User, CreateUserRequest, UpdateUserRequest } from '../shared/types/user.types';
