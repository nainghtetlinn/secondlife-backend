import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateProfileDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  fullName!: string;

  @ApiProperty()
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  bio?: string;

  @ApiProperty()
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  avatarUrl?: string;
}
