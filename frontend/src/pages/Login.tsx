import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi'
import { Logo } from '../components/Logo'
import { useAuth } from '../lib/auth'
import { DEMO_USERS } from '../lib/mockData'

const PARTICLES = Array.from({ length: 18 }).map((_, i) => ({
  id: i,
  size: 2 + Math.random() * 3,
  left: Math.random() * 100,
  delay: Math.random() * 6,
  duration: 10 + Math.random() * 10,
}))

export function Login() {
  const { login, isDemoMode } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setFormError(null)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="relative min-h-screen bg-bg overflow-hidden flex items-center justify-center px-4">
      {/* Floating particles — monochrome only, per brand rule */}
      <div className="absolute inset-0 pointer-events-none">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-white"
            style={{ width: p.size, height: p.size, left: `${p.left}%`, opacity: 0.06 }}
            initial={{ y: '100vh' }}
            animate={{ y: '-10vh' }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
        <motion.div
          className="absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-white/[0.03] blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-10 text-center"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Logo variant="mark" className="justify-center mb-4" />
          </motion.div>
          <h1 className="font-display text-2xl text-text">The Entrepreneurship Network</h1>
          <p className="text-text-muted text-sm mt-1">Internship Management System</p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-card border border-border bg-card p-7 shadow-soft"
        >
          <h2 className="text-lg font-semibold mb-1">Welcome back</h2>
          <p className="text-sm text-text-muted mb-6">Sign in to continue to your dashboard.</p>

          <label className="block text-sm font-medium mb-1.5">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@ten.dev"
            className="w-full rounded-control border border-border bg-bg-secondary px-3.5 py-2.5 text-sm outline-none focus:border-accent transition-colors mb-4"
          />

          <label className="block text-sm font-medium mb-1.5">Password</label>
          <div className="relative mb-1">
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-control border border-border bg-bg-secondary px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-accent transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>

          {formError && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-error text-xs mt-2"
            >
              {formError}
            </motion.p>
          )}

          <motion.button
            type="submit"
            disabled={submitting}
            whileTap={{ scale: 0.98 }}
            className="mt-6 w-full flex items-center justify-center gap-2 rounded-control bg-accent hover:bg-accent-hover text-white font-medium py-2.5 text-sm transition-colors disabled:opacity-60"
          >
            {submitting ? 'Signing in…' : 'Sign in'}
            {!submitting && <FiArrowRight size={16} />}
          </motion.button>
        </motion.form>

        {isDemoMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 rounded-card border border-border bg-card/60 p-4"
          >
            <p className="text-xs text-text-muted mb-3">
              Demo mode — no Supabase keys configured yet. Sign in with any account below (password:
              demo1234):
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_USERS.map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    setEmail(u.email)
                    setPassword(u.password)
                  }}
                  className="text-left rounded-control border border-border px-3 py-2 hover:bg-hover transition-colors"
                >
                  <p className="text-xs font-medium capitalize">{u.role.replace('_', ' ')}</p>
                  <p className="text-[11px] text-text-muted">{u.email}</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
