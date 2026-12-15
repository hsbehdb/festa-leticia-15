import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Substitua pelos dados do seu projeto Firebase
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'SUA_API_KEY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'SEU_PROJETO.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'SEU_PROJETO_ID',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'SEU_PROJETO.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'SEU_SENDER_ID',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'SEU_APP_ID',
};

// Lista de e-mails com permissão de Administrador (mantenha igual no firestore.rules)
export const ADMIN_EMAILS = [
  'seu-email-admin@gmail.com',
];

export const isAdminEmail = (email) =>
  Boolean(email && ADMIN_EMAILS.map((e) => e.toLowerCase()).includes(email.toLowerCase()));

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
