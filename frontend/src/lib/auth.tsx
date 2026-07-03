import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { supabase, isSupabaseConfigured } from './supabaseClient'
import { DEMO_USERS } from './mockData'
import { User } from './types'

interface AuthContextValue {
  user: User | null
  loading: boolean
  error: string | null
  isDemoMode: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const SESSION_KEY = 'ten-ims-demo-session'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      // Live mode: restore session from Supabase, then fetch the profile row
      // (public.users, joined to roles/domains — see backend/db/schema.sql)
      supabase.auth.getSession().then(async ({ data }) => {
        if (data.session?.user) {
          const { data: profile } = await supabase
            .from('users')
            .select('*')
            .eq('auth_id', data.session.user.id)
            .single()
          if (profile) setUser(profile as unknown as User)
        }
        setLoading(false)
      })

      const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
        if (!session) {
          setUser(null)
          return
        }
        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('auth_id', session.user.id)
          .single()
        if (profile) setUser(profile as unknown as User)
      })

      return () => sub.subscription.unsubscribe()
    } else {
      // Demo mode: restore a mock session from localStorage
      const stored = localStorage.getItem(SESSION_KEY)
      if (stored) {
        try {
          setUser(JSON.parse(stored))
        } catch {
          localStorage.removeItem(SESSION_KEY)
        }
      }
      setLoading(false)
    }
  }, [])

  async function login(email: string, password: string) {
    setError(null)
    if (isSupabaseConfigured && supabase) {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })
      if (signInError) {
        setError(signInError.message)
        throw signInError
      }
    } else {
      const match = DEMO_USERS.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      )
      if (!match) {
        const msg = 'Invalid email or password. Try one of the demo accounts below.'
        setError(msg)
        throw new Error(msg)
      }
      const { password: _pw, ...profile } = match
      setUser(profile)
      localStorage.setItem(SESSION_KEY, JSON.stringify(profile))
    }
  }

  async function logout() {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
    } else {
      localStorage.removeItem(SESSION_KEY)
    }
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, error, isDemoMode: !isSupabaseConfigured, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
