import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

import internsRouter from './routes/interns.js'
import tasksRouter from './routes/tasks.js'
import attendanceRouter from './routes/attendance.js'
import authRouter from './routes/auth.js'
import { requireAuth } from './middleware/requireAuth.js'

const app = express()
const PORT = process.env.PORT || 4000

app.use(helmet())
app.use(
  cors({
    origin: process.env.FRONTEND_URL?.split(',') ?? 'http://localhost:5173',
    credentials: true,
  })
)
app.use(express.json({ limit: '1mb' }))

// Global rate limit — tighten per-route (e.g. auth) as needed
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
)

app.get('/health', (_req, res) => res.json({ status: 'ok', time: new Date().toISOString() }))

app.use('/api/auth', authRouter)
app.use('/api/interns', requireAuth, internsRouter)
app.use('/api/tasks', requireAuth, tasksRouter)
app.use('/api/attendance', requireAuth, attendanceRouter)

// Centralized error handler — never leak stack traces to clients
app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(err.status || 500).json({
    error: err.publicMessage || 'Something went wrong. Please try again.',
  })
})

app.listen(PORT, () => {
  console.log(`TEN IMS API listening on port ${PORT}`)
})
