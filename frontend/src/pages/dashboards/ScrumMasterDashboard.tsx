import { motion } from 'framer-motion'
import { FiUsers, FiClock, FiAlertTriangle, FiCheckCircle } from 'react-icons/fi'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import { StatCard } from '../../components/StatCard'
import { StatusBadge } from '../../components/StatusBadge'
import { MOCK_TASKS, MOCK_WEEKLY_PERFORMANCE, MOCK_LEADERBOARD } from '../../lib/mockData'

const pendingReviews = MOCK_TASKS.filter((t) => t.status === 'submitted')

export function ScrumMasterDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total interns" value={34} icon={<FiUsers />} />
        <StatCard label="Pending reviews" value={pendingReviews.length} icon={<FiClock />} accent="warning" />
        <StatCard label="Delayed tasks" value={5} icon={<FiAlertTriangle />} accent="error" />
        <StatCard label="Avg team performance" value={83} suffix="%" icon={<FiCheckCircle />} accent="success" trend={4} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-card border border-border bg-card p-5">
          <h3 className="font-semibold mb-4">Team performance trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={MOCK_WEEKLY_PERFORMANCE}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="week" stroke="var(--color-text-muted)" fontSize={12} />
              <YAxis stroke="var(--color-text-muted)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Line type="monotone" dataKey="completion" stroke="var(--color-accent)" strokeWidth={2.5} dot={false} name="Completion %" />
              <Line type="monotone" dataKey="attendance" stroke="var(--color-success)" strokeWidth={2.5} dot={false} name="Attendance %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-card border border-border bg-card p-5">
          <h3 className="font-semibold mb-4">Leaderboard</h3>
          <div className="space-y-3">
            {MOCK_LEADERBOARD.map((entry, i) => (
              <motion.div
                key={entry.name}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3"
              >
                <span className="text-xs font-semibold text-text-muted w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{entry.name}</p>
                  <p className="text-xs text-text-muted truncate">{entry.domain}</p>
                </div>
                <span className="text-sm font-semibold text-accent">{entry.score}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-card border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Submissions awaiting review</h3>
          <span className="text-xs text-text-muted">{pendingReviews.length} pending</span>
        </div>
        {pendingReviews.length === 0 ? (
          <p className="text-sm text-text-muted py-6 text-center">All caught up — nothing to review.</p>
        ) : (
          <div className="space-y-2">
            {pendingReviews.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between rounded-control px-3 py-3 border border-border"
              >
                <div>
                  <p className="text-sm font-medium">{task.title}</p>
                  <p className="text-xs text-text-muted mt-0.5">{task.domain}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={task.status} />
                  <button className="text-xs font-medium rounded-control border border-border px-3 py-1.5 hover:bg-hover">
                    Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
