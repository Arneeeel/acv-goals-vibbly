// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDjN4x7OGqxWtTGyJXgZRiEhOllsKjR3-o",
  authDomain: "mobile-tracker-app-5f8a6.firebaseapp.com",
  projectId: "mobile-tracker-app-5f8a6",
  storageBucket: "mobile-tracker-app-5f8a6.firebasestorage.app",
  messagingSenderId: "1087802854759",
  appId: "1:1087802854759:web:81c7d86dcd6130ccebb3c2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)