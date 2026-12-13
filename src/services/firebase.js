import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';

// Uses environment variables first, with public Firebase Web SDK config as safe fallback
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBRkmg4w_Co6QfoWZCe-nxMYHnTIDuoxUw',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'tawakkal-enginnering.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'tawakkal-enginnering',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'tawakkal-enginnering.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '120973393',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:120973393:web:65643f2ded02d63efbb070',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-H3DDYG6FZE',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

let analytics = null;
if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {});
}

export { analytics };
