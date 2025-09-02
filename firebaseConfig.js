// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore/lite";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDsR7ODVMrOqkTjPKYcbwZM7CQRF4Bplwk",
  authDomain: "acv-mobile-app---tracker.firebaseapp.com",
  projectId: "acv-mobile-app---tracker",
  storageBucket: "acv-mobile-app---tracker.firebasestorage.app",
  messagingSenderId: "132517416469",
  appId: "1:132517416469:web:93588452a08cc95a44481c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)