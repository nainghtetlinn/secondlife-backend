import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UserSeed } from './user.seed';
import { UserSubscriber } from './user.subscriber';
import { UsersService } from './users.service';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService, UserSubscriber, UserSeed],
  exports: [UsersService],
})
export class UsersModule {}
