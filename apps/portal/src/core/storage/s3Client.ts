import { S3Client } from "@aws-sdk/client-s3";

export const s3 = new S3Client({
  region: process.env.MAGALU_REGION!,
  endpoint: process.env.MAGALU_ENDPOINT!,
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.MAGALU_ACCESS_KEY_ID!,
    secretAccessKey: process.env.MAGALU_SECRET_ACCESS_KEY!,
  },
});
