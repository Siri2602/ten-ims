import { NavLink } from 'react-router-dom'
import { FiHome, FiCheckSquare, FiUsers, FiBarChart2, FiMessageSquare } from 'react-icons/fi'
import { useAuth } from '../lib/auth'

const NAV_BY_ROLE: Record<string, { to: string; label: string; icon: React.ReactNode }[]> = {
  intern: [
    { to: '/dashboard', label: 'Home', icon: <FiHome /> },
    { to: '/tasks', label: 'Tasks', icon: <FiCheckSquare /> },
    { to: '/chat', label: 'Chat', icon: <FiMessageSquare /> },
  ],
  scrum_master: [
    { to: '/dashboard', label: 'Home', icon: <FiHome /> },
    { to: '/team', label: 'Team', icon: <FiUsers /> },
    { to: '/analytics', label: 'Stats', icon: <FiBarChart2 /> },
  ],
  tech_director: [
    { to: '/dashboard', label: 'Home', icon: <FiHome /> },
    { to: '/analytics', label: 'Stats', icon: <FiBarChart2 /> },
    { to: '/team', label: 'Team', icon: <FiUsers /> },
  ],
  hr_admin: [
    { to: '/dashboard', label: 'Home', icon: <FiHome /> },
    { to: '/team', label: 'People', icon: <FiUsers /> },
    { to: '/analytics', label: 'Reports', icon: <FiBarChart2 /> },
  ],
}

export function BottomNav() {
  const { user } = useAuth()
  const items = user ? NAV_BY_ROLE[user.role] ?? [] : []

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-border bg-card/95 backdrop-blur-lg flex items-center justify-around py-2">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-3 py-1 text-xs ${
              isActive ? 'text-accent' : 'text-text-muted'
            }`
          }
        >
          <span className="text-lg">{item.icon}</span>
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
