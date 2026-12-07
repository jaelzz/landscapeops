'use client'

import { createContext, useContext, useEffect, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import { applyCommand, initialState, migrateState, type Command, type Member, type Meeting, type OpsState, type Project, type Request, type Team, type WorkTask } from '@/lib/operations'
import { createDemoSession, DEMO_SESSION_KEY, readDemoSession, type DemoSession } from '@/lib/demo-session'

export type OpsDialog = {type:'deletePerson';id:string} | {type:'flow';projectId:string;removeId?:string} | {type:'newScheduledProject';teamId?:string} | { type: 'projectMembers'; projectId: string } | { type: 'personForm'; id?: string } | { type: 'projectPlan'; projectId: string } | { type: 'meeting'; id: string } | { type: 'newMeeting'; projectId?: string; kind?: Meeting['kind']; editId?: string; stageId?: string; nodeId?: string } | { type: 'stage'; projectId: string; stageId: string } | { type: 'request'; projectId: string; kind: Request['kind'] } | { type: 'reviewRequest'; id: string } | { type: 'person'; id: string } | null
type OpsContextValue = { state: OpsState; actors: Member[]; members: Member[]; teams: Team[]; person: (id: string) => Member | undefined; teamName: (id: string) => string; setTasks: Dispatch<SetStateAction<WorkTask[]>>; actor: Member; session: DemoSession | null; signIn: (email: string, actorId: string) => void; signOut: () => void; dialog: OpsDialog; setDialog: (dialog: OpsDialog) => void; send: (c: Command) => boolean; setProjects: Dispatch<SetStateAction<Project[]>>; saveMessage: string; toast: string; setToast: (text: string) => void; ready: boolean }
const OpsContext = createContext<OpsContextValue | null>(null)
const STORAGE_KEY = 'landscapeops.workspace.v4'
export function OperationsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<OpsState>(initialState)
  const current = useRef(state)
  const [ready, setReady] = useState(false)
  const [loadFailed,setLoadFailed] = useState(false)
  const [saveMessage, setSaveMessage] = useState('正在加载本地数据')
  const [toast, setToast] = useState('')
  const [session, setSession] = useState<DemoSession | null>(null)
  const [dialog, setDialog] = useState<OpsDialog>(null)
  const actors = state.people.filter(m => m.active !== false)
  const members = actors.filter(m => m.teamId)
  const teams = state.teams.filter(t => t.active !== false)
  const person = (id: string) => state.people.find(m => m.id === id)
  const teamName = (id: string) => state.teams.find(t => t.id === id)?.name || (id || '未分组')
  const actor = actors.find(a => a.id === session?.actorId) || actors[0]
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('landscapeops.workspace.v3')
      if (raw) {
        const saved = migrateState(JSON.parse(raw))
        current.current = saved; setState(saved)
      }
    } catch { setLoadFailed(true); setToast('本地数据无法读取，已保留原始记录。请先恢复数据后再操作。') }
    try { setSession(readDemoSession(sessionStorage.getItem(DEMO_SESSION_KEY), current.current.people.filter(a => a.active !== false).map(a => a.id))) }
    catch { /* Session storage may be disabled; a fresh login still works in memory. */ }
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready || loadFailed) return
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); setSaveMessage('已保存到当前浏览器') }
    catch { setSaveMessage('保存失败，请保留当前页面'); setToast('浏览器未能保存数据，刷新可能丢失本次修改。') }
  }, [state, ready, loadFailed])
  function save(next: OpsState) { current.current = next; setState(next) }
  function signIn(email: string, actorId: string) {
    if (!ready) throw new Error('工作空间正在加载，请稍后重试。')
    const next = createDemoSession(email, actorId, actors.map(a => a.id))
    try { sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(next)) }
    catch { /* Keep the demo usable without browser storage. */ }
    setDialog(null); setToast(''); setSession(next)
  }
  function signOut() {
    try { sessionStorage.removeItem(DEMO_SESSION_KEY) } catch { /* In-memory sign-out still closes the workspace. */ }
    setSession(null); setDialog(null); setToast('')
  }
  function send(c: Command) {
    if (loadFailed) { setToast('本地数据读取失败，原始记录已保留，暂不能保存修改。'); return false }
    if (!ready || !session) { setToast('请先登录工作空间。'); return false }
    try { save(applyCommand(current.current, actor, c)); setToast('已更新，相关页面已同步。'); return true }
    catch (error) { setToast(error instanceof Error ? error.message : '操作未完成。'); return false }
  }
  const setProjects: Dispatch<SetStateAction<Project[]>> = (value) => {
    if (!session || !ready || loadFailed) return
    save({ ...current.current, projects: typeof value === 'function' ? value(current.current.projects) : value })
  }
  const setTasks: Dispatch<SetStateAction<WorkTask[]>> = value => { send({type:'tasks', tasks: typeof value === 'function' ? value(current.current.tasks) : value}) }
  return <OpsContext.Provider value={{ actors, members, teams, person, teamName, setTasks, state, actor, session, signIn, signOut, dialog, setDialog, send, setProjects, saveMessage, toast, setToast, ready }}>{children}</OpsContext.Provider>
}
export function useOperations() { const value = useContext(OpsContext); if (!value) throw new Error('OperationsProvider is required'); return value }
