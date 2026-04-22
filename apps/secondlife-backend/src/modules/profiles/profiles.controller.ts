import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { type ControllerResult } from '../../common/types';
import { AuthenticatedUser } from '../auth/decorators/authenticated-user.decorator';
import { type JwtPayload } from '../auth/types/jwt-payload.type';
import { AvatarPresignRequestDto } from './dto/avatar-presign-request.dto';
import { AvatarPresignResponseDto } from './dto/avatar-presign-response.dto';
import { ProfileResponseDto } from './dto/profile-response.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';
import { mapProfile } from './utils/map-profile';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @ApiOkResponse({ type: AvatarPresignResponseDto })
  @ApiOperation({ summary: 'Get presigned upload URL for avatar' })
  @Post('/me/avatar/presign')
  async presignAvatar(
    @AuthenticatedUser() user: JwtPayload,
    @Body() dto: AvatarPresignRequestDto,
  ): Promise<ControllerResult<AvatarPresignResponseDto>> {
    return this.profilesService.presignAvatarUpload(user.sub, dto);
  }

  @ApiOkResponse({ type: ProfileResponseDto })
  @ApiOperation({ summary: 'Confirm avatar upload' })
  @Get('/me/avatar/confirm')
  async confirmAvatarUpload(
    @AuthenticatedUser() user: JwtPayload,
  ): Promise<ControllerResult<ProfileResponseDto>> {
    const p = await this.profilesService.confirmAvatarUpload(user.sub);
    return mapProfile(p);
  }

  @ApiOkResponse({ type: ProfileResponseDto })
  @ApiOperation({ summary: 'Remove avatar' })
  @Delete('/me/avatar')
  async removeAvatar(
    @AuthenticatedUser() user: JwtPayload,
  ): Promise<ControllerResult<ProfileResponseDto>> {
    const p = await this.profilesService.removeAvatar(user.sub);
    return mapProfile(p);
  }

  @ApiOkResponse({ type: ProfileResponseDto })
  @ApiOperation({ summary: "Get authenticated user's profile" })
  @Get('/me')
  async me(
    @AuthenticatedUser() user: JwtPayload,
  ): Promise<ControllerResult<ProfileResponseDto>> {
    const p = await this.profilesService.findByUserId(user.sub);
    return mapProfile(p);
  }

  @ApiOkResponse({ type: ProfileResponseDto })
  @ApiOperation({ summary: "Update user's profile" })
  @Patch('/me')
  async updateMe(
    @AuthenticatedUser() user: JwtPayload,
    @Body() dto: UpdateProfileDto,
  ): Promise<ControllerResult<ProfileResponseDto>> {
    const p = await this.profilesService.update(user.sub, dto);
    return mapProfile(p);
  }

  @ApiOkResponse({ type: ProfileResponseDto })
  @ApiOperation({ summary: "Get user's profile" })
  @Get('/:userId')
  async getProfile(
    @Param('userId') userId: string,
  ): Promise<ControllerResult<ProfileResponseDto>> {
    const p = await this.profilesService.findByUserId(userId);
    return mapProfile(p);
  }
}
