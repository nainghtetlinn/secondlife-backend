import { Injectable } from '@nestjs/common';
import { AppConfig } from '../../config/app.config';
import { RegisterRequestDto } from './dto/register-request.dto';
import { LoginRequestDto } from './dto/login-request.dto';
import { ControllerResult } from '../../common/types';

@Injectable()
export class AuthService {
  constructor(private readonly appConfig: AppConfig) {
    console.log(appConfig);
  }

  register(registerRequestDto: RegisterRequestDto): ControllerResult<string> {
    return {
      data: 'Register: ' + registerRequestDto.email,
    };
  }

  login(loginRequestDto: LoginRequestDto): ControllerResult<string> {
    return 'Hello ' + loginRequestDto.email;
  }
}
