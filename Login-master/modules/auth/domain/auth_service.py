import jwt
import bcrypt
import re
from datetime import datetime, timedelta
import os

class AuthService:
    def __init__(self):
        self.jwt_secret = os.getenv('JWT_SECRET', 'your-secret-key-change-in-production')
        self.jwt_expires_in = os.getenv('JWT_EXPIRES_IN', '24h')

    def generate_token(self, payload):
        """Generate JWT token"""
        # Convert expires_in to seconds
        expires_delta = timedelta(hours=24)  # Default 24 hours
        if self.jwt_expires_in.endswith('h'):
            hours = int(self.jwt_expires_in[:-1])
            expires_delta = timedelta(hours=hours)
        
        payload_with_exp = {
            **payload,
            'exp': datetime.utcnow() + expires_delta,
            'iat': datetime.utcnow()
        }
        
        return jwt.encode(payload_with_exp, self.jwt_secret, algorithm='HS256')

    def verify_token(self, token):
        """Verify JWT token"""
        try:
            return jwt.decode(token, self.jwt_secret, algorithms=['HS256'])
        except jwt.ExpiredSignatureError:
            raise Exception('Token has expired')
        except jwt.InvalidTokenError:
            raise Exception('Invalid token')

    def decode_token(self, token):
        """Decode JWT token without verification"""
        try:
            return jwt.decode(token, options={"verify_signature": False})
        except Exception:
            return None

    def hash_password(self, password):
        """Hash password using bcrypt"""
        salt = bcrypt.gensalt()
        return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')

    def compare_password(self, password, hashed_password):
        """Compare password with hashed password"""
        return bcrypt.checkpw(password.encode('utf-8'), hashed_password.encode('utf-8'))

    def validate_email(self, email):
        """Validate email format"""
        if not email:
            return False
        email_regex = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
        return re.match(email_regex, email) is not None

    def validate_password(self, password):
        """Validate password strength"""
        return password and len(password) >= 6