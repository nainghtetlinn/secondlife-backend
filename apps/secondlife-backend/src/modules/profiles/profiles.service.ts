import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Profile } from './entities/profile.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(Profile) private profileRepo: Repository<Profile>,
  ) {}

  async findByUserId(userId: string): Promise<Profile> {
    const profile = await this.profileRepo.findOneBy({
      user: {
        id: userId,
      },
    });

    if (!profile) throw new NotFoundException('Profile not found');

    return profile;
  }
}
