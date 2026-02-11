import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { type ControllerResult } from '../../common/types';
import { User } from '../users/entities/user.entity';
import { AuthService } from './auth.service';
import { AuthenticatedUser } from './decorators/authenticated-user.decorator';
import { Public } from './decorators/public.decorator';
import { AuthenticatedResponseDto } from './dto/authenticated-response.dto';
import { RegisterRequestDto } from './dto/register-request.dto';
import { LocalGuard } from './guards/local.guard';
import { type JwtPayload } from './types/jwt-payload.type';

@Controller('auth')
@UseInterceptors(ClassSerializerInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @UseGuards(LocalGuard)
  @Post('/login')
  login(
    @AuthenticatedUser() user: User,
  ): ControllerResult<AuthenticatedResponseDto> {
    return this.authService.login(user);
  }

  @Public()
  @Post('/register')
  async register(
    @Body() registerRequestDto: RegisterRequestDto,
  ): Promise<ControllerResult<AuthenticatedResponseDto>> {
    return this.authService.register(registerRequestDto);
  }

  @Get('/me')
  getMe(@AuthenticatedUser() user: JwtPayload): ControllerResult<User> {
    return new User({
      id: user.sub,
      email: user.email,
    });
  }
}
