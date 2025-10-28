

const awsconfig = {
  Auth: {
    region: "ap-south-1",
    userPoolId: "us-east-1_Abc123XYZ",
    userPoolWebClientId: "1h2g3f4e5d6c7b8a9",
    identityPoolId: "us-east-1:xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
  },
  Storage: {
    AWSS3: {
      bucket: "meeting-minutes-teja-uploads", // S3 bucket for audio uploads
      region: "ap-south-1"
    }
  },
  API: {
    endpoints: [
      {
        name: "minutes_api",
        endpoint: "https://8om62qbqsf.execute-api.us-east-1.amazonaws.com/prod"
      }
    ]
  }
};

export default awsconfig;
