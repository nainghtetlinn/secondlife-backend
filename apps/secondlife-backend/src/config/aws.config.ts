import { Configuration, Value } from '@itgorillaz/configify';
import { IsNotEmpty } from 'class-validator';

@Configuration()
export class AwsConfig {
  @Value('secondlife-backend.aws.region')
  @IsNotEmpty()
  region!: string;

  @Value('secondlife-backend.aws.endpoint')
  @IsNotEmpty()
  endpoint!: string;

  @Value('secondlife-backend.aws.accessKeyId')
  @IsNotEmpty()
  accessKeyId!: string;

  @Value('secondlife-backend.aws.secretAccessKey')
  @IsNotEmpty()
  secretAccessKey!: string;

  @Value('secondlife-backend.aws.s3.bucketName')
  @IsNotEmpty()
  s3BucketName!: string;
}
