import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { type ControllerResult } from '../../common/types';
import { AuthenticatedUser } from '../auth/decorators/authenticated-user.decorator';
import { type JwtPayload } from '../auth/types/jwt-payload.type';
import { ProfileResponseDto } from './dto/profile-response.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';
import { mapProfile } from './utils/map-profile';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get('/me')
  async me(
    @AuthenticatedUser() user: JwtPayload,
  ): Promise<ControllerResult<ProfileResponseDto>> {
    const p = await this.profilesService.findByUserId(user.sub);
    return mapProfile(p);
  }

  @Put('/me')
  async updateMe(
    @AuthenticatedUser() user: JwtPayload,
    @Body() dto: UpdateProfileDto,
  ): Promise<ControllerResult<ProfileResponseDto>> {
    const p = await this.profilesService.updateProfile(user.sub, dto);
    return mapProfile(p);
  }

  @Get('/:userId')
  async getProfile(
    @Param('userId') userId: string,
  ): Promise<ControllerResult<ProfileResponseDto>> {
    const p = await this.profilesService.findByUserId(userId);
    return mapProfile(p);
  }
}
