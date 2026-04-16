import { Configuration, Value } from '@itgorillaz/configify';
import { IsNotEmpty } from 'class-validator';

@Configuration()
export class SeedConfig {
  @Value('secondlife-backend.seed.email')
  @IsNotEmpty()
  email!: string;

  @Value('secondlife-backend.seed.password')
  @IsNotEmpty()
  password!: string;
}
