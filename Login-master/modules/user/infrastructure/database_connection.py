import pyodbc
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class DatabaseConnection:
    def __init__(self):
        self.server = os.getenv('DB_SERVER', '.\\SQLEXPRESS')
        self.database = os.getenv('DB_DATABASE', 'LoginDB')
        self.username = os.getenv('DB_USER', '')
        self.password = os.getenv('DB_PASSWORD', '')
        self.connection = None

    async def get_connection(self):
        """Get database connection"""
        try:
            if self.connection is None or not self._is_connection_alive():
                self.connection = self._create_connection()
            return self.connection
        except Exception as e:
            print(f"Database connection error: {e}")
            raise e

    def _create_connection(self):
        """Create new database connection"""
        try:
            # Connection string for SQL Server with Windows Authentication
            if self.username and self.password:
                connection_string = (
                    f"DRIVER={{ODBC Driver 17 for SQL Server}};"
                    f"SERVER={self.server};"
                    f"DATABASE={self.database};"
                    f"UID={self.username};"
                    f"PWD={self.password};"
                )
            else:
                # Windows Authentication
                connection_string = (
                    f"DRIVER={{ODBC Driver 17 for SQL Server}};"
                    f"SERVER={self.server};"
                    f"DATABASE={self.database};"
                    f"Trusted_Connection=yes;"
                )
            
            return pyodbc.connect(connection_string)
            
        except Exception as e:
            print(f"Error creating database connection: {e}")
            raise e

    def _is_connection_alive(self):
        """Check if connection is still alive"""
        try:
            if self.connection:
                cursor = self.connection.cursor()
                cursor.execute("SELECT 1")
                cursor.fetchone()
                return True
        except:
            return False
        return False

    def close_connection(self):
        """Close database connection"""
        if self.connection:
            self.connection.close()
            self.connection = None