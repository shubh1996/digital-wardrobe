import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase credentials not found. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export type WardrobeItem = {
    id: string;
    user_id: string;
    image_url: string;
    category: string;
    color?: string;
    season?: string;
    brand?: string;
    notes?: string;
    created_at: string;
    updated_at: string;
};

export type UserProfile = {
    id: string;
    email: string;
    name: string;
    is_admin: boolean;
    created_at: string;
};
