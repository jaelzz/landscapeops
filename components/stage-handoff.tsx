'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, ClipboardList, FileCheck2 } from 'lucide-react'

export type ApprovedVersion = { id: string; label: string }
type Submission = { versions: ApprovedVersion[]; materials: string; issues: string; notes: string }
type HistoryEntry = { action: string; actor: string; time: string; comment?: string; submission?: Submission }
export type StageHandoffData = { status: '草稿' | '待后期接收' | '待补充' | '待项目经理确认' | '已完成'; versions: ApprovedVersion[]; materials: string; issues: string; notes: string; history: HistoryEntry[] }
export const emptyStageHandoff = (): StageHandoffData => ({ status: '草稿', versions: [], materials: '', issues: '', notes: '', history: [] })

const input = 'mt-2 w-full rounded-md border border-border bg-card px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary disabled:bg-background disabled:text-muted-foreground'
const button = 'inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted'
const primary = 'inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90'

export function StageHandoff({ projectName, role, archived, data, approvedVersions, onChange, onConfirm }: {
  projectName: string
  role: string
  archived?: boolean
  data: StageHandoffData
  approvedVersions: ApprovedVersion[]
  onChange: (next: StageHandoffData) => void
  onConfirm: (next: StageHandoffData) => void
}) {
  const [feedback, setFeedback] = useState('')
  const [error, setError] = useState('')
  const canEdit = !archived && role === '前期组长' && (data.status === '草稿' || data.status === '待补充')
  const canReceive = !archived && role === '后期负责人' && data.status === '待后期接收'
  const canConfirm = !archived && role === '项目经理' && data.status === '待项目经理确认'
  const latestReturn = [...data.history].reverse().find(entry => entry.action === '退回补充')
  const record = (action: string, actor: string, comment?: string, submission?: Submission): HistoryEntry => ({ action, actor, comment, submission, time: new Date().toLocaleString('zh-CN') })
  const submit = () => {
    if (!canEdit) return
    if (!data.versions.length) { setError('请至少选择一个已通过审核的成果版本。'); return }
    if (!data.versions.every(version => approvedVersions.some(item => item.id === version.id))) { setError('所选成果版本已不可用，请重新确认。'); return }
    if (!data.notes.trim()) { setError('请填写交接说明。'); return }
    const submission = { versions: data.versions.map(version => ({...version})), materials: data.materials, issues: data.issues, notes: data.notes }
    onChange({ ...data, status: '待后期接收', history: [...data.history, record(data.status === '待补充' ? '补充后重新提交' : '提交交接', '前期组长 陈嘉', undefined, submission)] }); setError('')
  }
  const returnForChanges = () => {
    if (!canReceive) return
    if (!feedback.trim()) { setError('请填写退回原因，便于前期组长补充。'); return }
    onChange({ ...data, status: '待补充', history: [...data.history, record('退回补充', '后期负责人 沈言', feedback.trim())] }); setFeedback(''); setError('')
  }
  const receive = () => {
    if (!canReceive) return
    onChange({ ...data, status: '待项目经理确认', history: [...data.history, record('确认资料足以接手', '后期负责人 沈言', feedback.trim() || undefined)] }); setFeedback(''); setError('')
  }
  const confirm = () => {
    if (!canConfirm) return
    onConfirm({ ...data, status: '已完成', history: [...data.history, record('确认进入后期', '项目经理 周明远')] }); setError('')
  }
  return <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
    <div className="flex min-w-0 flex-col gap-5">
      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex items-center gap-2 text-xs font-medium text-primary"><ClipboardList size={15}/> 阶段交接包</div><h2 className="mt-3 text-lg font-semibold">{projectName}</h2><p className="mt-1 text-xs text-muted-foreground">前期组长 陈嘉 · 后期负责人 沈言 · 项目经理 周明远</p></div><span className="rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-primary">{data.status}</span></div>
        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-lg bg-background p-3 text-xs leading-5 text-muted-foreground"><span className="font-semibold text-foreground">交接流程</span><span>前期提交</span><ArrowRight size={13}/><span>后期接收</span><ArrowRight size={13}/><span>项目经理确认</span></div>
        {data.status === '待补充' && latestReturn && <div className="mt-5 rounded-lg border border-border bg-background p-4"><p className="text-sm font-semibold">后期负责人要求补充</p><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">{latestReturn.comment}</p></div>}
        {data.status === '已完成' && <div className="mt-5 flex gap-2 rounded-lg bg-secondary p-4 text-sm text-primary"><CheckCircle2 size={17} className="shrink-0"/><span>交接已完成，项目已进入后期。前期资料与交接记录继续保留。</span></div>}
        <div className="mt-6 flex items-center justify-between gap-3"><h3 className="text-sm font-semibold">确认的成果版本</h3><span className="text-xs text-muted-foreground">{canEdit ? '请选择已通过审核的版本' : '已选择的版本'}</span></div>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">交接引用具体版本，后续产生新版本不会自动替换。</p>
        <div className="mt-3 flex flex-col gap-2">{canEdit ? approvedVersions.length ? approvedVersions.map(version => <label key={version.id} className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm"><input type="checkbox" checked={data.versions.some(item => item.id === version.id)} onChange={e => onChange({ ...data, versions: e.target.checked ? [...data.versions, version] : data.versions.filter(item => item.id !== version.id) })}/><FileCheck2 size={16} className="text-primary"/><span className="flex-1">{version.label}</span><span className="text-xs text-primary">已通过</span></label>) : <p className="rounded-lg bg-background p-4 text-xs leading-5 text-muted-foreground">此项目暂无已通过审核的成果版本。请先在“成果与评审”中完成审核。</p> : data.versions.length ? data.versions.map(version => <div key={version.id} className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm"><FileCheck2 size={16} className="text-primary"/><span>{version.label}</span><span className="ml-auto text-xs text-primary">已确认</span></div>) : <p className="rounded-lg bg-background p-4 text-xs text-muted-foreground">尚未选择成果版本。</p>}</div>
        <div className="mt-6 flex flex-col gap-4"><label className="text-xs font-medium">材料清单及相关资料<textarea disabled={!canEdit} value={data.materials} onChange={e => onChange({ ...data, materials: e.target.value })} placeholder="填写材料清单、相关资料及位置" className={`${input} min-h-20 resize-y`}/></label><label className="text-xs font-medium">未解决事项<textarea disabled={!canEdit} value={data.issues} onChange={e => onChange({ ...data, issues: e.target.value })} placeholder="填写待后期跟进的问题；没有可填写无" className={`${input} min-h-20 resize-y`}/></label><label className="text-xs font-medium">交接说明 <span className="text-destructive">*</span><textarea disabled={!canEdit} value={data.notes} onChange={e => onChange({ ...data, notes: e.target.value })} placeholder="说明设计意图、交接重点和注意事项" className={`${input} min-h-24 resize-y`}/></label></div>
        {canEdit && <button type="button" onClick={submit} className={`${primary} mt-5`}>{data.status === '待补充' ? '补充后重新提交' : '提交后期接收'} <ArrowRight size={15}/></button>}
        {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
      </section>
      {canReceive && <section className="rounded-xl border border-border bg-card p-5 md:p-6"><h3 className="text-sm font-semibold">后期负责人处理</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">请核对交接包是否足以接手；若资料不足，请填写原因并退回。</p><label className="mt-4 block text-xs font-medium">接收意见 / 退回原因<textarea value={feedback} onChange={e => setFeedback(e.target.value)} placeholder="填写接收意见，退回时必填" className={`${input} min-h-20 resize-y`}/></label><div className="mt-4 flex flex-wrap gap-2"><button type="button" className={primary} onClick={receive}>确认资料足以接手</button><button type="button" className={button} onClick={returnForChanges}>退回补充</button></div></section>}
      {canConfirm && <section className="rounded-xl border border-border bg-card p-5 md:p-6"><h3 className="text-sm font-semibold">项目经理阶段确认</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">后期负责人已确认接收。确认后项目阶段更新为后期设计，前期资料和历史交接版本保留。</p><button type="button" className={`${primary} mt-4`} onClick={confirm}>确认进入后期</button></section>}
    </div>
    <aside className="rounded-xl border border-border bg-card p-5"><h3 className="text-sm font-semibold">交接记录</h3><p className="mt-1 text-xs text-muted-foreground">按时间保留处理人、意见及提交快照</p><ol className="mt-5 flex flex-col gap-5">{data.history.length ? data.history.map((entry, i) => <li key={i} className="flex gap-3 text-xs leading-5"><span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"/><div className="min-w-0"><p className="font-semibold">{entry.action}</p><p className="mt-1 text-muted-foreground">{entry.actor} · {entry.time}</p>{entry.comment && <p className="mt-2 whitespace-pre-wrap text-muted-foreground">{entry.comment}</p>}{entry.submission && <details className="mt-2"><summary className="cursor-pointer font-medium text-primary">查看提交快照</summary><div className="mt-2 flex flex-col gap-2 rounded-md bg-background p-3 text-muted-foreground"><p>成果：{entry.submission.versions.map(v => v.label).join('、')}</p><p className="whitespace-pre-wrap">材料：{entry.submission.materials || '未填写'}</p><p className="whitespace-pre-wrap">未解决事项：{entry.submission.issues || '未填写'}</p><p className="whitespace-pre-wrap">说明：{entry.submission.notes}</p></div></details>}</div></li>) : <li className="text-xs leading-5 text-muted-foreground">尚未提交交接，由前期组长准备资料。</li>}</ol><p className="mt-6 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">演示数据仅在当前页面会话中保留，刷新后重置。</p></aside>
  </div>
}
