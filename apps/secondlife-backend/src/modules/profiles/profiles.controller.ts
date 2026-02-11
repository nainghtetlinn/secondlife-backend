import { Controller, Get } from '@nestjs/common';
import { type ControllerResult } from '../../common/types';
import { AuthenticatedUser } from '../auth/decorators/authenticated-user.decorator';
import { type JwtPayload } from '../auth/types/jwt-payload.type';
import { Profile } from './entities/profile.entity';
import { ProfilesService } from './profiles.service';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get('/me')
  getProfile(
    @AuthenticatedUser() user: JwtPayload,
  ): Promise<ControllerResult<Profile>> {
    return this.profilesService.findByUserId(user.sub);
  }
}
