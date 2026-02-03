import { Configuration, Value } from '@itgorillaz/configify';
import { IsNotEmpty } from 'class-validator';

@Configuration()
export class AppConfig {
  @Value('secondlife-backend.jwt.secret')
  @IsNotEmpty()
  jwtSecret: string;

  @Value('secondlife-backend.jwt.expiresIn')
  @IsNotEmpty()
  jwtExpiresIn: string;
}
