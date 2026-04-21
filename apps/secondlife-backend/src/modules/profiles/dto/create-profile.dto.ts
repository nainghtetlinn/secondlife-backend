import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateProfileDto {
  @ApiProperty({ type: 'string' })
  @IsNotEmpty()
  @IsString()
  fullName!: string;

  @ApiProperty({ type: 'string' })
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  bio?: string | null;
}
