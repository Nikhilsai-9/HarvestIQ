// Single clean Firebase client initialization for Next.js
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, Auth } from "firebase/auth";

const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
const messagingSenderId = process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID;
const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;

const isConfigured = Boolean(
  apiKey &&
  apiKey.trim().length > 0 &&
  !apiKey.startsWith("your_") &&
  projectId &&
  projectId.trim().length > 0 &&
  !projectId.startsWith("your_")
);

let auth: Auth | null = null;
let googleProvider: GoogleAuthProvider | null = null;

if (isConfigured) {
  try {
    const firebaseConfig = {
      apiKey: apiKey?.trim(),
      authDomain: authDomain?.trim(),
      projectId: projectId?.trim(),
      storageBucket: storageBucket?.trim(),
      messagingSenderId: messagingSenderId?.trim(),
      appId: appId?.trim(),
    };

    const app: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({
      prompt: "select_account",
    });
  } catch (err) {
    console.error("[Firebase Initialization Error]", err);
  }
}

export { auth, googleProvider, isConfigured };
