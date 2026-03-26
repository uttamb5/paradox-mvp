import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const [user, setUser]       = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch profile separately — NOT inside onAuthStateChange callback
    // (Supabase does not officially support async callbacks in onAuthStateChange)
    const fetchProfile = async (userId) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single();
            if (!error) setProfile(data);
        } catch (err) {
            console.warn('fetchProfile error:', err.message);
        }
    };

    useEffect(() => {
        let didSetLoading = false;

        // Safety net: always unblock the UI within 3 seconds
        const timeout = setTimeout(() => {
            if (!didSetLoading) {
                console.warn('AuthContext: loading timeout — unblocking UI');
                setLoading(false);
                didSetLoading = true;
            }
        }, 3000);

        // onAuthStateChange fires synchronously on mount with the current session,
        // so we use it as the single source of truth for user + loading state.
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                // MUST be synchronous — no await here
                const currentUser = session?.user ?? null;
                setUser(currentUser);

                if (!didSetLoading) {
                    setLoading(false);
                    didSetLoading = true;
                    clearTimeout(timeout);
                } else {
                    setLoading(false);
                }

                // Fire-and-forget profile fetch after setting loading=false
                if (currentUser) {
                    fetchProfile(currentUser.id);
                } else {
                    setProfile(null);
                }
            }
        );

        return () => {
            clearTimeout(timeout);
            subscription.unsubscribe();
        };
    }, []);

    const login = async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        return data;
    };

    const signup = async (email, password, metadata) => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: metadata },
        });
        if (error) throw error;

        if (data.user) {
            const { error: profileError } = await supabase
                .from('profiles')
                .insert([{
                    id: data.user.id,
                    first_name: metadata.firstName,
                    last_name: metadata.lastName,
                    organization: metadata.org,
                    role: 'analyst',
                }]);
            if (profileError) console.error('Error creating profile:', profileError);
        }

        return data;
    };

    const logout = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    };

    const recovery = async (email) => {
        const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        return data;
    };

    return (
        <AuthContext.Provider value={{ user, profile, loading, login, signup, logout, recovery }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
