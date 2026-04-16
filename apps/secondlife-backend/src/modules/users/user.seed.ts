import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SeedConfig } from '../../config';
import { User } from './entities/user.entity';
import { UsersService } from './users.service';
import * as bcrypt from 'bcrypt';
import { UserRole } from './entities/user.role';

@Injectable()
export class UserSeed implements OnApplicationBootstrap {
  private readonly logger = new Logger(UserSeed.name);

  constructor(
    private readonly seedConfig: SeedConfig,
    private readonly usersService: UsersService,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async onApplicationBootstrap() {
    const count = await this.userRepo.count();
    if (count > 0) return;

    const hashedPassword = await this.hashPassword(this.seedConfig.password);
    await this.userRepo.save({
      email: this.seedConfig.email,
      password: hashedPassword,
      role: UserRole.ADMIN,
      profile: {
        fullName: 'Admin',
        bio: 'This bio generated',
      },
    });

    this.logger.log(
      `Admin created: email="${this.seedConfig.email}", password="${this.seedConfig.password}"`,
    );
  }

  private async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10);
  }
}
