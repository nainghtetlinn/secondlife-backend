import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsString } from 'class-validator';

export class AvatarPresignRequestDto {
  @ApiProperty({ example: 'image/png' })
  @IsString()
  @IsIn(['image/jpeg', 'image/png'])
  contentType!: string;

  @ApiProperty({ example: 'avatar.png' })
  @IsString()
  fileName!: string;
}
