import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "./s3Client";
import crypto from "crypto";

export async function uploadFile({
  file,
  bucket,
  folder = "",
}: {
  file: File;
  bucket: string;
  folder?: string;
}) {

  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const extension = file.name.split(".").pop();
    const uniqueName = `${crypto.randomUUID()}.${extension}`;

    const key = folder ? `${folder}/${uniqueName}` : uniqueName;
    const acl = bucket.includes("publico") ? "public-read" : "private";

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: buffer,
      ContentType: file.type,
      ACL: acl,
    });

    await s3.send(command);

    const publicUrl = `${process.env.MAGALU_ENDPOINT}/${bucket}/${key}`;

    return { key, url: publicUrl };

  } catch (err: any) {
    if (err.cause) console.error("Erro cause:", err.cause);
    throw err;
  }
}
