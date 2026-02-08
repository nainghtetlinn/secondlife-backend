import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthenticatedUser } from '../../common/decorators';
import { type ControllerResult } from '../../common/types';
import { User } from '../users/entities/user.entity';
import { AuthService } from './auth.service';
import { RegisterRequestDto } from './dto/register-request.dto';

@Controller('auth')
@UseInterceptors(ClassSerializerInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(AuthGuard('local'))
  @Post('/login')
  login(@AuthenticatedUser() user: User): ControllerResult<User> {
    return { data: user, message: 'Logged in successfully' };
  }

  @Post('/register')
  async register(
    @Body() registerRequestDto: RegisterRequestDto,
  ): Promise<ControllerResult<User>> {
    const user = await this.authService.register(registerRequestDto);
    return { data: user, message: 'Registered successfully' };
  }
}
