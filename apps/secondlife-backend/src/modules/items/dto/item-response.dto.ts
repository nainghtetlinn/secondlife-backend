import { ApiProperty } from '@nestjs/swagger';

export class ItemResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  title!: string;

  @ApiProperty()
  description!: string;

  @ApiProperty()
  price!: number;

  @ApiProperty()
  city!: string;

  @ApiProperty()
  status!: 'ACTIVE' | 'SOLD' | 'HIDDEN';

  @ApiProperty()
  condition!: number;

  @ApiProperty()
  category!: string;

  @ApiProperty({
    example: {
      id: 'string',
      fullName: 'string',
    },
  })
  seller!: {
    id: string;
    fullName: string;
  };

  @ApiProperty()
  createdAt!: Date;
}
