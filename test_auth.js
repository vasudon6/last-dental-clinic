import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

const firebaseConfig = {
  projectId: "gen-lang-client-0375552228",
  appId: "1:619790160070:web:35b2c3606c6af4918a07c7",
  apiKey: "AIzaSyBgwKRIGvvVKuIbryHYYqOoLIxO4G4hmrc",
  authDomain: "gen-lang-client-0375552228.firebaseapp.com",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

async function createAdmin() {
  try {
    await createUserWithEmailAndPassword(auth, "v@gmail.com", "vasu1234");
    console.log("Admin created");
  } catch(e) {
    console.log("Error or already exists:", e.message);
  }
}
createAdmin();
