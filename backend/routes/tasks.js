import { Router } from 'express'
import { z } from 'zod'
import { supabaseAdmin } from '../db/supabaseAdmin.js'
import { requireRole } from '../middleware/requireAuth.js'

const router = Router()

router.get('/', async (req, res, next) => {
  try {
    let query = supabaseAdmin.from('tasks').select('*').order('deadline', { ascending: true })
    if (req.user.role === 'intern') {
      query = query.eq('assignee_id', req.user.id)
    }
    const { data, error } = await query
    if (error) throw error
    res.json({ tasks: data })
  } catch (err) {
    next(err)
  }
})

const createTaskSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(1),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  deadline: z.string(),
  estimatedHours: z.number().positive(),
  assigneeIds: z.array(z.string().uuid()).min(1),
  domain: z.string(),
  githubRepo: z.string().url().optional(),
  resources: z.array(z.string().url()).optional(),
})

router.post('/', requireRole('scrum_master', 'tech_director'), async (req, res, next) => {
  try {
    const body = createTaskSchema.parse(req.body)
    const rows = body.assigneeIds.map((assigneeId) => ({
      title: body.title,
      description: body.description,
      priority: body.priority,
      difficulty: body.difficulty,
      deadline: body.deadline,
      estimated_hours: body.estimatedHours,
      assignee_id: assigneeId,
      domain: body.domain,
      github_repo: body.githubRepo ?? null,
      resources: body.resources ?? [],
      status: 'not_started',
      assigned_date: new Date().toISOString().slice(0, 10),
      created_by: req.user.id,
    }))
    const { data, error } = await supabaseAdmin.from('tasks').insert(rows).select()
    if (error) throw error
    res.status(201).json({ tasks: data })
  } catch (err) {
    next(err)
  }
})

const reviewSchema = z.object({
  decision: z.enum(['approved', 'changes_requested', 'rejected']),
  comments: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
})

router.post('/:taskId/review', requireRole('scrum_master', 'tech_director'), async (req, res, next) => {
  try {
    const body = reviewSchema.parse(req.body)
    const { taskId } = req.params

    const { error: reviewError } = await supabaseAdmin.from('reviews').insert({
      task_id: taskId,
      reviewer_id: req.user.id,
      decision: body.decision,
      comments: body.comments ?? null,
      rating: body.rating ?? null,
    })
    if (reviewError) throw reviewError

    const nextStatus = body.decision === 'approved' ? 'approved' : 'changes_requested'
    const { data, error } = await supabaseAdmin
      .from('tasks')
      .update({ status: nextStatus })
      .eq('id', taskId)
      .select()
      .single()
    if (error) throw error

    res.json({ task: data })
  } catch (err) {
    next(err)
  }
})

export default router
