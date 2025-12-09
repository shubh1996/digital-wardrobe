"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    User as FirebaseUser,
    createUserWithEmailAndPassword,
    updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export type UserProfile = {
    uid: string;
    name: string;
    email: string;
    isAdmin: boolean;
};

interface AuthContextType {
    isAuthenticated: boolean;
    login: (email: string, pass: string) => Promise<boolean>;
    logout: () => void;
    currentUser: UserProfile | null;
    loading: boolean;
    users: UserProfile[];
    addUser: (user: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState<UserProfile[]>([]);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                // Check admin status
                let isAdmin = false;
                // For now, hardcoded admin
                if (firebaseUser.email === "admin@wardrobe.ai") isAdmin = true;

                setCurrentUser({
                    uid: firebaseUser.uid,
                    name: firebaseUser.displayName || 'User',
                    email: firebaseUser.email || '',
                    isAdmin
                });
            } else {
                setCurrentUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Fetch users if admin
    useEffect(() => {
        if (currentUser?.isAdmin) {
            // In a real app, fetch from Firestore
            // const q = query(collection(db, "users"));
            // const unsub = onSnapshot(q, (snap) => setUsers(snap.docs.map(d => d.data() as UserProfile)));
            // return () => unsub();

            // Mock users for now
            setUsers([
                { uid: '1', name: 'Alice', email: 'alice@example.com', isAdmin: false },
                { uid: '2', name: 'Bob', email: 'bob@example.com', isAdmin: false }
            ]);
        }
    }, [currentUser]);

    const login = async (email: string, pass: string) => {
        try {
            await signInWithEmailAndPassword(auth, email, pass);
            router.push('/');
            return true;
        } catch (error) {
            console.error("Login failed", error);
            return false;
        }
    };

    const logout = async () => {
        await signOut(auth);
        router.push('/login');
    };

    const addUser = async (newUser: any) => {
        // limit implementation for now
        console.log("Adding user", newUser);
        const uid = newUser.uid || newUser.id || 'new_user';
        setUsers(prev => [...prev, { ...newUser, uid: uid, email: newUser.email || (uid + '@example.com') }]);
    };

    return (
        <AuthContext.Provider value={{
            isAuthenticated: !!currentUser,
            login,
            logout,
            currentUser,
            loading,
            users,
            addUser
        }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
