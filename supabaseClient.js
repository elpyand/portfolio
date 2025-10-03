const { createClient } = require('@supabase/supabase-js');

// GANTI DENGAN URL DAN KEY DARI DASHBOARD SUPABASE ANDA
const supabaseUrl = 'https://gsiwtxainwrxsowuioro.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdzaXd0eGFpbndyeHNvd3Vpb3JvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0NjIwNzUsImV4cCI6MjA3NTAzODA3NX0.SGAu8iuaehVwVgX8GFtJ4TQNe1nXCJ_yrNfkxoHt0KE';

// Membuat dan mengekspor klien Supabase
const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;