import { UserService } from '../../user/domain/user.service';
import { AuthService } from '../domain/auth.service';
import { LoginRequest, RegisterRequest, LoginResponse, RegisterResponse } from '../../shared/types/auth.types';
import { ApiResponse } from '../../shared/types/api.types';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../../shared/constants/error.constants';

export class AuthController {
  private userService: UserService;
  private authService: AuthService;

  constructor() {
    this.userService = new UserService();
    this.authService = new AuthService();
  }

  async register(request: RegisterRequest): Promise<ApiResponse<RegisterResponse>> {
    try {
      const result = await this.userService.createUser({
        email: request.email,
        password: request.password
      });

      return {
        success: true,
        data: result as RegisterResponse,
        message: SUCCESS_MESSAGES.REGISTER_SUCCESS
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || ERROR_MESSAGES.INTERNAL_ERROR
      };
    }
  }

  async login(request: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    try {
      const result = await this.userService.authenticateUser(request.email, request.password);

      return {
        success: true,
        data: result as LoginResponse,
        message: SUCCESS_MESSAGES.LOGIN_SUCCESS
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || ERROR_MESSAGES.INTERNAL_ERROR
      };
    }
  }

  async validateToken(token: string): Promise<ApiResponse<any>> {
    try {
      const payload = this.authService.verifyToken(token);
      const user = await this.userService.getUserById(payload.userId);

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
        error: ERROR_MESSAGES.INVALID_TOKEN
      };
    }
  }
}
