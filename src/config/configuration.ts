
export default () => ({
  port: parseInt(process.env.PORT as string) || 3000,
  database: {
         url:process.env.DB_URL
  },
  mail:{
    user:process.env.SEND_MAIL_USER,
    password:process.env.SEND_MAIL_PASS
  },
  jwt:{
   accessSecret:process.env. ACCESS_TOKEN_SECRET
  },
  s3:{
   region:process.env.S3_REGION,
   bucketName:process.env.S3_BUCKET_NAME,
   accessKeyId:process.env.S3_ACCESS_KEY_ID,
   secretKey:process.env.S3_SECRET_ACCESS_KEY
  }
});
