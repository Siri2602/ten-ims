import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import { supabaseAdmin } from '../db/supabaseAdmin.js'
import { requireAuth } from '../middleware/requireAuth.js'

const router = Router()

// Auth endpoints get a tighter limit to slow down credential stuffing.
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 })

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

// Note: the frontend normally calls Supabase Auth directly for login (see
// frontend/src/lib/auth.tsx). This endpoint exists for cases where you want
// the backend to mediate auth (e.g. adding custom checks before issuing a
// session, or if you're not using the Supabase JS client on the frontend).
router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const { email, password } = loginSchema.parse(req.body)
    if (!supabaseAdmin) {
      return res.status(503).json({ error: 'Auth backend not configured yet.' })
    }
    const { data, error } = await supabaseAdmin.auth.signInWithPassword({ email, password })
    if (error) return res.status(401).json({ error: 'Invalid email or password.' })
    res.json({ session: data.session, user: data.user })
  } catch (err) {
    next(err)
  }
})

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user })
})

export default router
