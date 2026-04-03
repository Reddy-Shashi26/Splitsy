import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Replace with your actual keys
  const firebaseConfig = {
    apiKey: "AIzaSyCCuqXbW0xdzU6FwXEJHPzwRiQRLF2YCAQ",
    authDomain: "splitsy-5242c.firebaseapp.com",
    projectId: "splitsy-5242c",
    storageBucket: "splitsy-5242c.firebasestorage.app",
    messagingSenderId: "512459340354",
    appId: "1:512459340354:web:27a17bf388d7f311f2cbdb",
    measurementId: "G-PE0FGMTQC1"
  };

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Properly initialize Auth with async storage for local persistence without web-browser warnings
const auth = getApps().length === 0 
  ? initializeAuth(app, { persistence: getReactNativePersistence(ReactNativeAsyncStorage) }) 
  : getAuth(app);
  
const db = getFirestore(app);

export { app, auth, db };
