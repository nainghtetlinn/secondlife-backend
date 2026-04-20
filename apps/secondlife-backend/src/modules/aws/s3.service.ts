import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { AwsConfig } from '../../config';

@Injectable()
export class S3Service {
  private readonly s3Client: S3Client;

  constructor(private readonly awsConfig: AwsConfig) {
    this.s3Client = new S3Client({
      region: awsConfig.region,
      endpoint: awsConfig.endpoint,
      credentials: {
        accessKeyId: awsConfig.accessKeyId,
        secretAccessKey: awsConfig.secretAccessKey,
      },
      forcePathStyle: true,
    });
  }

  async getUploadUrl(userId: string) {
    const key = `profile/${userId}/${uuid()}.jpg`;

    const command = new PutObjectCommand({
      Bucket: this.awsConfig.s3BucketName,
      Key: key,
      ContentType: 'image/jpeg',
    });

    const url = await getSignedUrl(this.s3Client, command, {
      expiresIn: 60 * 5,
    });

    return { uploadUrl: url, key };
  }
}
