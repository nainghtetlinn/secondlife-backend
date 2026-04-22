import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuid } from 'uuid';
import { S3Service } from '../aws/s3.service';
import { AvatarPresignRequestDto } from './dto/avatar-presign-request.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { Profile } from './entities/profile.entity';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(Profile) private profileRepo: Repository<Profile>,
    private readonly s3Service: S3Service,
  ) {}

  async findByUserId(userId: string): Promise<Profile> {
    const profile = await this.profileRepo.findOne({
      where: {
        user: { id: userId },
      },
      relations: ['user'],
      select: {
        user: {
          id: true,
          email: true,
        },
      },
    });

    if (!profile) throw new NotFoundException('Profile not found');

    return profile;
  }

  async update(userId: string, dto: UpdateProfileDto): Promise<Profile> {
    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('Update body cannot be empty');
    }

    const profile = await this.findByUserId(userId);

    Object.assign(profile, dto);

    return this.profileRepo.save(profile);
  }

  async presignAvatarUpload(
    userId: string,
    dto: AvatarPresignRequestDto,
  ): Promise<{ uploadUrl: string; key: string; publicUrl: string }> {
    const extension = dto.fileName.split('.').pop()?.toLowerCase();

    if (!extension || !['jpg', 'jpeg', 'png'].includes(extension)) {
      throw new BadRequestException(
        'Invalid file name or unsupported file extension',
      );
    }

    const profile = await this.findByUserId(userId);

    const key = `avatars/${userId}_${uuid()}.${extension}`;

    const result = await this.s3Service.requestPresignedObjectUploadUrl(key, {
      contentType: dto.contentType,
      expiresInSeconds: 60,
    });

    profile.tempAvatarUrl = result.publicUrl;
    await this.profileRepo.save(profile);

    return result;
  }

  async confirmAvatarUpload(userId: string): Promise<Profile> {
    const profile = await this.findByUserId(userId);

    if (!profile.tempAvatarUrl) {
      throw new BadRequestException('No pending avatar upload found');
    }

    // Move temp URL to avatarUrl
    profile.avatarUrl = profile.tempAvatarUrl;
    profile.tempAvatarUrl = null;

    return this.profileRepo.save(profile);
  }

  async removeAvatar(userId: string): Promise<Profile> {
    const profile = await this.findByUserId(userId);

    if (!profile.avatarUrl) {
      throw new NotFoundException('No avatar to remove');
    }

    await this.s3Service.deleteObjectByUrl(profile.avatarUrl);

    profile.avatarUrl = null;
    return this.profileRepo.save(profile);
  }
}
