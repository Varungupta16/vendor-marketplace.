// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "vendor-marketplace-2d62e.firebaseapp.com",
  projectId: "vendor-marketplace-2d62e",
  storageBucket: "vendor-marketplace-2d62e.appspot.com",
  messagingSenderId: "335133824615",
  appId: "YOUR_APP_ID",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export authentication and database services
export const auth = getAuth(app);
export const db = getFirestore(app);