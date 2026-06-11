// firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB7DX82VvFMKJx5qfoti0WbGFq6hA8cCXE",
  authDomain: "museu-celeste.firebaseapp.com",
  projectId: "museu-celeste",
  storageBucket: "museu-celeste.firebasestorage.app",
  messagingSenderId: "354840150613",
  appId: "1:354840150613:web:b7ad8bd41974adecfa0adc"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);