export const DEMO_SESSION_KEY = 'landscapeops.demo-session.v1'
export type DemoSession = { actorId: string; email: string }
export function createDemoSession(email: string, actorId: string, validActorIds: string[]): DemoSession {
  const normalized = email.trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) throw new Error('请输入有效的邮箱地址。')
  if (!validActorIds.includes(actorId)) throw new Error('请选择有效的登录角色和成员。')
  // Demo identity only: no password or credential is accepted or persisted here.
  return { actorId, email: normalized }
}
export function readDemoSession(raw: string | null, validActorIds: string[]): DemoSession | null {
  if (!raw) return null
  try {
    const data = JSON.parse(raw)
    if (!data || typeof data.email !== 'string' || typeof data.actorId !== 'string') return null
    return createDemoSession(data.email, data.actorId, validActorIds)
  } catch { return null }
}
