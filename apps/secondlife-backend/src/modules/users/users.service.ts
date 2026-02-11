import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';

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
    });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOneBy({
      email,
    });
  }
}
