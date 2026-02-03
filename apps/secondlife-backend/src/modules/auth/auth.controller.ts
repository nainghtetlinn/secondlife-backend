import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterRequestDto } from './dto/register-request.dto';
import { LoginRequestDto } from './dto/login-request.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/register')
  register(@Body() registerRequestDto: RegisterRequestDto): string {
    return this.authService.register(registerRequestDto);
  }

  @Post('/login')
  login(@Body() loginRequestDto: LoginRequestDto): string {
    return this.authService.login(loginRequestDto);
  }
}
