import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiBell, FiSearch, FiLogOut } from 'react-icons/fi'
import { ThemeToggle } from './ThemeToggle'
import { useAuth } from '../lib/auth'
import { MOCK_NOTIFICATIONS } from '../lib/mockData'

function getGreeting(hour: number) {
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function TopBar() {
  const { user, logout } = useAuth()
  const [now, setNow] = useState(new Date())
  const [notifOpen, setNotifOpen] = useState(false)
  const unread = MOCK_NOTIFICATIONS.filter((n) => !n.read).length

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(id)
  }, [])

  const firstName = user?.name.split(' ')[0]

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-border bg-bg/80 backdrop-blur-lg px-4 md:px-8 py-4">
      <div>
        <p className="text-sm text-text-muted">
          {now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
          {' · '}
          {now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
        </p>
        <h1 className="text-lg md:text-xl font-semibold tracking-tight">
          {getGreeting(now.getHours())}, {firstName} 👋
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-2 rounded-control border border-border bg-card px-3 py-2 text-sm text-text-muted w-64">
          <FiSearch />
          <input
            placeholder="Search Employee ID, task, domain…"
            className="bg-transparent outline-none w-full placeholder:text-text-muted"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => setNotifOpen((o) => !o)}
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-control border border-border bg-card text-text-secondary hover:text-accent hover:border-accent/40 transition-colors"
          >
            <FiBell size={16} />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-error text-[10px] font-semibold text-white">
                {unread}
              </span>
            )}
          </button>
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-80 rounded-card border border-border bg-card shadow-soft p-2 z-30"
              >
                {MOCK_NOTIFICATIONS.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-control px-3 py-2.5 hover:bg-hover transition-colors"
                  >
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-text-muted mt-0.5">{n.body}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ThemeToggle />

        <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-border">
          <div className="h-9 w-9 rounded-full bg-accent/15 text-accent flex items-center justify-center text-sm font-semibold">
            {user?.name
              .split(' ')
              .map((p) => p[0])
              .join('')}
          </div>
          <button
            onClick={logout}
            aria-label="Log out"
            className="text-text-muted hover:text-error transition-colors p-2"
          >
            <FiLogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  )
}
