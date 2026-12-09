import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// True once both env vars are set. While false, the site still builds and runs,
// but the Report and Request forms won't save anything.
export const supabaseConfigured = Boolean(url && anonKey)

// Placeholder values keep `next build` from crashing when Supabase isn't set up yet.
export const supabase = createClient(
  url || 'https://placeholder.supabase.co',
  anonKey || 'placeholder-anon-key'
)
