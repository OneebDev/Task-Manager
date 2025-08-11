import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAhaqpqFcaGCiQlg4ebRJHIqJSHJ5gBseQ",
  authDomain: "hackathon-32a15.firebaseapp.com",
  projectId: "hackathon-32a15",
  storageBucket: "hackathon-32a15.firebasestorage.app",
  messagingSenderId: "190825414432",
  appId: "1:190825414432:web:de2e18709b2370a2016145",
  measurementId: "G-XDX7NHKNB9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };

