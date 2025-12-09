"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';

export type UserProfile = {
    id: string;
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
    const [users] = useState<UserProfile[]>([]); // Disabled for now - admin functionality needs API routes
    const router = useRouter();

    useEffect(() => {
        // Check active session
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                loadUserProfile(session.user);
            } else {
                setLoading(false);
            }
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                loadUserProfile(session.user);
            } else {
                setCurrentUser(null);
                setLoading(false);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const loadUserProfile = async (user: User) => {
        try {
            // Get user profile from profiles table
            const { data: profile, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (error) {
                console.error('Error fetching profile:', error);
                // If profile doesn't exist, create one
                const newProfile = {
                    id: user.id,
                    email: user.email || '',
                    name: user.user_metadata?.name || user.email?.split('@')[0] || 'User',
                    is_admin: user.email === 'admin@wardrobe.ai' // Hardcoded admin for now
                };

                const { data: insertedProfile, error: insertError } = await supabase
                    .from('profiles')
                    .insert([newProfile])
                    .select()
                    .single();

                if (insertError) {
                    console.error('Error creating profile:', insertError);
                } else if (insertedProfile) {
                    setCurrentUser({
                        id: insertedProfile.id,
                        email: insertedProfile.email,
                        name: insertedProfile.name,
                        isAdmin: insertedProfile.is_admin
                    });
                }
            } else {
                setCurrentUser({
                    id: profile.id,
                    email: profile.email,
                    name: profile.name,
                    isAdmin: profile.is_admin
                });
            }
        } catch (err) {
            console.error('Error loading user profile:', err);
        } finally {
            setLoading(false);
        }
    };

    // Fetch users if admin
    // Note: Disabled for now because database-level admin policy causes infinite recursion
    // To implement admin functionality, you need to:
    // 1. Create a server-side API route that uses Supabase service role key
    // 2. Call that API route from here instead of directly querying Supabase
    useEffect(() => {
        if (currentUser?.isAdmin) {
            // fetchUsers(); // Disabled - see note above
            console.log('Admin user detected. Admin features require server-side implementation.');
        }
    }, [currentUser]);

    const fetchUsers = async () => {
        // Disabled: Direct queries won't work due to RLS policies
        // Admin functionality needs to use service role key via API routes
        console.log('fetchUsers is disabled. Implement via server-side API route with service role key.');
        return;

        /* Original implementation - keeping for reference
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching users:', error);
                return;
            }

            if (data) {
                setUsers(data.map(u => ({
                    id: u.id,
                    name: u.name,
                    email: u.email,
                    isAdmin: u.is_admin
                })));
            }
        } catch (err) {
            console.error('Error fetching users:', err);
        }
        */
    };

    const login = async (email: string, password: string) => {
        try {
            console.log('Attempting login with email:', email);

            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });

            if (error) {
                console.error("Login error details:", {
                    message: error.message,
                    status: error.status,
                    name: error.name
                });
                return false;
            }

            if (data.user) {
                console.log('Login successful for user:', data.user.email);
                router.push('/');
                return true;
            }

            console.error('Login failed: No user data returned');
            return false;
        } catch (error) {
            console.error("Login exception:", error);
            return false;
        }
    };

    const logout = async () => {
        await supabase.auth.signOut();
        setCurrentUser(null);
        router.push('/login');
    };

    const addUser = async (newUser: any) => {
        try {
            // In Supabase, you'd typically use the admin API to create users
            // For now, we'll just add to the profiles table
            // In production, you'd want to use Supabase Auth Admin API
            console.log("Adding user", newUser);

            // This is a placeholder - in production you'd create the auth user first
            const { data, error } = await supabase
                .from('profiles')
                .insert([{
                    id: newUser.uid || crypto.randomUUID(),
                    email: newUser.email || `${newUser.uid}@example.com`,
                    name: newUser.name,
                    is_admin: newUser.isAdmin || false
                }])
                .select()
                .single();

            if (!error && data) {
                await fetchUsers(); // Refresh the users list
            }
        } catch (err) {
            console.error('Error adding user:', err);
        }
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
