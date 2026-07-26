import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "gen-lang-client-0375552228",
  appId: "1:619790160070:web:35b2c3606c6af4918a07c7",
  apiKey: "AIzaSyBgwKRIGvvVKuIbryHYYqOoLIxO4G4hmrc",
  authDomain: "gen-lang-client-0375552228.firebaseapp.com",
  storageBucket: "gen-lang-client-0375552228.firebasestorage.app",
  messagingSenderId: "619790160070",
};

const app = initializeApp(firebaseConfig);

// Initialize Firestore with the specific databaseId
export const db = getFirestore(app, "ai-studio-finalhtp-8b99f838-1b34-47d0-b3da-95e360a61b06");
export const auth = getAuth(app);
