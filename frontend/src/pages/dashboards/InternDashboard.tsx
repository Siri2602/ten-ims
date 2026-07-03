import { motion } from 'framer-motion'
import { FiClock, FiCheckCircle, FiTrendingUp, FiCalendar } from 'react-icons/fi'
import { StatCard } from '../../components/StatCard'
import { StatusBadge } from '../../components/StatusBadge'
import { useAuth } from '../../lib/auth'
import { MOCK_TASKS, MOCK_ATTENDANCE } from '../../lib/mockData'

export function InternDashboard() {
  const { user } = useAuth()
  const tasks = MOCK_TASKS
  const completed = tasks.filter((t) => t.status === 'completed').length
  const progress = Math.round((completed / tasks.length) * 100)
  const presentDays = MOCK_ATTENDANCE.filter((a) => a.status === 'present').length
  const attendancePct = Math.round((presentDays / MOCK_ATTENDANCE.length) * 100)

  return (
    <div className="space-y-6">
      {/* Welcome card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-card border border-border bg-card p-6 flex flex-col md:flex-row md:items-center gap-5"
      >
        <div className="h-16 w-16 rounded-full bg-accent/15 text-accent flex items-center justify-center text-xl font-semibold shrink-0">
          {user?.name
            .split(' ')
            .map((p) => p[0])
            .join('')}
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold">{user?.name}</h2>
          <p className="text-sm text-text-muted mt-0.5">
            {user?.employeeId} · {user?.domain}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-2 text-xs text-text-muted">
            <span>Scrum Master: {user?.scrumMaster}</span>
            <span>
              Joined:{' '}
              {user?.joiningDate &&
                new Date(user.joiningDate).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative h-16 w-16">
            <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
              <path
                d="M18 2.5a15.5 15.5 0 1 1 0 31 15.5 15.5 0 0 1 0-31"
                fill="none"
                stroke="var(--color-border)"
                strokeWidth="3"
              />
              <motion.path
                d="M18 2.5a15.5 15.5 0 1 1 0 31 15.5 15.5 0 0 1 0-31"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="97.4"
                initial={{ strokeDashoffset: 97.4 }}
                animate={{ strokeDashoffset: 97.4 - (97.4 * progress) / 100 }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold rotate-0">
              {progress}%
            </span>
          </div>
          <p className="text-[11px] text-text-muted mt-1">Overall progress</p>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Attendance" value={attendancePct} suffix="%" icon={<FiCalendar />} accent="success" />
        <StatCard label="Task completion" value={progress} suffix="%" icon={<FiCheckCircle />} accent="default" />
        <StatCard label="Current sprint" value={6} icon={<FiTrendingUp />} accent="default" />
        <StatCard label="Est. hours this week" value={19} icon={<FiClock />} accent="warning" />
      </div>

      {/* Tasks */}
      <div className="rounded-card border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">My tasks</h3>
          <button className="text-sm text-accent hover:underline">View all</button>
        </div>
        <div className="space-y-2">
          {tasks.map((task, i) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ backgroundColor: 'var(--color-hover)' }}
              className="flex items-center justify-between rounded-control px-3 py-3 border border-transparent hover:border-border transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{task.title}</p>
                <p className="text-xs text-text-muted mt-0.5">
                  Due {new Date(task.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  {' · '}
                  {task.estimatedHours}h estimated
                </p>
              </div>
              <StatusBadge status={task.status} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
