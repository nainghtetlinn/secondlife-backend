import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { Profile } from './entities/profile.entity';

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

  async update(userId: string, dto: UpdateProfileDto): Promise<Profile> {
    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('Update body cannot be empty');
    }

    const profile = await this.findByUserId(userId);

    Object.assign(profile, dto);

    return this.profileRepo.save(profile);
  }
}
