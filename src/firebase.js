import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDC7Z8MtjmkrSY6y4D_ms940iHPd54CjeQ",
  authDomain: "festa-leticia-15.firebaseapp.com",
  projectId: "festa-leticia-15",
  storageBucket: "festa-leticia-15.firebasestorage.app",
  messagingSenderId: "499055957529",
  appId: "1:499055957529:web:c2473f9ee5b8645bf87c88"
};

export const ADMIN_EMAILS = [
  'gustavogoulartsantos.0310@gmail.com',
  'fabiolagoulart.odonto@gmail.com',
];

export const isAdminEmail = (email) =>
  Boolean(email && ADMIN_EMAILS.map((e) => e.toLowerCase()).includes(email.toLowerCase()));

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
