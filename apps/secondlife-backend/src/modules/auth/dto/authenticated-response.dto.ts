import { ApiProperty } from '@nestjs/swagger';

export class AuthenticatedResponseDto {
  @ApiProperty({
    example: {
      id: 'string',
      email: 'string',
      role: 'string',
    },
  })
  user!: {
    id: string;
    email: string;
    role: string;
  };

  @ApiProperty()
  token!: string;
}
