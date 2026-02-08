import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthenticatedUser } from '../../common/decorators';
import { type ControllerResult } from '../../common/types';
import { User } from '../users/entities/user.entity';
import { AuthService } from './auth.service';
import { AuthenticatedResponseDto } from './dto/authenticated-response.dto';
import { RegisterRequestDto } from './dto/register-request.dto';

@Controller('auth')
@UseInterceptors(ClassSerializerInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(AuthGuard('local'))
  @Post('/login')
  login(
    @AuthenticatedUser() user: User,
  ): ControllerResult<AuthenticatedResponseDto> {
    return this.authService.login(user);
  }

  @Post('/register')
  async register(
    @Body() registerRequestDto: RegisterRequestDto,
  ): Promise<ControllerResult<AuthenticatedResponseDto>> {
    return this.authService.register(registerRequestDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('/me')
  getMe(@AuthenticatedUser() user: User): ControllerResult<User> {
    return user;
  }
}
