import { getConnection, sql } from './database.connection';
import { User, CreateUserRequest } from '../../shared/types/user.types';

export class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    try {
      const pool = await getConnection();
      const result = await pool.request()
        .input('email', sql.VarChar, email)
        .query('SELECT * FROM Users WHERE email = @email');
      
      return result.recordset[0] || null;
    } catch (error) {
      console.error('Error finding user by email:', error);
      throw error;
    }
  }

  async findById(id: number): Promise<User | null> {
    try {
      const pool = await getConnection();
      const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM Users WHERE id = @id');
      
      return result.recordset[0] || null;
    } catch (error) {
      console.error('Error finding user by ID:', error);
      throw error;
    }
  }

  async create(userData: CreateUserRequest & { password: string }): Promise<User> {
    try {
      const pool = await getConnection();
      const result = await pool.request()
        .input('email', sql.VarChar, userData.email)
        .input('password', sql.VarChar, userData.password)
        .query(`
          INSERT INTO Users (email, password, createdAt, updatedAt) 
          OUTPUT INSERTED.* 
          VALUES (@email, @password, GETDATE(), GETDATE())
        `);
      
      return result.recordset[0];
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  async update(id: number, userData: Partial<User>): Promise<User | null> {
    try {
      const pool = await getConnection();
      const result = await pool.request()
        .input('id', sql.Int, id)
        .input('email', sql.VarChar, userData.email)
        .query(`
          UPDATE Users 
          SET email = @email, updatedAt = GETDATE() 
          OUTPUT INSERTED.*
          WHERE id = @id
        `);
      
      return result.recordset[0] || null;
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }

  async delete(id: number): Promise<boolean> {
    try {
      const pool = await getConnection();
      const result = await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM Users WHERE id = @id');
      
      return result.rowsAffected[0] > 0;
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  }
}
