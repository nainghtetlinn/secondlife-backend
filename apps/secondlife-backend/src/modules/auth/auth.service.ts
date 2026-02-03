import { Injectable } from '@nestjs/common';
import { AppConfig } from '../../config/app.config';
import { RegisterRequestDto } from './dto/register-request.dto';
import { LoginRequestDto } from './dto/login-request.dto';

@Injectable()
export class AuthService {
  constructor(private readonly appConfig: AppConfig) {
    console.log(appConfig);
  }

  register(registerRequestDto: RegisterRequestDto): string {
    return 'Register: ' + registerRequestDto.email;
  }

  login(loginRequestDto: LoginRequestDto): string {
    return 'Hello ' + loginRequestDto.email;
  }
}
