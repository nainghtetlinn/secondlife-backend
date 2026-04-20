import { ConfigifyModule } from '@itgorillaz/configify';
import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppConfig, DbConfig } from './config';
import { AuthModule } from './modules/auth/auth.module';
import { JwtGuard } from './modules/auth/guards/jwt.guard';
import { CategoriesModule } from './modules/categories/categories.module';
import { Category } from './modules/categories/entities/category.entity';
import { Profile } from './modules/profiles/entities/profile.entity';
import { ProfilesModule } from './modules/profiles/profiles.module';
import { User } from './modules/users/entities/user.entity';
import { UsersModule } from './modules/users/users.module';
import { ItemsModule } from './modules/items/items.module';
import { Item } from './modules/items/entities/item.entity';
import { AbilityModule } from './modules/ability/ability.module';
import { AwsModule } from './modules/aws/aws.module';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [DbConfig, AppConfig],
      useFactory: (dbConfig: DbConfig, appConfig: AppConfig) => ({
        type: 'postgres',
        host: dbConfig.host,
        port: dbConfig.port,
        username: dbConfig.username,
        password: dbConfig.password,
        database: dbConfig.database,
        entities: [User, Profile, Category, Item],
        synchronize: appConfig.env === 'development',
        // logging: appConfig.env === 'development',
        logger: 'formatted-console',
      }),
    }),
    ConfigifyModule.forRootAsync(),
    ////////////
    AuthModule,
    UsersModule,
    ProfilesModule,
    CategoriesModule,
    ItemsModule,
    AbilityModule,
    AwsModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtGuard,
    },
  ],
})
export class RootModule {}
