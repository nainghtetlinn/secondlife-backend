import { Configuration, Value } from '@itgorillaz/configify';
import { IsNotEmpty } from 'class-validator';

@Configuration()
export class JwtConfig {
  @Value('secondlife-backend.jwt.secret')
  @IsNotEmpty()
  secret!: string;

  @Value('secondlife-backend.jwt.expiresIn')
  @IsNotEmpty()
  expiresIn!: string;
}
