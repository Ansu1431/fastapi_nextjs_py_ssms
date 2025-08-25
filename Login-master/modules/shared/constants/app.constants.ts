// Validation Constants
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 6,
  MAX_PASSWORD_LENGTH: 128,
  MAX_EMAIL_LENGTH: 255,
  MAX_NAME_LENGTH: 100,
} as const;

// JWT Constants
export const JWT_CONFIG = {
  DEFAULT_EXPIRES_IN: '24h',
  REFRESH_EXPIRES_IN: '7d',
  ALGORITHM: 'HS256',
} as const;

// Database Constants
export const DB_CONFIG = {
  MAX_POOL_SIZE: 10,
  MIN_POOL_SIZE: 0,
  IDLE_TIMEOUT: 30000,
} as const;

// Application Constants
export const APP_CONFIG = {
  NAME: 'Login System',
  VERSION: '1.0.0',
  DESCRIPTION: 'Modular Monolith Authentication System',
} as const;
