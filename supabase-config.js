"use strict";

/**
 * SUPABASE CONFIGURATION
 * 
 * To connect your website to a database:
 * 1. Go to https://supabase.com/ and create a free project.
 * 2. Go to Project Settings -> API.
 * 3. Copy your 'Project URL' and 'anon public key' into the placeholders below.
 */

const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

// Initialize the Supabase client
const _supabase = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

window.TypeRareDB = {
  client: _supabase,
  isConnected: () => !!_supabase && SUPABASE_URL !== "YOUR_SUPABASE_PROJECT_URL"
};
