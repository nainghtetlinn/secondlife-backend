import { Configuration, Value } from '@itgorillaz/configify';
import { IsNotEmpty, IsNumber } from 'class-validator';

@Configuration()
export class DbConfig {
  @Value('secondlife-backend.db.host')
  @IsNotEmpty()
  host!: string;

  @Value('secondlife-backend.db.port', {
    parse: parseInt,
  })
  @IsNumber()
  @IsNotEmpty()
  port!: number;

  @Value('secondlife-backend.db.username')
  @IsNotEmpty()
  username!: string;

  @Value('secondlife-backend.db.password')
  @IsNotEmpty()
  password!: string;

  @Value('secondlife-backend.db.database')
  @IsNotEmpty()
  database!: string;
}
