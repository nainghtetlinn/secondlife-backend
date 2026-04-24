import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common'
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger'
import type { ControllerResult } from '../../common/types'
import { User } from '../users/entities/user.entity'
import type { AuthService } from './auth.service'
import { AuthenticatedUser } from './decorators/authenticated-user.decorator'
import { Public } from './decorators/public.decorator'
import { AuthenticatedResponseDto } from './dto/authenticated-response.dto'
import type { LoginRequestDto } from './dto/login-request.dto'
import type { RegisterRequestDto } from './dto/register-request.dto'
import { LocalGuard } from './guards/local.guard'
import type { JwtPayload } from './types/jwt-payload.type'

@Controller('auth')
@UseInterceptors(ClassSerializerInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOkResponse({ type: AuthenticatedResponseDto })
  @ApiOperation({ summary: 'Login' })
  @Public()
  @UseGuards(LocalGuard)
  @Post('/login')
  @HttpCode(HttpStatus.OK)
  login(
    @Body() dto: LoginRequestDto,
    @AuthenticatedUser() user: User,
  ): ControllerResult<AuthenticatedResponseDto> {
    return this.authService.login(user)
  }

  @ApiOkResponse({ type: AuthenticatedResponseDto })
  @ApiOperation({ summary: 'Register' })
  @Public()
  @Post('/register')
  async register(
    @Body() dto: RegisterRequestDto,
  ): Promise<ControllerResult<AuthenticatedResponseDto>> {
    return this.authService.register(dto)
  }

  @ApiOkResponse({ type: AuthenticatedResponseDto })
  @ApiOperation({ summary: 'Get logged in user' })
  @Get('/me')
  getMe(@AuthenticatedUser() user: JwtPayload): ControllerResult<User> {
    return new User({
      id: user.sub,
      email: user.email,
      role: user.role,
    })
  }
}
