import { Body, Controller, Post } from '@nestjs/common';
import { type ControllerResult } from '../../common/types';
import { AuthService } from './auth.service';
import { LoginRequestDto } from './dto/login-request.dto';
import { RegisterRequestDto } from './dto/register-request.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/register')
  register(
    @Body() registerRequestDto: RegisterRequestDto,
  ): ControllerResult<string> {
    return this.authService.register(registerRequestDto);
  }

  @Post('/login')
  login(@Body() loginRequestDto: LoginRequestDto): ControllerResult<string> {
    return this.authService.login(loginRequestDto);
  }
}
