import { Module } from '@nestjs/common';
import { S3Service } from './s3.service';
import { AwsController } from './aws.controller';

@Module({
  providers: [S3Service],
  controllers: [AwsController],
})
export class AwsModule {}
