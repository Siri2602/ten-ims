import { motion } from 'framer-motion'
import { FiTool } from 'react-icons/fi'

export function ComingSoon({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center text-center py-24 rounded-card border border-dashed border-border"
    >
      <div className="h-12 w-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-4">
        <FiTool size={20} />
      </div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-text-muted mt-1 max-w-sm">
        This module is scaffolded in the schema and API but the screen itself is next up to build.
        Ask to build it out and it'll follow the same design system as the rest of the app.
      </p>
    </motion.div>
  )
}
