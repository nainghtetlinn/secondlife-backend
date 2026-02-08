import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { plainToInstance } from 'class-transformer';
import { User } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { AuthenticatedResponseDto } from './dto/authenticated-response.dto';
import { RegisterRequestDto } from './dto/register-request.dto';
import { JwtPayload } from './types/jwt-payload.type';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new NotFoundException('User not found');

    const match = await this.comparePassword(password, user.password);
    if (!match) throw new UnauthorizedException('Invalid credentials');

    return user;
  }

  login(user: User): AuthenticatedResponseDto {
    const token = this.generateToken(user);
    return { user, token };
  }

  async register(
    registerRequestDto: RegisterRequestDto,
  ): Promise<AuthenticatedResponseDto> {
    const user = await this.usersService.findByEmail(registerRequestDto.email);
    if (user) throw new BadRequestException('User already exists');

    registerRequestDto.password = await this.hashPassword(
      registerRequestDto.password,
    );
    const newUser = await this.usersService.create(registerRequestDto);

    const token = this.generateToken(newUser);

    // save returned javascript object not User instance that's why password is not excluded in response
    return { user: plainToInstance(User, newUser), token };
  }

  private generateToken(user: User): string {
    const payload: JwtPayload = { sub: user.id, email: user.email };
    return this.jwtService.sign(payload);
  }

  private async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10);
  }

  private async comparePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }
}
