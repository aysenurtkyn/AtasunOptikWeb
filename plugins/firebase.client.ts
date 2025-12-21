import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBGR7-PEVlu_InN198Ii3FsUH6jw_EvSl8",
  authDomain: "atasun-optik-final.firebaseapp.com",
  projectId: "atasun-optik-final",
  storageBucket: "atasun-optik-final.firebasestorage.app",
  messagingSenderId: "585868767834",
  appId: "1:585868767834:web:800c02d34ef53158929e63",
  measurementId: "G-W913TSC3HK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);