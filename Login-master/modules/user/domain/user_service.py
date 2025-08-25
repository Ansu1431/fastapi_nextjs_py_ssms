import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))

from modules.user.infrastructure.user_repository import UserRepository
from modules.auth.domain.auth_service import AuthService

class UserService:
    def __init__(self):
        self.user_repository = UserRepository()
        self.auth_service = AuthService()

    async def create_user(self, user_data):
        """Create a new user"""
        # Validate input
        if not self.auth_service.validate_email(user_data['email']):
            raise Exception('Invalid email format')

        if not self.auth_service.validate_password(user_data['password']):
            raise Exception('Password must be at least 6 characters long')

        # Check if user already exists
        existing_user = await self.user_repository.find_by_email(user_data['email'])
        if existing_user:
            raise Exception('User with this email already exists')

        # Hash password
        hashed_password = self.auth_service.hash_password(user_data['password'])

        # Create user
        user = await self.user_repository.create({
            'email': user_data['email'],
            'password': hashed_password
        })

        # Remove password from response
        if 'password' in user:
            del user['password']

        return user

    async def authenticate_user(self, email, password):
        """Authenticate user and return user data with token"""
        # Validate input
        if not self.auth_service.validate_email(email):
            raise Exception('Invalid email format')

        # Find user
        user = await self.user_repository.find_by_email(email)
        if not user:
            raise Exception('Invalid credentials')

        # Verify password
        if not self.auth_service.compare_password(password, user['password']):
            raise Exception('Invalid credentials')

        # Generate token
        token = self.auth_service.generate_token({
            'userId': user['id'],
            'email': user['email']
        })

        # Remove password from user object
        user_without_password = {k: v for k, v in user.items() if k != 'password'}

        return {
            'user': user_without_password,
            'token': token
        }

    async def get_user_by_id(self, user_id):
        """Get user by ID"""
        user = await self.user_repository.find_by_id(user_id)
        if user and 'password' in user:
            del user['password']
        return user

    async def get_user_by_email(self, email):
        """Get user by email"""
        user = await self.user_repository.find_by_email(email)
        if user and 'password' in user:
            del user['password']
        return user