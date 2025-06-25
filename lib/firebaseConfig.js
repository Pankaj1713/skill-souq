// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBH9JN0JzaMewW7TjL0efp7LSF-Tm6XWxc",
  authDomain: "skillsouq-fc2a5.firebaseapp.com",
  projectId: "skillsouq-fc2a5",
  storageBucket: "skillsouq-fc2a5.firebasestorage.app",
  messagingSenderId: "1015212617091",
  appId: "1:1015212617091:web:0d327b8aa23b7e0add9ab6",
  measurementId: "G-MQ97TFQHMK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };