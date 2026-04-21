import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Injectable } from '@nestjs/common';
import { AwsConfig } from '../../config';

export type PresignedUpload = {
  uploadUrl: string;
  key: string;
  publicUrl: string;
};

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

  async requestPresignedObjectUploadUrl(
    key: string,
    options: { contentType: string; expiresInSeconds: number },
  ) {
    const command = new PutObjectCommand({
      Bucket: this.awsConfig.s3BucketName,
      Key: key,
      ContentType: options.contentType,
    });

    const uploadUrl = await getSignedUrl(this.s3Client, command, {
      expiresIn: options.expiresInSeconds,
    });

    return { uploadUrl, key, publicUrl: uploadUrl.split('?')[0] };
  }
}
