"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, googleProvider, isConfigured } from "@/lib/firebase";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile,
  User as FirebaseUser,
} from "firebase/auth";

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
  preferredLanguage?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  isFirebaseConfigured: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, pass: string) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isFirebaseConfigured: false,
  signInWithGoogle: async () => {},
  signInWithEmail: async () => {},
  signUpWithEmail: async () => {},
  sendPasswordReset: async () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Observe real Firebase Auth state if configured
    if (auth) {
      try {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
          if (firebaseUser) {
            const profile: UserProfile = {
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "Farmer",
              email: firebaseUser.email || "farmer@harvestiq.ai",
              photoURL: firebaseUser.photoURL || undefined,
            };
            setUser(profile);
            localStorage.setItem("harvestiq_active_user", JSON.stringify(profile));
          } else {
            localStorage.removeItem("harvestiq_active_user");
            setUser(null);
          }
          setLoading(false);
        });
        return () => unsubscribe();
      } catch (e) {
        console.error("[Auth State Listener Error]", e);
        setLoading(false);
      }
    } else {
      // 2. Check existing saved session if offline
      const savedUser = localStorage.getItem("harvestiq_active_user");
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          localStorage.removeItem("harvestiq_active_user");
        }
      }
      setLoading(false);
    }
  }, []);

  const signInWithGoogle = async () => {
    if (!auth || !googleProvider) {
      throw new Error("Google sign-in is not configured yet. Please configure your Firebase project credentials in frontend/.env.local.");
    }

    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (!result || !result.user) {
        throw new Error("Google authentication did not return a valid user session.");
      }
      const profile: UserProfile = {
        uid: result.user.uid,
        name: result.user.displayName || "Farmer",
        email: result.user.email || "farmer@harvestiq.ai",
        photoURL: result.user.photoURL || undefined,
      };
      setUser(profile);
      localStorage.setItem("harvestiq_active_user", JSON.stringify(profile));
    } catch (err: any) {
      console.error("[Firebase Google Auth Error]", err);
      if (err.code === "auth/popup-closed-by-user") {
        throw new Error("Google sign-in popup was closed before completing.");
      }
      if (err.code === "auth/cancelled-popup-request") {
        throw new Error("Sign-in request was cancelled.");
      }
      if (err.code === "auth/api-key-not-valid" || err.message?.includes("api-key-not-valid")) {
        throw new Error("Invalid Firebase API Key. Please verify NEXT_PUBLIC_FIREBASE_API_KEY in frontend/.env.local.");
      }
      if (err.code === "auth/unauthorized-domain") {
        throw new Error("This domain is not authorized in Firebase Console -> Authentication -> Settings -> Authorized Domains.");
      }
      if (err.code === "auth/argument-error") {
        throw new Error("Authentication initialization parameter error. Please refresh and try again.");
      }
      throw new Error(err.message || "Google sign-in is temporarily unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const signInWithEmail = async (email: string, pass: string) => {
    if (!auth) {
      throw new Error("Email authentication is not configured yet. Please configure your Firebase project credentials in frontend/.env.local.");
    }

    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, pass);
      const profile: UserProfile = {
        uid: result.user.uid,
        name: result.user.displayName || email.split("@")[0],
        email: result.user.email || email,
      };
      setUser(profile);
      localStorage.setItem("harvestiq_active_user", JSON.stringify(profile));
    } catch (err: any) {
      console.error("[Firebase Email Sign-In Error]", err);
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        throw new Error("Incorrect email or password.");
      }
      if (err.code === "auth/invalid-email") {
        throw new Error("Please enter a valid email address.");
      }
      throw new Error(err.message || "Could not sign in with email.");
    } finally {
      setLoading(false);
    }
  };

  const signUpWithEmail = async (name: string, email: string, pass: string) => {
    if (!auth) {
      throw new Error("Account creation is not configured yet. Please configure your Firebase project credentials in frontend/.env.local.");
    }

    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, pass);
      if (name && result.user) {
        await updateProfile(result.user, { displayName: name });
      }
      const profile: UserProfile = {
        uid: result.user.uid,
        name: name || email.split("@")[0],
        email: result.user.email || email,
      };
      setUser(profile);
      localStorage.setItem("harvestiq_active_user", JSON.stringify(profile));
    } catch (err: any) {
      console.error("[Firebase Email Sign-Up Error]", err);
      if (err.code === "auth/email-already-in-use") {
        throw new Error("This email is already registered. Please sign in instead.");
      }
      if (err.code === "auth/weak-password") {
        throw new Error("Password must be at least 6 characters long.");
      }
      throw new Error(err.message || "Failed to create account.");
    } finally {
      setLoading(false);
    }
  };

  const sendPasswordReset = async (email: string) => {
    if (!auth) {
      throw new Error("Password reset is not configured yet. Please configure your Firebase project credentials.");
    }
    await sendPasswordResetEmail(auth, email);
  };

  const signOut = async () => {
    if (auth) {
      try {
        await firebaseSignOut(auth);
      } catch (e) {
        console.error("[Firebase SignOut Error]", e);
      }
    }
    localStorage.removeItem("harvestiq_active_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isFirebaseConfigured: isConfigured,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        sendPasswordReset,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
