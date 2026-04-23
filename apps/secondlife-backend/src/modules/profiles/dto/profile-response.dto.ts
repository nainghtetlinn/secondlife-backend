import { ApiProperty } from '@nestjs/swagger';

export class ProfileResponseDto {
  @ApiProperty()
  userId!: string;

  @ApiProperty()
  email!: string;

  @ApiProperty()
  fullName!: string;

  @ApiProperty({ type: 'string' })
  bio!: string | null;

  @ApiProperty({ type: 'string' })
  avatarUrl?: string | null;
}
