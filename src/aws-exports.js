import { Amplify } from 'aws-amplify';

Amplify.configure({
  Auth: {
    region: 'eu-north-1',              // e.g., us-east-1
    userPoolId: 'eu-north-1_m0QH4TJc0',        // e.g., us-east-1_Abc123XYZ
    userPoolWebClientId: '3p7n6gtb6csca4iroug9kc26ug', // e.g., 1h2g3f4e5d6c7b8a9
  }
});
