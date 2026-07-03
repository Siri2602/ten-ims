import { createClient } from '@supabase/supabase-js'

// SERVICE ROLE KEY — this bypasses Row Level Security. It must only ever
// live server-side (this file), never shipped to the frontend bundle.
const supabaseUrl = process.env.SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
  console.warn(
    '[supabaseAdmin] SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set — API routes that touch the database will fail until backend/.env is configured.'
  )
}

export const supabaseAdmin =
  supabaseUrl && serviceRoleKey ? createClient(supabaseUrl, serviceRoleKey) : null
