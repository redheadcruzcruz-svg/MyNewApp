import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../utils/supabaseClient';
const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
const [session, setSession] = useState(null);
const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);
useEffect(() => {
// Get initial session
const initialize = async () => {
const { data } = await supabase.auth.getSession();
setSession(data.session);
setUser(data.session?.user ?? null);
setLoading(false);
};
initialize();
// Listen for auth changes
const { data: { subscription } } = supabase.auth.onAuthStateChange(
(_event, session) => {
setSession(session);
setUser(session?.user ?? null);
}
);
return () => {
subscription?.unsubscribe();
};
}, []);
// Login
const signIn = async (email, password) => {
const { error } = await supabase.auth.signInWithPassword({
email,
password,
});
return { error };
};
// Signup
const signUp = async (email, password) => {
const { error } = await supabase.auth.signUp({
email,
password,
});
return { error };
};
// Logout
const signOut = async () => {
await supabase.auth.signOut();
};
return (
<AuthContext.Provider
value={{
session,
user,
loading,
signIn,
signUp,
signOut,
}}
>
{children}
</AuthContext.Provider>
);
};
export const useAuth = () => useContext(AuthContext);