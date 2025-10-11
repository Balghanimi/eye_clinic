import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ofklparowbgevxaqluzi.supabase.co'; // Paste your URL here
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9ma2xwYXJvd2JnZXZ4YXFsdXppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMzNTY4NTAsImV4cCI6MjA2ODkzMjg1MH0._tdtTpZxPNOKWOIuojFyCeWFiJWTgAbPNhL-XZcZZ3A'; // Paste your Key here

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
