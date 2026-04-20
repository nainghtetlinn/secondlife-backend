import { Controller, Get } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { type ControllerResult } from '../../common/types';
import { AuthenticatedUser } from '../auth/decorators/authenticated-user.decorator';
import { type JwtPayload } from '../auth/types/jwt-payload.type';
import { S3Service } from './s3.service';

@Controller('aws')
export class AwsController {
  constructor(private readonly s3Service: S3Service) {}

  @ApiOperation({ summary: 'Test s3' })
  @Get('/test')
  getMe(@AuthenticatedUser() user: JwtPayload): ControllerResult<any> {
    return this.s3Service.getUploadUrl(user.sub);
  }
}
