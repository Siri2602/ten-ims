export type Role = 'intern' | 'scrum_master' | 'tech_director' | 'hr_admin'

export interface User {
  id: string
  employeeId: string
  name: string
  email: string
  role: Role
  domain: string
  scrumMaster?: string
  avatarUrl?: string
  joiningDate: string
}

export type TaskStatus =
  | 'not_started'
  | 'in_progress'
  | 'submitted'
  | 'changes_requested'
  | 'approved'
  | 'completed'

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface Task {
  id: string
  title: string
  description: string
  priority: TaskPriority
  difficulty: 'easy' | 'medium' | 'hard'
  assignedDate: string
  deadline: string
  estimatedHours: number
  status: TaskStatus
  assigneeId: string
  domain: string
}

export type AttendanceStatus = 'present' | 'absent' | 'leave' | 'late' | 'half_day'

export interface AttendanceRecord {
  date: string
  status: AttendanceStatus
  internId: string
}

export interface Notification {
  id: string
  title: string
  body: string
  type: 'task' | 'attendance' | 'announcement' | 'review' | 'meeting'
  createdAt: string
  read: boolean
}
