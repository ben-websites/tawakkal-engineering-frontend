import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../services/firebase';
import { adminApi, authApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const hydrateUser = useCallback(async (firebaseUser) => {
    if (!firebaseUser) {
      setUser(null);
      setProfile(null);
      setIsAdmin(false);
      return { user: null, isAdmin: false, profile: null };
    }

    const tokenResult = await firebaseUser.getIdTokenResult(true);
    let adminFlag =
      tokenResult.claims?.admin === true || tokenResult.claims?.role === 'admin';

    let userProfile = null;
    try {
      userProfile = await authApi.getMe();
      if (userProfile?.isAdmin) adminFlag = true;
    } catch {
      userProfile = {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        name:
          firebaseUser.displayName ||
          (adminFlag ? 'Administrator' : firebaseUser.email?.split('@')[0] || 'Customer'),
        role: adminFlag ? 'admin' : 'customer',
        isAdmin: adminFlag,
      };
    }

    if (adminFlag) {
      try {
        await adminApi.getMe();
      } catch {
        adminFlag = false;
      }
    }

    setUser(firebaseUser);
    setProfile(userProfile);
    setIsAdmin(adminFlag);
    return { user: firebaseUser, isAdmin: adminFlag, profile: userProfile };
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        await hydrateUser(firebaseUser);
      } catch {
        setUser(null);
        setProfile(null);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [hydrateUser]);

  // Unified Sign In for both Customers and Admin
  const login = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    return hydrateUser(credential.user);
  };

  // Customer Sign Up -> creates Firebase account, saves Firestore profile, and keeps customer logged in
  const registerCustomer = async ({ name, email, phone, companyName, password }) => {
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const trimmedName = name.trim();
    await updateProfile(credential.user, { displayName: trimmedName });

    try {
      await authApi.registerCustomer({
        name: trimmedName,
        phone: phone?.trim() || '',
        companyName: companyName?.trim() || '',
      });
    } catch (err) {
      console.warn('Customer profile sync fallback:', err.message);
    }

    return hydrateUser(credential.user);
  };

  const refreshProfile = async () => {
    if (auth.currentUser) {
      return hydrateUser(auth.currentUser);
    }
    return null;
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setProfile(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAdmin,
        loading,
        login,
        registerCustomer,
        refreshProfile,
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
