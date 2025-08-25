import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))

from modules.user.domain.user_service import UserService
from modules.auth.domain.auth_service import AuthService

class AuthController:
    def __init__(self):
        self.user_service = UserService()
        self.auth_service = AuthService()

    async def register(self, request):
        try:
            result = await self.user_service.create_user({
                'email': request['email'],
                'password': request['password']
            })

            return {
                'success': True,
                'data': result,
                'message': 'User registered successfully'
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }

    async def login(self, request):
        try:
            result = await self.user_service.authenticate_user(request['email'], request['password'])

            return {
                'success': True,
                'data': result,
                'message': 'Login successful'
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }

    async def validate_token(self, token):
        try:
            payload = self.auth_service.verify_token(token)
            user = await self.user_service.get_user_by_id(payload['userId'])

            if not user:
                return {
                    'success': False,
                    'error': 'User not found'
                }

            return {
                'success': True,
                'data': user,
                'message': 'User data retrieved successfully'
            }
        except Exception as e:
            return {
                'success': False,
                'error': 'Invalid or expired token'
            }
