import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import type { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
import type { User } from '../users/entities/user.entity'
import type { UsersService } from '../users/users.service'
import type { AuthenticatedResponseDto } from './dto/authenticated-response.dto'
import type { RegisterRequestDto } from './dto/register-request.dto'
import type { JwtPayload } from './types/jwt-payload.type'

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.usersService.findByEmail(email)

    const match = await this.comparePassword(password, user.password)
    if (!match) throw new UnauthorizedException('Invalid credentials')

    return user
  }

  login(user: User): AuthenticatedResponseDto {
    const token = this.generateToken(user)
    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      token,
    }
  }

  async register(dto: RegisterRequestDto): Promise<AuthenticatedResponseDto> {
    const exists = await this.usersService.existsByEmail(dto.email)
    if (exists) throw new BadRequestException('User already exists')

    dto.password = await this.hashPassword(dto.password)
    const newUser = await this.usersService.create(dto)

    const token = this.generateToken(newUser)

    return {
      user: {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
      },
      token,
    }
  }

  private generateToken(user: User): string {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    }
    return this.jwtService.sign(payload)
  }

  private async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10)
  }

  private async comparePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword)
  }
}
