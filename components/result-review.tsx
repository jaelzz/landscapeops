'use client'

import { useState } from 'react'
import { Download, FileText, Plus, Trash2 } from 'lucide-react'

export type ResultVersion = {
  number: number
  status: '草稿' | '待审核' | '已通过' | '已退回'
  description: string
  files: File[]
  submitter: string
  submittedAt?: string
  reviewer?: string
  reviewedAt?: string
  reviewComment?: string
  demo?: boolean
}
export type Task = { id: number; name: string; project: string; owner: string; reviewer: string; date: string; state: string; versions: ResultVersion[]; reportId?: string }

const secondaryButton = 'inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium text-foreground hover:bg-muted'
const primaryButton = 'inline-flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90'
const field = 'mt-2 w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-primary'

export function ResultReview({ task, role, actor, archived, references, onChange }: { task: Task; role: string; actor: string; archived?: boolean; references: Record<string, string[]>; onChange: (task: Task) => void }) {
  const [reviewComment, setReviewComment] = useState('')
  const [error, setError] = useState('')
  const latest = task.versions.at(-1)
  const canEdit = !archived && (role === '设计师' || role === '后期设计师') && actor === task.owner
  const canReview = !archived && (role === '前期组长' || role === '后期负责人') && actor === task.reviewer && latest?.status === '待审核'
  const changeDraft = (change: Partial<ResultVersion>) => {
    if (!canEdit || latest?.status !== '草稿') return
    onChange({ ...task, versions: task.versions.map(version => version.number === latest.number ? { ...version, ...change } : version) })
    setError('')
  }
  const createDraft = () => {
    if (!canEdit || latest?.status === '草稿' || latest?.status === '待审核') return
    onChange({ ...task, state: '进行中', versions: [...task.versions, { number: (latest?.number ?? 0) + 1, status: '草稿', description: '', files: [], submitter: actor }] })
    setError('')
  }
  const submit = () => {
    if (!canEdit || latest?.status !== '草稿') return
    if (!latest.files.length) { setError('请至少添加一个成果附件。'); return }
    if (!latest.description.trim()) { setError('请填写版本说明。'); return }
    const submittedAt = new Date().toLocaleString('zh-CN')
    onChange({ ...task, state: '待审核', versions: task.versions.map(version => version.number === latest.number ? { ...version, status: '待审核', description: version.description.trim(), files: [...version.files], submittedAt } : version) })
    setError('')
  }
  const review = (decision: '已通过' | '已退回') => {
    if (!canReview || !latest) return
    if (decision === '已退回' && !reviewComment.trim()) { setError('退回时请填写审核意见。'); return }
    onChange({ ...task, state: decision === '已通过' ? '已完成' : '待修改', versions: task.versions.map(version => version.number === latest.number ? { ...version, status: decision, reviewer: actor, reviewedAt: new Date().toLocaleString('zh-CN'), reviewComment: reviewComment.trim() } : version) })
    setReviewComment(''); setError('')
  }
  const download = (file: File) => {
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url; link.download = file.name; link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <div className="mt-5 flex flex-col gap-5">
    <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-sm font-semibold">{task.name}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">执行人 {task.owner} · 审核人 {task.reviewer} · 截止 {task.date}</p></div><span className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-primary">{task.state}</span></div>
    <div className="rounded-lg bg-background p-3 text-xs leading-5 text-muted-foreground">提交后本次附件组合锁定；退回或通过后修改，请新建版本。演示文件和记录仅保留在当前页面会话中。</div>
    <div className="flex items-center justify-between gap-3"><h3 className="text-sm font-semibold">成果版本与审核记录</h3>{canEdit && latest?.status !== '草稿' && latest?.status !== '待审核' && <button type="button" onClick={createDraft} className={secondaryButton}><Plus size={14}/>新建版本</button>}</div>
    {task.versions.length === 0 && <p className="rounded-lg border border-dashed border-border p-4 text-xs text-muted-foreground">暂无成果版本。由任务执行人新建版本并添加附件。</p>}
    <div className="flex flex-col gap-3">{[...task.versions].reverse().map(version => {
      const draft = canEdit && version.status === '草稿' && version.number === latest?.number
      const refs = references[`${task.id}-V${version.number}`] ?? []
      return <section key={version.number} className="rounded-lg border border-border p-4"><div className="flex flex-wrap items-center justify-between gap-2"><div className="flex items-center gap-2"><span className="font-mono text-sm font-semibold">V{version.number}</span><span className="rounded bg-background px-2 py-1 text-xs text-muted-foreground">{version.status}</span></div><span className="text-xs text-muted-foreground">{version.submittedAt ? `${version.submitter} · ${version.submittedAt}` : version.demo ? '演示历史记录' : '未提交'}</span></div>
        {draft ? <><label className="mt-4 block text-xs font-medium">版本说明 <span className="text-destructive">*</span><textarea value={version.description} onChange={e => changeDraft({ description: e.target.value })} placeholder="说明本版内容及修改要点" className={`${field} min-h-20 resize-y`}/></label><label className="mt-4 block text-xs font-medium">成果附件 <span className="text-destructive">*</span><input type="file" multiple className={`${field} file:mr-3 file:rounded file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-primary`} onChange={e => { const files = Array.from(e.target.files ?? []); if (version.files.length + files.length > 10 || files.some(file => file.size > 20 * 1024 * 1024)) { setError('每个版本最多添加 10 个附件，单个文件不超过 20 MB。'); e.target.value = ''; return } changeDraft({ files: [...version.files, ...files] }); e.target.value = '' }}/></label></> : <p className="mt-3 whitespace-pre-wrap text-xs leading-5 text-muted-foreground">版本说明：{version.description || (version.demo ? '演示历史未提供说明' : '未填写')}</p>}
        <div className="mt-3 flex flex-col gap-2">{version.files.length ? version.files.map((file, index) => <div key={`${file.name}-${index}`} className="flex items-center gap-2 rounded-md bg-background px-3 py-2 text-xs"><FileText size={14} className="shrink-0 text-primary"/><span className="min-w-0 flex-1 break-all">{file.name}</span>{draft ? <button type="button" aria-label={`移除 ${file.name}`} onClick={() => changeDraft({ files: version.files.filter((_, i) => i !== index) })}><Trash2 size={15}/></button> : <button type="button" aria-label={`下载 ${file.name}`} onClick={() => download(file)} className="text-primary"><Download size={15}/></button>}</div>) : !draft && <p className="text-xs text-muted-foreground">{version.demo ? '演示历史未提供附件。' : '无附件'}</p>}</div>
        {version.reviewedAt && <div className="mt-3 rounded-md bg-background p-3 text-xs leading-5"><p className="font-medium">{version.reviewer} · {version.status} · {version.reviewedAt}</p><p className="mt-1 whitespace-pre-wrap text-muted-foreground">{version.reviewComment || '无审核意见'}</p></div>}
        {refs.length > 0 && <p className="mt-3 text-xs leading-5 text-primary">引用：{refs.join('、')}</p>}
        {draft && <button type="button" className={`${primaryButton} mt-4`} onClick={submit}>提交审核</button>}
      </section>
    })}</div>
    {canReview && <section className="rounded-lg border border-border p-4"><h3 className="text-sm font-semibold">审核当前版本 V{latest.number}</h3><label className="mt-3 block text-xs font-medium">审核意见<textarea value={reviewComment} onChange={e => setReviewComment(e.target.value)} placeholder="填写审核意见；退回时必填" className={`${field} min-h-20 resize-y`}/></label><div className="mt-4 flex flex-wrap gap-2"><button type="button" className={primaryButton} onClick={() => review('已通过')}>审核通过</button><button type="button" className={secondaryButton} onClick={() => review('已退回')}>退回修改</button></div></section>}
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    {!canEdit && !canReview && <p className="text-xs leading-5 text-muted-foreground">{archived ? '项目已归档，仅可查看历史记录。' : '仅任务执行人可提交版本，指定审核人可处理待审核版本。'}</p>}
  </div>
}
