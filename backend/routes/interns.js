import { Router } from 'express'
import { z } from 'zod'
import { supabaseAdmin } from '../db/supabaseAdmin.js'
import { requireRole } from '../middleware/requireAuth.js'

const router = Router()

router.get('/', async (req, res, next) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('id, employee_id, name, email, domain, scrum_master_id, joining_date')
      .eq('role', 'intern')
      .order('joining_date', { ascending: false })
    if (error) throw error
    res.json({ interns: data })
  } catch (err) {
    next(err)
  }
})

const createInternSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  domain: z.string().min(2),
  scrumMasterId: z.string().uuid().optional(),
})

/**
 * Creates an intern and atomically assigns their Employee ID.
 *
 * Uniqueness + per-domain auto-increment is enforced in Postgres via the
 * `next_employee_sequence(domain_short_code)` function (see db/schema.sql),
 * which uses `SELECT ... FOR UPDATE` on the sequence row to prevent race
 * conditions when two interns in the same domain are created concurrently.
 * IDs are never reused and never mutated after assignment.
 */
router.post('/', requireRole('hr_admin', 'tech_director'), async (req, res, next) => {
  try {
    const body = createInternSchema.parse(req.body)

    const { data: domainRow, error: domainError } = await supabaseAdmin
      .from('domains')
      .select('id, short_code')
      .eq('name', body.domain)
      .single()
    if (domainError || !domainRow) {
      return res.status(400).json({ error: 'Unknown domain.' })
    }

    const { data: seqData, error: seqError } = await supabaseAdmin.rpc(
      'next_employee_sequence',
      { p_short_code: domainRow.short_code }
    )
    if (seqError) throw seqError

    const employeeId = `TEN/${domainRow.short_code}/${String(seqData).padStart(4, '0')}`

    const { data: created, error: insertError } = await supabaseAdmin
      .from('users')
      .insert({
        name: body.name,
        email: body.email,
        role: 'intern',
        domain: body.domain,
        employee_id: employeeId,
        scrum_master_id: body.scrumMasterId ?? null,
        joining_date: new Date().toISOString().slice(0, 10),
      })
      .select()
      .single()
    if (insertError) throw insertError

    res.status(201).json({ intern: created })
  } catch (err) {
    next(err)
  }
})

export default router
