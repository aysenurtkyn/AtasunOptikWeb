// firebase.ts (Projenin ana dizininde)
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Tip tanımlaması yapmıyoruz çünkü Firebase SDK'sı kendi tiplerini otomatik tanır.
const firebaseConfig = {
  apiKey: "AIzaSyBGR7-PEVlu_InN198Ii3FsUH6jw_EvSl8",
  authDomain: "atasun-optik-final.firebaseapp.com",
  projectId: "atasun-optik-final",
  storageBucket: "atasun-optik-final.firebasestorage.app",
  messagingSenderId: "585868767834",
  appId: "1:585868767834:web:800c02d34ef53158929e63",
  measurementId: "G-W913TSC3HK"
};

// Uygulamayı başlat
const app = initializeApp(firebaseConfig);

// Servisleri dışarı aktar (export)
export const db = getFirestore(app);
export const auth = getAuth(app);