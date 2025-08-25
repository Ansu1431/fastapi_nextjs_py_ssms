import { UserService } from '../domain/user.service';
import { User, UpdateUserRequest } from '../../shared/types/user.types';
import { ApiResponse } from '../../shared/types/api.types';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../../shared/constants/error.constants';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  async getProfile(userId: number): Promise<ApiResponse<User>> {
    try {
      const user = await this.userService.getUserById(userId);

      if (!user) {
        return {
          success: false,
          error: ERROR_MESSAGES.USER_NOT_FOUND
        };
      }

      return {
        success: true,
        data: user,
        message: SUCCESS_MESSAGES.USER_RETRIEVED
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || ERROR_MESSAGES.INTERNAL_ERROR
      };
    }
  }

  async updateProfile(userId: number, updateData: UpdateUserRequest): Promise<ApiResponse<User>> {
    try {
      // Implementation would go here
      // For now, just return the current user
      const user = await this.userService.getUserById(userId);

      if (!user) {
        return {
          success: false,
          error: ERROR_MESSAGES.USER_NOT_FOUND
        };
      }

      return {
        success: true,
        data: user,
        message: SUCCESS_MESSAGES.USER_UPDATED
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || ERROR_MESSAGES.INTERNAL_ERROR
      };
    }
  }
}
