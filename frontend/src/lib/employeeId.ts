/**
 * Employee ID generation: TEN/DOMAIN_SHORT/0001
 *
 * Rules enforced here (mirrored server-side — see backend/routes/interns.js —
 * the frontend must never be the source of truth for uniqueness):
 * - Always unique
 * - Never duplicated
 * - Immutable once assigned
 * - Auto-increments independently per domain
 *
 * In production this sequence lives in Postgres (see backend/db/schema.sql,
 * table `employee_id_sequences`, one row per domain with a locked increment).
 * This client-side helper is only used for mock-data preview and for
 * client-side formatting/validation.
 */

export const DOMAIN_SHORT_CODES: Record<string, string> = {
  'Java Development': 'JAVA',
  'Full Stack Development': 'FSD',
  'UI/UX Design': 'UIUX',
  Python: 'PY',
  'AI/ML': 'AI',
  'Data Science': 'DS',
  'Cyber Security': 'CYBER',
  DevOps: 'DEVOPS',
  'Digital Marketing': 'DM',
  'Graphic Design': 'GD',
  'Video Editing': 'VE',
  'Content Writing': 'CW',
}

export function formatEmployeeId(domainShort: string, sequence: number): string {
  const padded = String(sequence).padStart(4, '0')
  return `TEN/${domainShort}/${padded}`
}

export function isValidEmployeeId(id: string): boolean {
  return /^TEN\/[A-Z]+\/\d{4}$/.test(id)
}
