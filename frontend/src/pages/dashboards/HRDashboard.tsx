import { motion } from 'framer-motion'
import { FiUsers, FiAward, FiFileText, FiLayers } from 'react-icons/fi'
import { StatCard } from '../../components/StatCard'
import { DEMO_USERS } from '../../lib/mockData'

export function HRDashboard() {
  const people = DEMO_USERS

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total people" value={198} icon={<FiUsers />} />
        <StatCard label="Domains" value={12} icon={<FiLayers />} />
        <StatCard label="Certificates issued" value={87} icon={<FiAward />} accent="success" />
        <StatCard label="Offer letters pending" value={6} icon={<FiFileText />} accent="warning" />
      </div>

      <div className="rounded-card border border-border bg-card overflow-hidden">
        <div className="flex items-center justify-between p-5 pb-0">
          <h3 className="font-semibold">People directory</h3>
          <button className="text-xs font-medium rounded-control bg-accent text-white px-3 py-1.5 hover:bg-accent-hover transition-colors">
            + Add person
          </button>
        </div>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-text-muted border-b border-border">
                <th className="px-5 py-2.5 font-medium">Employee ID</th>
                <th className="px-5 py-2.5 font-medium">Name</th>
                <th className="px-5 py-2.5 font-medium">Domain</th>
                <th className="px-5 py-2.5 font-medium">Role</th>
                <th className="px-5 py-2.5 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {people.map((p, i) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-border last:border-0 hover:bg-hover transition-colors"
                >
                  <td className="px-5 py-3 font-mono text-xs text-accent">{p.employeeId}</td>
                  <td className="px-5 py-3 font-medium">{p.name}</td>
                  <td className="px-5 py-3 text-text-secondary">{p.domain}</td>
                  <td className="px-5 py-3 text-text-secondary capitalize">{p.role.replace('_', ' ')}</td>
                  <td className="px-5 py-3 text-text-muted">
                    {new Date(p.joiningDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
