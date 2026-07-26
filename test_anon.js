import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";

const firebaseConfig = {
  projectId: "gen-lang-client-0375552228",
  appId: "1:619790160070:web:35b2c3606c6af4918a07c7",
  apiKey: "AIzaSyBgwKRIGvvVKuIbryHYYqOoLIxO4G4hmrc",
  authDomain: "gen-lang-client-0375552228.firebaseapp.com",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

async function signInAnon() {
  try {
    await signInAnonymously(auth);
    console.log("Anon user created");
  } catch(e) {
    console.log("Error:", e.message);
  }
}
signInAnon();
