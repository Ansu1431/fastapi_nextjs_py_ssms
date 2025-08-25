import sys
import os
import asyncio
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))))

from modules.user.infrastructure.database_connection import DatabaseConnection

class UserRepository:
    def __init__(self):
        self.db = DatabaseConnection()

    async def find_by_email(self, email):
        """Find user by email"""
        try:
            connection = await self.db.get_connection()
            cursor = connection.cursor()
            
            cursor.execute("SELECT * FROM Users WHERE email = ?", (email,))
            row = cursor.fetchone()
            
            if row:
                columns = [column[0] for column in cursor.description]
                return dict(zip(columns, row))
            return None
            
        except Exception as e:
            print(f"Error finding user by email: {e}")
            raise e

    async def find_by_id(self, user_id):
        """Find user by ID"""
        try:
            connection = await self.db.get_connection()
            cursor = connection.cursor()
            
            cursor.execute("SELECT * FROM Users WHERE id = ?", (user_id,))
            row = cursor.fetchone()
            
            if row:
                columns = [column[0] for column in cursor.description]
                return dict(zip(columns, row))
            return None
            
        except Exception as e:
            print(f"Error finding user by ID: {e}")
            raise e

    async def create(self, user_data):
        """Create new user"""
        try:
            connection = await self.db.get_connection()
            cursor = connection.cursor()
            
            cursor.execute("""
                INSERT INTO Users (email, password, createdAt, updatedAt) 
                VALUES (?, ?, GETDATE(), GETDATE())
            """, (user_data['email'], user_data['password']))
            
            connection.commit()
            
            # Get the created user
            cursor.execute("SELECT * FROM Users WHERE email = ?", (user_data['email'],))
            row = cursor.fetchone()
            
            if row:
                columns = [column[0] for column in cursor.description]
                return dict(zip(columns, row))
            return None
            
        except Exception as e:
            print(f"Error creating user: {e}")
            raise e

    async def update(self, user_id, user_data):
        """Update user"""
        try:
            connection = await self.db.get_connection()
            cursor = connection.cursor()
            
            cursor.execute("""
                UPDATE Users 
                SET email = ?, updatedAt = GETDATE() 
                WHERE id = ?
            """, (user_data['email'], user_id))
            
            connection.commit()
            
            # Get the updated user
            return await self.find_by_id(user_id)
            
        except Exception as e:
            print(f"Error updating user: {e}")
            raise e

    async def delete(self, user_id):
        """Delete user"""
        try:
            connection = await self.db.get_connection()
            cursor = connection.cursor()
            
            cursor.execute("DELETE FROM Users WHERE id = ?", (user_id,))
            connection.commit()
            
            return cursor.rowcount > 0
            
        except Exception as e:
            print(f"Error deleting user: {e}")
            raise e