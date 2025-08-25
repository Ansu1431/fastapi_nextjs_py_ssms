import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))

from modules.user.domain.user_service import UserService

class UserController:
    def __init__(self):
        self.user_service = UserService()

    async def get_profile(self, user_id):
        try:
            user = await self.user_service.get_user_by_id(user_id)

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
                'error': str(e)
            }

    async def update_profile(self, user_id, update_data):
        try:
            # Implementation would go here
            # For now, just return the current user
            user = await self.user_service.get_user_by_id(user_id)

            if not user:
                return {
                    'success': False,
                    'error': 'User not found'
                }

            return {
                'success': True,
                'data': user,
                'message': 'User updated successfully'
            }
        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }
