import { ApiProperty } from '@nestjs/swagger';

export class AvatarPresignResponseDto {
  @ApiProperty()
  uploadUrl!: string;

  @ApiProperty()
  key!: string;

  @ApiProperty()
  publicUrl!: string;
}
