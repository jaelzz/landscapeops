'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, ClipboardList, FileText, Link2 } from 'lucide-react'

export type HandoffStatus = '草稿' | '待接收' | '待补充' | '已接收'
export type Handoff = {
  name: string; client: string; location: string; projectType: string; acquisition: string; businessStatus: string; contact: string; requirements: string; contractStatus: string; attachments: string[]; eligible: boolean; state: HandoffStatus; linkedProjectId?: string; history: string[]
}
export type HandoffProject = { id: string; name: string; client: string; archived?: boolean }
export type NewHandoffProject = { name: string; client: string; location: string; projectType: string; acquisition: string; businessStatus: string; manager: string }

const input = 'mt-2 w-full rounded-md border border-border bg-card px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary'
const button = 'inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50'
const primary = 'inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50'

export function BusinessHandoff({ handoff, setHandoff, projects, role, onCreate, onLink, onOpenProject }: {
  handoff: Handoff
  setHandoff: React.Dispatch<React.SetStateAction<Handoff>>
  projects: HandoffProject[]
  role: string
  onCreate: (project: NewHandoffProject) => void
  onLink: (id: string) => void
  onOpenProject: (name: string) => void
}) {
  const [returnReason, setReturnReason] = useState('')
  const [mode, setMode] = useState<'overview' | 'create' | 'link'>('overview')
  const [selectedId, setSelectedId] = useState('')
  const [projectForm, setProjectForm] = useState<NewHandoffProject | null>(null)
  const [error, setError] = useState('')
  const isBusiness = role === '商务人员'
  const isManager = role === '项目经理'
  const editable = isBusiness && (handoff.state === '草稿' || handoff.state === '待补充')
  const linked = projects.find(p => p.id === handoff.linkedProjectId)
  const matches = projects.filter(p => !p.archived && (p.name.trim() === handoff.name.trim() || p.client.trim() === handoff.client.trim()))
  const update = (field: keyof Handoff, value: string | boolean | string[]) => setHandoff(old => ({ ...old, [field]: value }))
  const field = (label: string, key: 'name' | 'client' | 'location' | 'projectType' | 'acquisition' | 'businessStatus' | 'contact' | 'contractStatus', required = false) => <label className="block text-xs font-medium text-foreground">{label}{required && <span className="text-destructive"> *</span>}<input required={required} disabled={!editable} value={handoff[key]} onChange={e => update(key, e.target.value)} className={input} /></label>
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editable) return
    if (![handoff.name, handoff.client, handoff.location, handoff.projectType, handoff.acquisition, handoff.businessStatus, handoff.requirements].every(v => v.trim())) { setError('请填写所有必填资料。'); return }
    if (!handoff.eligible) { setError('请确认已决定参与投标且需要设计团队投入。'); return }
    setHandoff(old => ({ ...old, state: '待接收', history: [...old.history, `商务人员何沐${old.state === '待补充' ? '补充资料并重新提交' : '提交交接'} · ${new Date().toLocaleString('zh-CN')}`] }))
    setError('')
  }
  const startCreate = () => {
    setProjectForm({ name: handoff.name, client: handoff.client, location: handoff.location, projectType: handoff.projectType, acquisition: handoff.acquisition, businessStatus: handoff.businessStatus, manager: '周明远' })
    setMode('create'); setError('')
  }
  const saveProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!projectForm || handoff.state !== '待接收' || !isManager) return
    if (Object.values(projectForm).some(value => !value.trim())) { setError('请填写所有立项必填信息。'); return }
    if (projects.some(p => p.name.trim().toLowerCase() === projectForm.name.trim().toLowerCase())) { setError('已有同名项目，请返回选择关联已有项目，避免重复建项。'); return }
    onCreate(projectForm); setMode('overview'); setError('')
  }
  return <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
    <div className="flex min-w-0 flex-col gap-5">
      <section className="rounded-xl border border-border bg-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex items-center gap-2 text-xs font-medium text-primary"><ClipboardList size={15}/> 商务交接单</div><h2 className="mt-3 text-lg font-semibold">{handoff.name || '未命名商务项目'}</h2><p className="mt-1 text-xs text-muted-foreground">商务负责人 何沐 · 接收人 项目经理周明远</p></div><span className="rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-primary">{handoff.state}</span></div>
        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-lg bg-background p-3 text-xs leading-5 text-muted-foreground"><span className="font-semibold text-foreground">交接流程</span><span>准备资料</span><ArrowRight size={13}/><span>项目经理接收</span><ArrowRight size={13}/><span>创建或关联正式项目</span></div>
        {handoff.state === '待补充' && <div className="mt-5 rounded-lg border border-border bg-background p-4 text-sm"><p className="font-semibold">项目经理要求补充</p><p className="mt-2 leading-6 text-muted-foreground">{handoff.history.filter(h => h.includes('要求补充')).at(-1)?.split('：')[1]?.split(' · ')[0]}</p></div>}
        {linked && <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-secondary p-4 text-sm text-primary"><div><p className="flex items-center gap-2 font-semibold"><CheckCircle2 size={16}/> 已关联正式项目</p><p className="mt-1 text-xs">{linked.id} · {linked.name}</p></div><button type="button" onClick={() => onOpenProject(linked.name)} className="font-semibold underline underline-offset-4">查看项目</button></div>}
        <form onSubmit={submit} className="mt-6"><div className="flex items-center justify-between gap-3"><h3 className="text-sm font-semibold">交接资料</h3><span className="text-xs text-muted-foreground">{editable ? '带 * 为必填' : '当前资料只读'}</span></div><div className="mt-4 grid gap-4 md:grid-cols-2">{field('项目名称','name',true)}{field('客户单位','client',true)}{field('项目所在地','location',true)}{field('商业项目类型','projectType',true)}{field('承接方式','acquisition',true)}{field('业务状态','businessStatus',true)}{field('客户联系人及联系方式','contact')}{field('合同状态','contractStatus')}</div><label className="mt-4 block text-xs font-medium">客户需求与交接说明 <span className="text-destructive">*</span><textarea required disabled={!editable} value={handoff.requirements} onChange={e => update('requirements', e.target.value)} className={`${input} min-h-24 resize-y`} /></label>
          <div className="mt-4"><label className="block text-xs font-medium">交接附件</label><p className="mt-2 text-xs leading-5 text-muted-foreground">演示模式仅记录文件名，不上传或保存文件内容。</p>{editable && <input aria-label="添加交接附件" type="file" multiple onChange={e => { const names = Array.from(e.target.files || []).map(file => file.name); update('attachments', [...handoff.attachments, ...names]); e.currentTarget.value = '' }} className="mt-2 block w-full text-xs text-muted-foreground file:mr-3 file:rounded-md file:border file:border-border file:bg-card file:px-3 file:py-2 file:text-foreground"/>}<div className="mt-3 flex flex-col gap-2">{handoff.attachments.length ? handoff.attachments.map((name, index) => <div key={`${name}-${index}`} className="flex items-center justify-between gap-2 rounded-md bg-background px-3 py-2 text-xs"><span className="flex min-w-0 items-center gap-2"><FileText size={15} className="shrink-0 text-primary"/><span className="truncate">{name}</span></span>{editable && <button type="button" onClick={() => update('attachments', handoff.attachments.filter((_, i) => i !== index))} className="text-muted-foreground underline">移除</button>}</div>) : <p className="text-xs text-muted-foreground">暂无附件</p>}</div></div>
          {editable && <><label className="mt-5 flex items-start gap-2 text-xs leading-5"><input type="checkbox" checked={handoff.eligible} onChange={e => update('eligible', e.target.checked)} className="mt-1"/>公司已决定参与投标，且需要设计团队投入</label><button type="submit" className={`${primary} mt-5`}>{handoff.state === '待补充' ? '补充后重新提交' : '提交项目交接'} <ArrowRight size={15}/></button></>}
        </form>
        {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
      </section>
      {isManager && handoff.state === '待接收' && <section className="rounded-xl border border-border bg-card p-5 md:p-6"><h3 className="text-sm font-semibold">项目经理处理</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">核对商务资料后，可要求补充，或接收并创建／关联正式项目。</p>
        {matches.length > 0 && <div className="mt-4 rounded-lg bg-secondary p-4 text-xs leading-5 text-primary"><strong>发现可能相关的项目</strong><p className="mt-1">{matches.map(p => `${p.name}（${p.id}）`).join('、')}。请优先确认是否关联已有项目。</p></div>}
        {mode === 'overview' && <div className="mt-5 flex flex-wrap gap-2"><button type="button" className={primary} onClick={startCreate}>接收并创建项目</button><button type="button" className={button} onClick={() => { setSelectedId(matches[0]?.id || ''); setMode('link'); setError('') }}>接收并关联已有项目</button></div>}
        {mode === 'create' && projectForm && <form onSubmit={saveProject} className="mt-5"><h4 className="text-sm font-semibold">创建正式项目</h4><p className="mt-1 text-xs text-muted-foreground">已预填商务资料，创建后保留交接来源。</p><div className="mt-4 grid gap-4 md:grid-cols-2">{([['项目名称','name'],['客户单位','client'],['项目所在地','location'],['商业项目类型','projectType'],['承接方式','acquisition'],['业务状态','businessStatus'],['项目经理','manager']] as const).map(([label,key]) => <label key={key} className="text-xs font-medium">{label} <span className="text-destructive">*</span><input required value={projectForm[key]} onChange={e => setProjectForm({ ...projectForm, [key]: e.target.value })} className={input}/></label>)}</div><div className="mt-5 flex gap-2"><button className={primary} type="submit">确认接收并建项</button><button type="button" className={button} onClick={() => {setMode('overview'); setError('')}}>取消</button></div></form>}
        {mode === 'link' && <div className="mt-5"><label className="block text-xs font-medium">选择正式项目<select value={selectedId} onChange={e => setSelectedId(e.target.value)} className={input}><option value="">请选择项目</option>{projects.filter(p => !p.archived).map(p => <option key={p.id} value={p.id}>{p.name} · {p.id}</option>)}</select></label><div className="mt-5 flex gap-2"><button type="button" className={primary} disabled={!selectedId} onClick={() => { if (handoff.state === '待接收' && selectedId) { onLink(selectedId); setMode('overview') } }}><Link2 size={15}/>确认接收并关联</button><button type="button" className={button} onClick={() => setMode('overview')}>取消</button></div></div>}
        <div className="mt-6 border-t border-border pt-5"><label className="block text-xs font-medium">需要补充的内容<textarea value={returnReason} onChange={e => setReturnReason(e.target.value)} placeholder="说明需要商务补充的资料或信息" className={`${input} min-h-20 resize-y`}/></label><button type="button" className={`${button} mt-3`} onClick={() => { if (!returnReason.trim()) { setError('请填写需要补充的内容。'); return } setHandoff(old => ({...old, state:'待补充', history:[...old.history, `项目经理周明远要求补充：${returnReason.trim()} · ${new Date().toLocaleString('zh-CN')}`]})); setReturnReason(''); setMode('overview'); setError('') }}>退回补充</button></div>
      </section>}
    </div>
    <aside className="rounded-xl border border-border bg-card p-5"><h3 className="text-sm font-semibold">交接记录</h3><p className="mt-1 text-xs text-muted-foreground">记录本次交接的处理过程</p><ol className="mt-5 flex flex-col gap-4">{handoff.history.length ? handoff.history.map((entry, i) => <li key={i} className="flex gap-3 text-xs leading-5"><span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"/><span>{entry}</span></li>) : <li className="text-xs leading-5 text-muted-foreground">尚未提交，商务人员可完善交接资料。</li>}</ol><p className="mt-6 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">演示数据仅在当前页面会话中保留，刷新后重置。</p></aside>
  </div>
}
