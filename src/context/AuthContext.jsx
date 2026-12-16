import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, increment, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../config/firebase';

const ADMIN_EMAILS = ['adminoftawakkalengineering@gmail.com'];

const AuthContext = createContext(null);

function deriveDisplayName(firebaseUser, profileDoc) {
  if (profileDoc?.name?.trim()) return profileDoc.name.trim();
  if (firebaseUser?.displayName?.trim()) return firebaseUser.displayName.trim();
  if (firebaseUser?.email) {
    return firebaseUser.email.split('@')[0].replace(/[._-]+/g, ' ');
  }
  return 'Client';
}

async function resolveUserProfile(firebaseUser) {
  let profileDoc = null;
  if (db) {
    try {
      const snap = await getDoc(doc(db, 'users', firebaseUser.uid));
      if (snap.exists()) profileDoc = snap.data();
    } catch {
      // Gracefully continue using Firebase Auth profile
    }
  }

  let hasAdminClaim = false;
  try {
    const tokenRes = await firebaseUser.getIdTokenResult();
    hasAdminClaim = Boolean(tokenRes?.claims?.admin);
  } catch {
    hasAdminClaim = false;
  }

  const emailLower = (firebaseUser.email || '').toLowerCase();
  const isAdmin =
    hasAdminClaim ||
    ADMIN_EMAILS.includes(emailLower) ||
    profileDoc?.role === 'admin';

  return {
    uid: firebaseUser.uid,
    name: deriveDisplayName(firebaseUser, profileDoc),
    email: firebaseUser.email || '',
    phone: profileDoc?.phone || '',
    role: isAdmin ? 'admin' : 'customer',
    isAdmin,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(isFirebaseConfigured && auth));

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }
      try {
        const resolved = await resolveUserProfile(firebaseUser);
        setUser(resolved);
      } catch {
        setUser({
          uid: firebaseUser.uid,
          name: deriveDisplayName(firebaseUser, null),
          email: firebaseUser.email || '',
          phone: '',
          role: 'customer',
          isAdmin: ADMIN_EMAILS.includes((firebaseUser.email || '').toLowerCase()),
        });
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const registerCustomer = async ({ name, email, phone = '', password }) => {
    if (!auth) throw new Error('Firebase Authentication is not configured.');
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();

    const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
    await updateProfile(credential.user, { displayName: cleanName });

    if (db) {
      try {
        await setDoc(
          doc(db, 'users', credential.user.uid),
          {
            uid: credential.user.uid,
            name: cleanName,
            email: cleanEmail,
            phone: cleanPhone,
            role: 'customer',
            loginCount: 1,
            isLoggedIn: true,
            lastLoginAt: serverTimestamp(),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      } catch {
        // Account is created & logged in via Firebase Auth
      }
    }

    const profile = {
      uid: credential.user.uid,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      role: 'customer',
      isAdmin: false,
    };
    setUser(profile);
    return profile;
  };

  const loginWithEmail = async ({ email, password }) => {
    if (!auth) throw new Error('Firebase Authentication is not configured.');
    const cleanEmail = email.trim().toLowerCase();
    const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
    const profile = await resolveUserProfile(credential.user);

    // Record login event & increment login counter in Cloud Firestore
    if (db) {
      try {
        await setDoc(
          doc(db, 'users', credential.user.uid),
          {
            uid: credential.user.uid,
            name: profile.name,
            email: profile.email,
            phone: profile.phone || '',
            role: profile.role,
            loginCount: increment(1),
            isLoggedIn: true,
            lastLoginAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      } catch {
        // Login still succeeds cleanly even if Firestore write is restricted
      }
    }

    setUser(profile);
    return profile;
  };

  const logout = async () => {
    if (auth?.currentUser && db) {
      try {
        await setDoc(
          doc(db, 'users', auth.currentUser.uid),
          {
            isLoggedIn: false,
            lastLogoutAt: serverTimestamp(),
          },
          { merge: true }
        );
      } catch {
        // Non-blocking
      }
    }
    if (auth) {
      await signOut(auth);
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: Boolean(user?.isAdmin),
        registerCustomer,
        loginWithEmail,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
