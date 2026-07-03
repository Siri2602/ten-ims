import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiHome,
  FiCheckSquare,
  FiUsers,
  FiCalendar,
  FiMessageSquare,
  FiBarChart2,
  FiSettings,
  FiChevronsLeft,
  FiChevronsRight,
} from 'react-icons/fi'
import { Logo } from './Logo'
import { useAuth } from '../lib/auth'

interface NavItem {
  to: string
  label: string
  icon: React.ReactNode
}

const NAV_BY_ROLE: Record<string, NavItem[]> = {
  intern: [
    { to: '/dashboard', label: 'Dashboard', icon: <FiHome /> },
    { to: '/tasks', label: 'Tasks', icon: <FiCheckSquare /> },
    { to: '/calendar', label: 'Calendar', icon: <FiCalendar /> },
    { to: '/chat', label: 'Chat', icon: <FiMessageSquare /> },
  ],
  scrum_master: [
    { to: '/dashboard', label: 'Dashboard', icon: <FiHome /> },
    { to: '/tasks', label: 'Task Assignment', icon: <FiCheckSquare /> },
    { to: '/team', label: 'Team', icon: <FiUsers /> },
    { to: '/analytics', label: 'Analytics', icon: <FiBarChart2 /> },
    { to: '/chat', label: 'Chat', icon: <FiMessageSquare /> },
  ],
  tech_director: [
    { to: '/dashboard', label: 'Overview', icon: <FiHome /> },
    { to: '/analytics', label: 'Analytics', icon: <FiBarChart2 /> },
    { to: '/team', label: 'Scrum Masters', icon: <FiUsers /> },
    { to: '/calendar', label: 'Calendar', icon: <FiCalendar /> },
  ],
  hr_admin: [
    { to: '/dashboard', label: 'Dashboard', icon: <FiHome /> },
    { to: '/team', label: 'People', icon: <FiUsers /> },
    { to: '/analytics', label: 'Reports', icon: <FiBarChart2 /> },
    { to: '/settings', label: 'Settings', icon: <FiSettings /> },
  ],
}

export function Sidebar() {
  const { user } = useAuth()
  const [collapsed, setCollapsed] = useState(false)
  const items = user ? NAV_BY_ROLE[user.role] ?? [] : []

  return (
    <motion.aside
      animate={{ width: collapsed ? 76 : 248 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="hidden md:flex h-screen sticky top-0 flex-col border-r border-border bg-bg-secondary shrink-0 overflow-hidden"
    >
      <div className="flex items-center justify-between px-4 py-5">
        {!collapsed ? (
          <Logo variant="mark" className="[&>span]:hidden" />
        ) : (
          <Logo variant="mark" />
        )}
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-control px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'text-text bg-hover'
                  : 'text-text-muted hover:text-text hover:bg-hover'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="text-lg shrink-0 transition-transform group-hover:scale-110">
                  {item.icon}
                </span>
                {!collapsed && <span className="truncate">{item.label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => setCollapsed((c) => !c)}
        className="mx-3 mb-4 flex items-center justify-center gap-2 rounded-control py-2 text-text-muted hover:text-text hover:bg-hover text-sm"
      >
        {collapsed ? <FiChevronsRight /> : <FiChevronsLeft />}
      </button>
    </motion.aside>
  )
}
