// Firebase configuration
// Replace these with your actual Firebase config values
export const environment = {
  firebase: {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "your-api-key",
    authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "your-auth-domain",
    projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "your-project-id",
    storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "your-storage-bucket",
    messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "your-sender-id",
    appId: process.env.REACT_APP_FIREBASE_APP_ID || "your-app-id"
  },
  api: {
    baseUrl: process.env.REACT_APP_API_BASE_URL || "http://localhost:8000"
  }
};

