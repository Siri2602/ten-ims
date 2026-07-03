import { supabaseAdmin } from '../db/supabaseAdmin.js'

export async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid Authorization header.' })
  }

  const token = authHeader.slice('Bearer '.length)

  if (!supabaseAdmin) {
    return res.status(503).json({ error: 'Auth backend not configured yet.' })
  }

  const { data, error } = await supabaseAdmin.auth.getUser(token)
  if (error || !data.user) {
    return res.status(401).json({ error: 'Invalid or expired session.' })
  }

  const { data: profile, error: profileError } = await supabaseAdmin
    .from('users')
    .select('id, role, domain, employee_id')
    .eq('auth_id', data.user.id)
    .single()

  if (profileError || !profile) {
    return res.status(403).json({ error: 'No user profile found for this account.' })
  }

  req.user = { authId: data.user.id, ...profile }
  next()
}

/** Restrict a route to specific roles, e.g. requireRole('hr_admin', 'tech_director') */
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      return res.status(403).json({ error: 'You do not have permission to perform this action.' })
    }
    next()
  }
}
