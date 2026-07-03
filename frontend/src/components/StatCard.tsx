import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi'

interface StatCardProps {
  label: string
  value: number
  suffix?: string
  trend?: number
  icon?: React.ReactNode
  accent?: 'default' | 'success' | 'warning' | 'error'
}

function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(0)
  const startRef = useRef<number | null>(null)

  useEffect(() => {
    let raf: number
    function step(ts: number) {
      if (startRef.current === null) startRef.current = ts
      const progress = Math.min((ts - startRef.current) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])

  return value
}

const ACCENT_MAP: Record<string, string> = {
  default: 'text-accent bg-accent/10',
  success: 'text-success bg-success/10',
  warning: 'text-warning bg-warning/10',
  error: 'text-error bg-error/10',
}

export function StatCard({ label, value, suffix = '', trend, icon, accent = 'default' }: StatCardProps) {
  const animated = useCountUp(value)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -3, boxShadow: '0 8px 30px -8px rgba(0,0,0,0.35)' }}
      transition={{ duration: 0.35 }}
      className="rounded-card border border-border bg-card p-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm text-text-muted">{label}</p>
        {icon && (
          <span className={`flex h-8 w-8 items-center justify-center rounded-control text-base ${ACCENT_MAP[accent]}`}>
            {icon}
          </span>
        )}
      </div>
      <div className="flex items-end gap-2">
        <span className="text-2xl md:text-3xl font-bold tracking-tight tabular-nums">
          {animated}
          {suffix}
        </span>
        {trend !== undefined && (
          <span
            className={`flex items-center gap-0.5 text-xs font-medium mb-1 ${
              trend >= 0 ? 'text-success' : 'text-error'
            }`}
          >
            {trend >= 0 ? <FiTrendingUp /> : <FiTrendingDown />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
    </motion.div>
  )
}
