import { createClient, SupabaseClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabaseUrl =
  url && url !== 'your_supabase_url' ? url : 'https://placeholder.supabase.co';
const supabaseKey =
  key && key !== 'your_supabase_anon_key' ? key : 'placeholder-key';

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseKey);

export type Database = {
  public: {
    Tables: {
      contacts: {
        Row: {
          id: string;
          name: string;
          email: string;
          message: string;
          created_at: string;
        };
        Insert: {
          name: string;
          email: string;
          message: string;
        };
      };
      analytics: {
        Row: {
          id: string;
          event: string;
          metadata: Record<string, unknown>;
          created_at: string;
        };
        Insert: {
          event: string;
          metadata?: Record<string, unknown>;
        };
      };
    };
  };
};
