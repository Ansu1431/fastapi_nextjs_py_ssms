import { User, CreateUserRequest } from '../../shared/types/user.types';
import { UserRepository } from '../infrastructure/user.repository';
import { AuthService } from '../../auth/domain/auth.service';

export class UserService {
  private userRepository: UserRepository;
  private authService: AuthService;

  constructor() {
    this.userRepository = new UserRepository();
    this.authService = new AuthService();
  }

  async createUser(userData: CreateUserRequest): Promise<User> {
    // Validate input
    if (!this.authService.validateEmail(userData.email)) {
      throw new Error('Invalid email format');
    }

    if (!this.authService.validatePassword(userData.password)) {
      throw new Error('Password must be at least 6 characters long');
    }

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await this.authService.hashPassword(userData.password);

    // Create user
    return this.userRepository.create({
      email: userData.email,
      password: hashedPassword
    });
  }

  async authenticateUser(email: string, password: string): Promise<{ user: User; token: string }> {
    // Validate input
    if (!this.authService.validateEmail(email)) {
      throw new Error('Invalid email format');
    }

    // Find user
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isPasswordValid = await this.authService.comparePassword(password, user.password!);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    // Generate token
    const token = this.authService.generateToken({
      userId: user.id,
      email: user.email
    });

    // Remove password from user object
    const { password: _, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword as User,
      token
    };
  }

  async getUserById(id: number): Promise<User | null> {
    const user = await this.userRepository.findById(id);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword as User;
    }
    return null;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const user = await this.userRepository.findByEmail(email);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword as User;
    }
    return null;
  }
}
