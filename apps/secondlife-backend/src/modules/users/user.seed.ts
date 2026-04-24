import { Injectable, Logger, type OnApplicationBootstrap } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import * as bcrypt from 'bcrypt'
import type { Repository } from 'typeorm'
import type { SeedConfig } from '../../config'
import { User } from './entities/user.entity'
import { UserRole } from './entities/user.role'

@Injectable()
export class UserSeed implements OnApplicationBootstrap {
  private readonly logger = new Logger(UserSeed.name)

  constructor(
    private readonly seedConfig: SeedConfig,
    @InjectRepository(User) private userRepo: Repository<User>,
  ) {}

  async onApplicationBootstrap() {
    const count = await this.userRepo.count()
    if (count > 0) return

    const hashedPassword = await this.hashPassword(this.seedConfig.password)
    await this.userRepo.save({
      email: this.seedConfig.email,
      password: hashedPassword,
      role: UserRole.ADMIN,
      profile: {
        fullName: 'Admin',
        bio: 'This bio is generated',
      },
    })

    this.logger.log(
      `Admin account created: email="${this.seedConfig.email}", password="${this.seedConfig.password}"`,
    )
  }

  private async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10)
  }
}
