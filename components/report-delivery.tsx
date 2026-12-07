'use client'

import { useState } from 'react'
import { Download, FileText, Plus, Trash2 } from 'lucide-react'
import type { Task } from './result-review'

type SelectedVersion = { id: string; label: string; taskId: number; number: number }
type Submission = { number: number; versions: SelectedVersion[]; files: File[]; submittedBy: string; submittedAt: string; decision?: '已通过' | '已退回'; reviewer?: string; reviewedAt?: string; comment?: string }
export type Report = { id: string; name: string; round: string; plannedDate: string; meeting: string; owner: string; reviewer: string; status: '制作中' | '待审核' | '待修改' | '待汇报' | '已汇报'; selected: string[]; files: File[]; submissions: Submission[]; actualDate?: string; feedback?: string; feedbackFiles?: File[] }

const button = 'inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium text-foreground hover:bg-muted'
const primary = 'inline-flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90'
const field = 'mt-2 w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-primary'
const label = 'block text-xs font-medium text-foreground'
const now = () => new Date().toLocaleString('zh-CN')

function download(file: File) {
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function FileList({ files, remove }: { files: File[]; remove?: (index: number) => void }) {
  return <div className="mt-3 flex flex-col gap-2">{files.map((file, index) => <div key={`${file.name}-${index}`} className="flex items-center gap-2 rounded-md bg-background px-3 py-2 text-xs"><FileText size={15} className="shrink-0 text-primary"/><span className="min-w-0 flex-1 break-all">{file.name}</span>{remove ? <button type="button" aria-label={`移除 ${file.name}`} onClick={() => remove(index)}><Trash2 size={15}/></button> : <button type="button" aria-label={`下载 ${file.name}`} onClick={() => download(file)} className="text-primary"><Download size={15}/></button>}</div>)}</div>
}

export function ReportDelivery({ projectName, role, actor, archived, reports, tasks, initialReportId, onChange, onCreateTask }: { projectName: string; role: string; actor: string; archived?: boolean; reports: Report[]; tasks: Task[]; initialReportId?: string | null; onChange: (reports: Report[]) => void; onCreateTask: (name: string, owner: string, reviewer: string, date: string, reportId: string) => void }) {
  const [creating, setCreating] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(initialReportId ?? null)
  const [name, setName] = useState('概念方案汇报')
  const [round, setRound] = useState('第一轮')
  const [plannedDate, setPlannedDate] = useState('')
  const [meeting, setMeeting] = useState('')
  const [owner, setOwner] = useState('林予安')
  const [comment, setComment] = useState('')
  const [actualDate, setActualDate] = useState('')
  const [feedback, setFeedback] = useState('')
  const [feedbackFiles, setFeedbackFiles] = useState<File[]>([])
  const [editingFeedback, setEditingFeedback] = useState(false)
  const [error, setError] = useState('')
  const report = reports.find(item => item.id === activeId) ?? reports[0]
  const approved: SelectedVersion[] = tasks.filter(task => task.project === projectName).flatMap(task => task.versions.filter(version => version.status === '已通过').map(version => ({ id: `${task.id}-V${version.number}`, label: `${task.name} V${version.number}`, taskId: task.id, number: version.number })))
  const canCreate = !archived && role === '前期组长'
  const canEdit = !!report && !archived && role === '设计师' && actor === report.owner && (report.status === '制作中' || report.status === '待修改')
  const canReview = !!report && !archived && role === '前期组长' && actor === report.reviewer && report.status === '待审核'
  const canManageFeedback = !!report && !archived && ((role === '设计师' && actor === report.owner) || (role === '前期组长' && actor === report.reviewer))
  const canRegister = !!report && canManageFeedback && (report.status === '待汇报' || (report.status === '已汇报' && editingFeedback))
  const update = (next: Report) => { onChange(reports.map(item => item.id === next.id ? next : item)); setError('') }
  const addFiles = (current: File[], incoming: File[], save: (files: File[]) => void) => {
    if (current.length + incoming.length > 10 || incoming.some(file => file.size > 20 * 1024 * 1024)) { setError('最多添加 10 个附件，单个文件不超过 20 MB。'); return }
    save([...current, ...incoming]); setError('')
  }
  const create = () => {
    if (!canCreate || !name.trim() || !round.trim() || !plannedDate || !owner.trim()) { setError('请填写汇报名称、轮次、计划日期和整合负责人。'); return }
    const next: Report = { id: crypto.randomUUID(), name: name.trim(), round: round.trim(), plannedDate, meeting: meeting.trim(), owner: owner.trim(), reviewer: actor, status: '制作中', selected: [], files: [], submissions: [] }
    onChange([...reports, next]); onCreateTask(`${next.name}（${next.round}）文本整合`, next.owner, actor, next.plannedDate, next.id); setActiveId(next.id); setCreating(false); setError('')
  }
  const submit = () => {
    if (!report || !canEdit) return
    const versions = report.selected.map(id => approved.find(version => version.id === id)).filter((version): version is SelectedVersion => !!version)
    if (!versions.length || versions.length !== report.selected.length) { setError('请选择至少一个已通过的成果版本。'); return }
    if (!report.files.length) { setError('请先上传本轮汇报文本。'); return }
    const submission: Submission = { number: report.submissions.length + 1, versions, files: [...report.files], submittedBy: actor, submittedAt: now() }
    update({ ...report, status: '待审核', submissions: [...report.submissions, submission] })
  }
  const review = (decision: '已通过' | '已退回') => {
    if (!report || !canReview) return
    if (decision === '已退回' && !comment.trim()) { setError('退回时请填写审核意见。'); return }
    update({ ...report, status: decision === '已通过' ? '待汇报' : '待修改', submissions: report.submissions.map((submission, index) => index === report.submissions.length - 1 ? { ...submission, decision, reviewer: actor, reviewedAt: now(), comment: comment.trim() } : submission) }); setComment('')
  }
  const register = () => {
    if (!report || !canRegister) return
    if (!actualDate || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(actualDate) || Number.isNaN(new Date(actualDate).getTime())) { setError('请填写有效的实际汇报时间。'); return }
    update({ ...report, status: '已汇报', actualDate, feedback: feedback.trim(), feedbackFiles: [...feedbackFiles] }); setFeedbackFiles([]); setFeedback(''); setActualDate(''); setEditingFeedback(false)
  }
  return <div className="flex flex-col gap-4">
    <section className="rounded-xl border border-border bg-card p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-[15px] font-semibold">汇报交付</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">按轮次组织成果、文本、审核与汇报反馈。演示数据和附件仅保留在当前页面会话。</p></div>{canCreate && <button type="button" className={primary} onClick={() => { setCreating(!creating); setError('') }}><Plus size={15}/>{creating ? '取消创建' : '新建汇报轮次'}</button>}</div>
      {creating && <form className="mt-5 rounded-lg border border-border p-4" onSubmit={e => { e.preventDefault(); create() }}><h3 className="text-sm font-semibold">创建文本整合任务</h3><div className="mt-4 grid gap-4 sm:grid-cols-2"><label className={label}>汇报名称 *<input required value={name} onChange={e => setName(e.target.value)} className={field}/></label><label className={label}>汇报轮次 *<input required value={round} onChange={e => setRound(e.target.value)} className={field}/></label><label className={label}>计划日期 *<input required type="date" value={plannedDate} onChange={e => setPlannedDate(e.target.value)} className={field}/></label><label className={label}>关联会议<input value={meeting} onChange={e => setMeeting(e.target.value)} placeholder="例如：甲方概念方案会" className={field}/></label><label className={label}>文本整合负责人 *<select required value={owner} onChange={e => setOwner(e.target.value)} className={field}><option value="林予安">林予安（设计师演示角色）</option></select></label></div><p className="mt-3 text-xs leading-5 text-muted-foreground">创建后同步生成设计任务；演示中可切换至对应负责人处理。</p><button className={`${primary} mt-4`} type="submit">创建汇报与整合任务</button></form>}
      {reports.length ? <div className="mt-5 flex flex-wrap gap-2">{reports.map(item => <button type="button" key={item.id} onClick={() => { setActiveId(item.id); setComment(''); setActualDate(''); setFeedback(''); setFeedbackFiles([]); setEditingFeedback(false); setError('') }} className={`${button} ${report?.id === item.id ? 'border-primary bg-secondary text-primary' : ''}`}>{item.name} · {item.round}<span className="text-xs">{item.status}</span></button>)}</div> : !creating && <p className="mt-5 rounded-lg bg-background p-4 text-xs leading-5 text-muted-foreground">暂无汇报轮次。请由前期组长创建汇报和文本整合任务。</p>}
    </section>
    {report && <><section className="rounded-xl border border-border bg-card p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-sm font-semibold">{report.name} · {report.round}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">计划 {report.plannedDate} · 会议 {report.meeting || '未关联'} · 整合 {report.owner} · 审核 {report.reviewer}</p></div><span className="rounded bg-secondary px-2 py-1 text-xs font-medium text-primary">{report.status}</span></div>
      <div className="mt-5"><h4 className="text-sm font-semibold">本轮成果清单</h4><p className="mt-1 text-xs leading-5 text-muted-foreground">只能选择已审核通过的版本；提交后记录锁定，新版本不会自动替换。</p>{canEdit ? <div className="mt-3 flex flex-col gap-2">{approved.length ? approved.map(version => <label key={version.id} className="flex items-center gap-2 rounded-lg border border-border p-3 text-xs"><input type="checkbox" checked={report.selected.includes(version.id)} onChange={e => update({ ...report, selected: e.target.checked ? [...report.selected, version.id] : report.selected.filter(id => id !== version.id) })}/><span>{version.label}</span>{report.selected.includes(version.id) && (tasks.find(task => task.id === version.taskId)?.versions.at(-1)?.number ?? version.number) > version.number && <span className="text-muted-foreground">已有新版本，未自动替换</span>}<span className="ml-auto text-primary">已通过</span></label>) : <p className="rounded-lg bg-background p-4 text-xs text-muted-foreground">暂无已通过的成果版本。</p>}</div> : <div className="mt-3 flex flex-col gap-2">{(report.submissions.at(-1)?.versions ?? []).map(version => { const latest = tasks.find(task => task.id === version.taskId)?.versions.at(-1); return <div key={version.id} className="rounded-lg border border-border p-3 text-xs">{version.label}{latest && latest.number > version.number && <span className="ml-2 text-primary">有新版本 V{latest.number}（{latest.status}），未自动替换</span>}</div> })}{!report.submissions.length && <p className="text-xs text-muted-foreground">尚未提交成果清单。</p>}</div>}</div>
      {canEdit && <div className="mt-5"><label className={label}>上传汇报文本 *<input type="file" multiple className={`${field} file:mr-3 file:rounded file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-primary`} onChange={e => { addFiles(report.files, Array.from(e.target.files ?? []), files => update({ ...report, files })); e.target.value = '' }}/></label><FileList files={report.files} remove={index => update({ ...report, files: report.files.filter((_, i) => i !== index) })}/><button type="button" className={`${primary} mt-4`} onClick={submit}>提交汇报审核</button></div>}
      {canReview && <div className="mt-5 rounded-lg border border-border p-4"><h4 className="text-sm font-semibold">组长审核</h4><label className={`${label} mt-3`}>审核意见<textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="填写审核意见；退回时必填" className={`${field} min-h-20 resize-y`}/></label><div className="mt-4 flex flex-wrap gap-2"><button type="button" className={primary} onClick={() => review('已通过')}>审核通过</button><button type="button" className={button} onClick={() => review('已退回')}>退回修改</button></div></div>}
      {canRegister && <div className="mt-5 rounded-lg border border-border p-4"><h4 className="text-sm font-semibold">登记实际汇报</h4><div className="mt-4 grid gap-4 sm:grid-cols-2"><label className={label}>实际汇报时间 *<input type="datetime-local" value={actualDate} onChange={e => setActualDate(e.target.value)} className={field}/></label><label className={label}>反馈资料<input type="file" multiple className={`${field} file:mr-3 file:rounded file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-primary`} onChange={e => { addFiles(feedbackFiles, Array.from(e.target.files ?? []), setFeedbackFiles); e.target.value = '' }}/></label></div><FileList files={feedbackFiles} remove={index => setFeedbackFiles(feedbackFiles.filter((_, i) => i !== index))}/><label className={`${label} mt-4`}>汇报反馈<textarea value={feedback} onChange={e => setFeedback(e.target.value)} placeholder="记录客户意见与后续事项" className={`${field} min-h-20 resize-y`}/></label><button type="button" className={`${primary} mt-4`} onClick={register}>保存汇报记录</button></div>}
      {report.status === '已汇报' && !editingFeedback && <div className="mt-5 rounded-lg bg-background p-4 text-xs leading-5"><p className="font-semibold">实际汇报：{report.actualDate?.replace('T', ' ')}</p><p className="mt-2 whitespace-pre-wrap text-muted-foreground">反馈：{report.feedback || '未填写'}</p><FileList files={report.feedbackFiles ?? []}/>{canManageFeedback && <button type="button" className={`${button} mt-3`} onClick={() => { setActualDate(report.actualDate ?? ''); setFeedback(report.feedback ?? ''); setFeedbackFiles([...(report.feedbackFiles ?? [])]); setEditingFeedback(true) }}>补充反馈资料</button>}</div>}
      {!canEdit && !canReview && !canRegister && <p className="mt-4 text-xs leading-5 text-muted-foreground">{archived ? '项目已归档，仅可查看历史记录。' : '由指定整合负责人提交，指定组长审核；通过后由双方登记实际汇报。'}</p>}
    </section>
    <section className="rounded-xl border border-border bg-card p-5"><h3 className="text-sm font-semibold">提交与审核记录</h3>{report.submissions.length ? <div className="mt-4 flex flex-col gap-3">{[...report.submissions].reverse().map(submission => <div key={submission.number} className="rounded-lg border border-border p-4 text-xs leading-5"><div className="flex flex-wrap justify-between gap-2"><span className="font-semibold">汇报文本 V{submission.number} · {submission.decision || '待审核'}</span><span className="text-muted-foreground">{submission.submittedBy} · {submission.submittedAt}</span></div><p className="mt-2 text-muted-foreground">成果：{submission.versions.map(version => version.label).join('、')}</p><FileList files={submission.files}/>{submission.decision && <p className="mt-3 whitespace-pre-wrap text-muted-foreground">{submission.reviewer} · {submission.reviewedAt} · {submission.decision}：{submission.comment || '无审核意见'}</p>}</div>)}</div> : <p className="mt-4 text-xs text-muted-foreground">尚无提交记录。</p>}</section></>}
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </div>
}
