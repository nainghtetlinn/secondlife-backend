import { Configuration, Value } from '@itgorillaz/configify';

@Configuration()
export class AppConfig {
  @Value('NODE_ENV', {
    default: 'development',
  })
  env!: 'development' | 'production';
}
