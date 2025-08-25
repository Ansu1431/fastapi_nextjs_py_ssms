# Application Constants
APP_CONFIG = {
    'NAME': 'Login System',
    'VERSION': '1.0.0',
    'DESCRIPTION': 'Modular Monolith Authentication System',
}

# Validation Constants
VALIDATION = {
    'MIN_PASSWORD_LENGTH': 6,
    'MAX_PASSWORD_LENGTH': 128,
    'MAX_EMAIL_LENGTH': 255,
    'MAX_NAME_LENGTH': 100,
}

# JWT Constants
JWT_CONFIG = {
    'DEFAULT_EXPIRES_IN': '24h',
    'REFRESH_EXPIRES_IN': '7d',
    'ALGORITHM': 'HS256',
}
