import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ValidationFailedException } from 'apps/secondlife-backend/src/common/exceptions';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { Request } from 'express';
import { Strategy } from 'passport-local';
import { User } from '../../users/entities/user.entity';
import { AuthService } from '../auth.service';
import { LoginRequestDto } from '../dto/login-request.dto';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super({
      usernameField: 'email',
      passwordField: 'password',
      passReqToCallback: true,
    });
  }

  async validate(req: Request, email: string, password: string): Promise<User> {
    const dto = plainToInstance(LoginRequestDto, req.body);
    const errors = await validate(dto);

    if (errors.length > 0) {
      throw new ValidationFailedException(errors);
    }

    return await this.authService.validateUser(email, password);
  }
}
