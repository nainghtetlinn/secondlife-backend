import { ApiProperty } from '@nestjs/swagger';
import { IsEndsWith } from 'apps/secondlife-backend/src/common/validators';
import { IsIn, IsString, Validate } from 'class-validator';

export class AvatarPresignRequestDto {
  @ApiProperty({ example: 'image/png' })
  @IsString()
  @IsIn(['image/jpeg', 'image/png'])
  contentType!: string;

  @ApiProperty({ example: 'avatar.png' })
  @Validate(IsEndsWith, ['.jpg', '.jpeg', '.png'])
  @IsString()
  fileName!: string;
}
