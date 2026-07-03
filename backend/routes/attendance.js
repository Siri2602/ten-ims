import { Router } from 'express'
import { z } from 'zod'
import { supabaseAdmin } from '../db/supabaseAdmin.js'
import { requireRole } from '../middleware/requireAuth.js'

const router = Router()

const markSchema = z.object({
  internId: z.string().uuid(),
  status: z.enum(['present', 'absent', 'leave', 'late', 'half_day']),
  date: z.string().optional(), // defaults to today
})

router.post('/', requireRole('scrum_master'), async (req, res, next) => {
  try {
    const body = markSchema.parse(req.body)
    const date = body.date ?? new Date().toISOString().slice(0, 10)
    const today = new Date().toISOString().slice(0, 10)

    // Scrum Masters can only edit attendance for the current day, per spec.
    if (date !== today) {
      const existing = await supabaseAdmin
        .from('attendance')
        .select('id, date')
        .eq('intern_id', body.internId)
        .eq('date', date)
        .maybeSingle()
      if (existing.data && existing.data.date !== today) {
        return res.status(403).json({ error: 'Attendance can only be edited on the same day it was recorded.' })
      }
    }

    const { data, error } = await supabaseAdmin
      .from('attendance')
      .upsert(
        { intern_id: body.internId, date, status: body.status, marked_by: req.user.id },
        { onConflict: 'intern_id,date' }
      )
      .select()
      .single()
    if (error) throw error

    res.json({ attendance: data })
  } catch (err) {
    next(err)
  }
})

router.get('/monthly-report', async (req, res, next) => {
  try {
    const { internId, month } = req.query // month: 'YYYY-MM'
    if (!internId || !month) {
      return res.status(400).json({ error: 'internId and month query params are required.' })
    }
    const { data, error } = await supabaseAdmin
      .from('attendance')
      .select('date, status')
      .eq('intern_id', internId)
      .gte('date', `${month}-01`)
      .lt('date', `${month}-31`)
      .order('date', { ascending: true })
    if (error) throw error
    res.json({ report: data })
  } catch (err) {
    next(err)
  }
})

export default router
