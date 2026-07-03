import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { FiUsers, FiLayers, FiCheckSquare, FiActivity } from 'react-icons/fi'
import { StatCard } from '../../components/StatCard'
import { MOCK_ORG_STATS, MOCK_DOMAIN_DISTRIBUTION, MOCK_WEEKLY_PERFORMANCE } from '../../lib/mockData'

const PIE_COLORS = ['var(--color-accent)', 'var(--color-success)', 'var(--color-warning)', 'var(--color-info)', 'var(--color-error)']

export function TechDirectorDashboard() {
  const s = MOCK_ORG_STATS

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total interns" value={s.totalInterns} icon={<FiUsers />} trend={6} />
        <StatCard label="Total domains" value={s.totalDomains} icon={<FiLayers />} />
        <StatCard label="Tasks completed" value={s.completedTasks} icon={<FiCheckSquare />} accent="success" />
        <StatCard label="Active users" value={s.activeUsers} icon={<FiActivity />} accent="default" trend={2} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-card border border-border bg-card p-5">
          <h3 className="font-semibold mb-4">Interns by domain</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={MOCK_DOMAIN_DISTRIBUTION} layout="vertical" margin={{ left: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
              <XAxis type="number" stroke="var(--color-text-muted)" fontSize={12} />
              <YAxis type="category" dataKey="domain" stroke="var(--color-text-muted)" fontSize={12} width={100} />
              <Tooltip
                contentStyle={{
                  background: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="interns" fill="var(--color-accent)" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-card border border-border bg-card p-5">
          <h3 className="font-semibold mb-4">Task status split</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Completed', value: s.completedTasks },
                  { name: 'Pending', value: s.pendingTasks },
                ]}
                dataKey="value"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={2}
              >
                {[0, 1].map((i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-2 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" /> Completed
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-success" /> Pending
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-card border border-border bg-card p-5">
        <h3 className="font-semibold mb-4">Org-wide completion vs. attendance</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={MOCK_WEEKLY_PERFORMANCE}>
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
            <Bar dataKey="completion" fill="var(--color-accent)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="attendance" fill="var(--color-success)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
