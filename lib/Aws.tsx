'use client';

import AWS from 'aws-sdk';

AWS.config.update({
  region: process.env.NEXT_PUBLIC_AWS_REGION!,
  credentials: new AWS.CognitoIdentityCredentials({
    IdentityPoolId: process.env.NEXT_PUBLIC_COGNITO_IDENTITY_POOL_ID!,
  }),
});


export async function addFileToS3Bucket(
  image: File,
  albumName: string
): Promise<{ imageUrl: string; imageName: string }> {
  const fileName = `${Math.floor(Math.random() * 10000000)}-${image.name}`;
  const albumPhotosKey = `${albumName}/`;
  const photoKey = albumPhotosKey + fileName;

  const upload = new AWS.S3.ManagedUpload({
    params: {
      Bucket: process.env.NEXT_PUBLIC_S3_BUCKET_NAME!,
      Key: photoKey,
      Body: image,
      ContentType: image.type,
      ACL: 'public-read',
    },
  });

  const data = await upload.promise();

  return {
    imageUrl: data.Location,
    imageName: fileName,
  };
}
