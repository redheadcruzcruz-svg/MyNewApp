import { createClient } from '@supabase/supabase-js';

// Replace these with your actual Supabase credentials
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://YOUR_PROJECT.supabase.co';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'YOUR_PUBLIC_ANON_KEY';

if (supabaseUrl === 'https://YOUR_PROJECT.supabase.co' || supabaseAnonKey === 'YOUR_PUBLIC_ANON_KEY') {
  console.warn('Supabase credentials not configured. Using placeholder values.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
