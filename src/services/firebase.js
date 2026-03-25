import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
const firebaseConfig = {
  apiKey: "AIzaSyAgtqcpUXkOu_cOXs-HAptVEQ-zAlNkXEw",
  authDomain: "healthcare-saas-8ed85.firebaseapp.com",
  projectId: "healthcare-saas-8ed85",
  storageBucket: "healthcare-saas-8ed85.firebasestorage.app",
  messagingSenderId: "282534909420",
  appId: "1:282534909420:web:93dbb1542434d33bdc1cc9",
  measurementId: "G-SFRK44MH5M"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);
export const analytics = getAnalytics(app);