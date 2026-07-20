const { createClient } = require('@supabase/supabase-js');
const config = require('../config');

// Initialize the Supabase client
const supabase = createClient(config.supabaseUrl, config.supabaseKey);

module.exports = supabase;
