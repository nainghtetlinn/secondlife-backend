import { ConfigifyModule } from '@itgorillaz/configify';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AppConfig, DbConfig, JwtConfig } from './config';
import { AuthModule } from './modules/auth/auth.module';
import { User } from './modules/users/entities/user.entity';
import { UsersModule } from './modules/users/users.module';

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
        entities: [User],
        synchronize: appConfig.env === 'development',
      }),
    }),
    JwtModule.registerAsync({
      inject: [JwtConfig],
      useFactory: (jwtConfig: JwtConfig) => ({
        secret: jwtConfig.secret,
        signOptions: { expiresIn: jwtConfig.expiresIn as unknown as number },
      }),
    }),
    ConfigifyModule.forRootAsync(),
    ////////////
    AuthModule,
    UsersModule,
  ],
})
export class RootModule {}
