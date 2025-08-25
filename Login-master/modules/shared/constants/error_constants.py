# Error Messages
ERROR_MESSAGES = {
    # Authentication Errors
    'INVALID_CREDENTIALS': 'Invalid email or password',
    'INVALID_TOKEN': 'Invalid or expired token',
    'TOKEN_REQUIRED': 'Authentication token is required',
    'TOKEN_EXPIRED': 'Token has expired',
    
    # User Errors
    'USER_NOT_FOUND': 'User not found',
    'USER_EXISTS': 'User with this email already exists',
    
    # Validation Errors
    'INVALID_EMAIL': 'Invalid email format',
    'WEAK_PASSWORD': 'Password must be at least 6 characters long',
    'MISSING_FIELDS': 'Required fields are missing',
    
    # System Errors
    'INTERNAL_ERROR': 'Internal server error',
    'DATABASE_ERROR': 'Database connection error',
    'UNAUTHORIZED': 'Authorization required',
}

# Success Messages
SUCCESS_MESSAGES = {
    'LOGIN_SUCCESS': 'Login successful',
    'REGISTER_SUCCESS': 'User registered successfully',
    'LOGOUT_SUCCESS': 'Logout successful',
    'USER_RETRIEVED': 'User data retrieved successfully',
    'USER_UPDATED': 'User updated successfully',
    'USER_DELETED': 'User deleted successfully',
}
