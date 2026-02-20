import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './entities/profile.entity';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(Profile) private profileRepo: Repository<Profile>,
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

  async updateProfile(userId: string, dto: UpdateProfileDto): Promise<Profile> {
    const profile = await this.findByUserId(userId);
    Object.keys(dto).forEach((key) => {
      if (dto[key] !== undefined) {
        profile[key] = dto[key];
      }
    });
    return this.profileRepo.save(profile);
  }
}
