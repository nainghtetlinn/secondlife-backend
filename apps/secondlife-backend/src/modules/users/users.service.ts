import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import type { Repository } from 'typeorm'
import type { CreateUserDto } from './dto/create-user.dto'
import { User } from './entities/user.entity'

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  create(user: CreateUserDto): Promise<User> {
    return this.userRepo.save({
      ...user,
      profile: { fullName: user.email?.split('@')[0] },
    })
  }

  async findByEmail(email: string): Promise<User> {
    const user = await this.userRepo.findOneBy({
      email,
    })

    if (!user) throw new NotFoundException('User not found')

    return user
  }

  existsByEmail(email: string): Promise<boolean> {
    return this.userRepo.exists({
      where: {
        email,
      },
    })
  }
}
