import { User, Task, AttendanceRecord, Notification } from './types'

export const DEMO_USERS: (User & { password: string })[] = [
  {
    id: 'u-intern-1',
    employeeId: 'TEN/FSD/0012',
    name: 'Aanya Rao',
    email: 'intern@ten.dev',
    password: 'demo1234',
    role: 'intern',
    domain: 'Full Stack Development',
    scrumMaster: 'Rohan Mehta',
    joiningDate: '2026-04-01',
  },
  {
    id: 'u-sm-1',
    employeeId: 'TEN/FSD/0002',
    name: 'Rohan Mehta',
    email: 'scrummaster@ten.dev',
    password: 'demo1234',
    role: 'scrum_master',
    domain: 'Full Stack Development',
    joiningDate: '2025-01-15',
  },
  {
    id: 'u-td-1',
    employeeId: 'TEN/CORE/0001',
    name: 'Meera Nair',
    email: 'director@ten.dev',
    password: 'demo1234',
    role: 'tech_director',
    domain: 'Organization',
    joiningDate: '2024-06-01',
  },
  {
    id: 'u-hr-1',
    employeeId: 'TEN/CORE/0002',
    name: 'Kabir Sen',
    email: 'hr@ten.dev',
    password: 'demo1234',
    role: 'hr_admin',
    domain: 'Organization',
    joiningDate: '2024-06-01',
  },
]

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Build responsive navbar component',
    description: 'Implement a responsive, accessible navbar with mobile drawer using Tailwind.',
    priority: 'high',
    difficulty: 'medium',
    assignedDate: '2026-06-28',
    deadline: '2026-07-05',
    estimatedHours: 6,
    status: 'in_progress',
    assigneeId: 'u-intern-1',
    domain: 'Full Stack Development',
  },
  {
    id: 't2',
    title: 'Connect auth form to Supabase',
    description: 'Wire the login form to Supabase Auth and handle error states.',
    priority: 'urgent',
    difficulty: 'hard',
    assignedDate: '2026-06-20',
    deadline: '2026-06-27',
    estimatedHours: 8,
    status: 'submitted',
    assigneeId: 'u-intern-1',
    domain: 'Full Stack Development',
  },
  {
    id: 't3',
    title: 'Deploy static build to Vercel',
    description: 'Set up CI deploy pipeline for the frontend build.',
    priority: 'medium',
    difficulty: 'easy',
    assignedDate: '2026-06-10',
    deadline: '2026-06-15',
    estimatedHours: 3,
    status: 'completed',
    assigneeId: 'u-intern-1',
    domain: 'Full Stack Development',
  },
  {
    id: 't4',
    title: 'Fix table pagination bug',
    description: 'Pagination resets to page 1 on filter change unexpectedly.',
    priority: 'low',
    difficulty: 'easy',
    assignedDate: '2026-07-01',
    deadline: '2026-07-08',
    estimatedHours: 2,
    status: 'not_started',
    assigneeId: 'u-intern-1',
    domain: 'Full Stack Development',
  },
]

export const MOCK_ATTENDANCE: AttendanceRecord[] = Array.from({ length: 14 }).map((_, i) => {
  const d = new Date('2026-07-03')
  d.setDate(d.getDate() - i)
  const statuses: AttendanceRecord['status'][] = ['present', 'present', 'present', 'late', 'present', 'absent', 'present']
  return {
    date: d.toISOString().slice(0, 10),
    status: statuses[i % statuses.length],
    internId: 'u-intern-1',
  }
})

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'Task approved',
    body: '"Deploy static build to Vercel" was approved by Rohan Mehta.',
    type: 'review',
    createdAt: '2026-07-02T10:12:00Z',
    read: false,
  },
  {
    id: 'n2',
    title: 'Deadline approaching',
    body: '"Build responsive navbar component" is due in 2 days.',
    type: 'task',
    createdAt: '2026-07-02T08:00:00Z',
    read: false,
  },
  {
    id: 'n3',
    title: 'New announcement',
    body: 'All-hands sprint review moved to Friday 5 PM.',
    type: 'announcement',
    createdAt: '2026-07-01T14:30:00Z',
    read: true,
  },
]

export const MOCK_ORG_STATS = {
  totalInterns: 184,
  totalScrumMasters: 14,
  totalDomains: 12,
  totalTasks: 1032,
  completedTasks: 741,
  pendingTasks: 291,
  attendancePercent: 91,
  activeUsers: 162,
}

export const MOCK_DOMAIN_DISTRIBUTION = [
  { domain: 'Full Stack', interns: 34 },
  { domain: 'Java', interns: 22 },
  { domain: 'UI/UX', interns: 19 },
  { domain: 'Python', interns: 27 },
  { domain: 'AI/ML', interns: 25 },
  { domain: 'Data Science', interns: 18 },
  { domain: 'Cyber Security', interns: 12 },
  { domain: 'DevOps', interns: 11 },
  { domain: 'Digital Marketing', interns: 9 },
  { domain: 'Graphic Design', interns: 7 },
]

export const MOCK_WEEKLY_PERFORMANCE = [
  { week: 'W1', completion: 62, attendance: 88 },
  { week: 'W2', completion: 68, attendance: 90 },
  { week: 'W3', completion: 71, attendance: 87 },
  { week: 'W4', completion: 75, attendance: 92 },
  { week: 'W5', completion: 79, attendance: 91 },
  { week: 'W6', completion: 83, attendance: 94 },
]

export const MOCK_LEADERBOARD = [
  { name: 'Ishaan Kapoor', domain: 'AI/ML', score: 97 },
  { name: 'Diya Bhatt', domain: 'UI/UX Design', score: 95 },
  { name: 'Aanya Rao', domain: 'Full Stack Development', score: 92 },
  { name: 'Vivaan Joshi', domain: 'Python', score: 90 },
  { name: 'Sara Iyer', domain: 'Data Science', score: 88 },
]
