import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// =========================================================
// SUPABASE KONFIGURATION
// Werte aus: supabase.com → Project Settings → API
// =========================================================
const SUPABASE_URL = 'https://snrmfswmsjdqxlzioibv.supabase.co';       // z.B. https://xyzabc.supabase.co
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNucm1mc3dtc2pkcXhsemlvaWJ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyNzQwODIsImV4cCI6MjA5MTg1MDA4Mn0.Fln-1StsARW3iEdunKKFg7JaSHUjt-sMiU1vScaqD8Q';      // "anon public" Key

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
