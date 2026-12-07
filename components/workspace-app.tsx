'use client'

import { useMemo, useState } from 'react'
import { canSeeProject, createProject, initialProjects, roleLabel, type WorkTask as Task } from '@/lib/operations'
import { OperationsProvider, useOperations } from './operations-context'
import { OrganizationView, ProjectMembers } from './organization-ui'
import {BusinessWorkspace,BusinessInbox} from './business-workspace'
import { LoginPage } from './login-page'
import { KnowledgeWorkspace } from './knowledge-workspace'
import { ApprovalsView, MeetingsView, OperationsDashboard, OperationsOverlays, ProjectLifecycle, ScheduleView, TeamsView } from './operations-ui'
import { Activity, ArrowDownRight, ArrowRight, Bell, BriefcaseBusiness, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Clock3, FileCheck2, FileText, FolderKanban, GanttChartSquare, LayoutDashboard, LogOut, MoreHorizontal, Plus, Search, Settings2, SlidersHorizontal, Sparkles, UsersRound, X } from 'lucide-react'

type Handoff = { name: string; state: string }


const managerNav = [ ['个人工作台', LayoutDashboard], ['项目档案', FolderKanban], ['团队与人员', UsersRound], ['排期管理', GanttChartSquare], ['审核与交接', ClipboardCheck], ['项目管理设置', Settings2] ] as const
const designNav = [ ['个人工作台', LayoutDashboard], ['我的项目', FolderKanban], ['项目设计协作', GanttChartSquare], ['排期管理', CalendarDays], ['审核与交接', ClipboardCheck], ['我的申请', FileText], ['消息通知', Bell] ] as const
const businessNav = [ ['个人工作台', LayoutDashboard], ['商务项目', BriefcaseBusiness], ['投标管理', FileText], ['合同管理', FileCheck2], ['项目交接', ClipboardCheck], ['客户与联系人', UsersRound], ['案例库', FolderKanban], ['资质与模板库', FolderKanban] ] as const
const brandNav = [ ['个人工作台', LayoutDashboard], ['宣传任务', BriefcaseBusiness], ['项目素材', FolderKanban], ['内容与审核', ClipboardCheck], ['发布记录', FileCheck2], ['消息通知', Bell] ] as const
const tabs = ['工作概览', '我的日程', '待我处理']
const btn = 'inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-[13px] font-medium text-foreground transition hover:bg-muted'
const primaryBtn = 'inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-[13px] font-medium text-primary-foreground transition hover:opacity-90'
const panel = 'rounded-xl border border-border bg-card'

function Badge({ children, tone = 'green' }: { children: React.ReactNode; tone?: 'green' | 'gray' | 'orange' }) {
  const tones = { green: 'bg-secondary text-primary', gray: 'bg-muted text-muted-foreground', orange: 'bg-[#ededed] text-[#525252]' }
  return <span className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium ${tones[tone]}`}><span className="size-1.5 rounded-full bg-current" />{children}</span>
}
function Avatar({ name, dark = false }: { name: string; dark?: boolean }) {
  return <span className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-medium ${dark ? 'bg-primary text-primary-foreground' : 'bg-secondary text-primary'}`}>{name.slice(-2)}</span>
}
function SectionTitle({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return <div className="flex items-start justify-between gap-4"><div><h2 className="text-[15px] font-semibold text-foreground">{title}</h2>{sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}</div>{action}</div>
}

export function WorkspaceApp() { return <OperationsProvider><WorkspaceGate /></OperationsProvider> }
function useLegacyWorkspaceData() {
  const {state,setTasks} = useOperations()
  const tasks = state.tasks
  const [handoff, setHandoff] = useState<Handoff>({ name: '苏州河畔商业投标项目', state: '草稿' })
  const [change, setChange] = useState('草稿')
  const [report, setReport] = useState('制作中')
  const [brand, setBrand] = useState('制作中')
  return { tasks, setTasks, handoff, setHandoff, change, setChange, report, setReport, brand, setBrand }
}
function WorkspaceGate() {
  const { session, actor } = useOperations()
  const legacy = useLegacyWorkspaceData()
  return !session ? <LoginPage/> : actor.role === '知识管理' ? <KnowledgeWorkspace/> : <WorkspaceShell key={session.actorId} legacy={legacy}/>
}
function WorkspaceShell({ legacy }: { legacy: ReturnType<typeof useLegacyWorkspaceData> }) {
  const ops = useOperations()
  const { actor, signOut, session } = ops
  const role = actor.role
  const [nav, setNav] = useState('个人工作台')
  const [orgMode,setOrgMode] = useState<'teams'|'people'>('teams')
  const [taskOwner,setTaskOwner] = useState('')
  const [tab, setTab] = useState('工作概览')
  const projects = ops.state.projects
  const setProjects = ops.setProjects
  const { tasks, setTasks, handoff, setHandoff, change, setChange, report, setReport, brand, setBrand } = legacy
  const [activeProject, setActiveProject] = useState(initialProjects[0].name)
  const [projectTab, setProjectTab] = useState('协作概览')
  const [modal, setModal] = useState('')
  const [notice, setNotice] = useState('')
  const [query, setQuery] = useState('')
  const [newName, setNewName] = useState('')
  const [newClient, setNewClient] = useState('')
  const [newTeam, setNewTeam] = useState('D01')
  const [comment, setComment] = useState('')
  const [selectedTask, setSelectedTask] = useState<number | null>(null)

  const [showArchived, setShowArchived] = useState(false)
  const [selectedVersions, setSelectedVersions] = useState<string[]>([])

  const isManager = role === '项目经理' || role === '系统管理员'
  const isBusiness = role === '商务人员'
  const isBrand = role === '宣传执行' || role === '宣传负责人'
  const isDesign = !isManager && !isBusiness && !isBrand
  const isLeader = role === '前期组长' || role === '后期负责人'
  const navs = isManager ? managerNav : isBusiness ? businessNav : isBrand ? brandNav : designNav
  const roleArea = isManager ? '管理端 · 项目管理' : isBusiness ? '应用端 · 商务工作区' : isBrand ? '应用端 · 品牌宣传' : '应用端 · 设计工作区'
  const visibleProjects = useMemo(() => projects.filter(p => (showArchived ? !!p.archived : !p.archived) && (p.name.includes(query) || p.client.includes(query)) && canSeeProject(p, actor)), [projects, query, showArchived, actor])
  const task = tasks.find(t => t.id === selectedTask)
  const updateTask = (id: number, state: string, description: string, nextVersion = false) => {
    setTasks(old => old.map(t => t.id === id ? { ...t, state, version: t.version + (nextVersion ? 1 : 0), history: [...t.history, description] } : t))
    setNotice(description)
  }
  const openNav = (name: string) => { setNav(name); setTab(name === '个人工作台' ? '工作概览' : ''); setNotice('') }
  const openProject = (name: string) => { setActiveProject(name); setProjectTab('协作概览'); setNav('项目详情') }
  const addProject = () => {
    if (!newName.trim() || !newClient.trim() || !ops.teams.some(t=>t.id===newTeam)) return
    setProjects(old => [{...createProject(`LS-${Date.now()}`, newName.trim(), newClient.trim(), newTeam),group:ops.teamName(newTeam),backTeamId:ops.teams.find(t=>t.kind==='back')?.id||''}, ...old])
    setModal(''); setNewName(''); setNewClient(''); setNav('项目档案'); setNotice('项目已创建，可在项目档案中查看。')
  }
  const project = projects.find(p => p.name === activeProject && canSeeProject(p,actor)) || projects.find(p=>canSeeProject(p,actor)) || projects[0]
  const reportMeeting = ops.state.meetings.filter(m=>m.projectId===project.id&&m.kind==='阶段汇报'&&m.status==='待召开').sort((a,b)=>a.start.localeCompare(b.start))[0]
  const calendarDate = reportMeeting ? reportMeeting.start.replace('T',' ') : '待安排会议'
  const greeting = actor.name
  const dashboard = nav === '个人工作台' && tab === '工作概览'
  const projectList = nav === '项目档案' || nav === '我的项目'
  const schedule = nav === '排期管理' || (nav === '个人工作台' && tab === '我的日程')
  const reviews = nav === '审核与交接' || (nav === '个人工作台' && tab === '待我处理') || (nav === '项目交接' && !isBusiness)
  const projectDetail = (nav === '项目详情' || nav === '项目设计协作') && canSeeProject(project,actor)

  return <div className="flex min-h-screen bg-background text-foreground">
    <aside className="sticky top-0 hidden h-screen w-[222px] shrink-0 flex-col border-r border-border bg-card md:flex">
      <div className="flex h-[76px] items-center gap-3 border-b border-border px-6"><div className="flex size-9 items-center justify-center rounded-lg bg-primary text-lg font-semibold text-primary-foreground">L</div><div><div className="text-[15px] font-bold tracking-[.1em]">LANDSPACE</div><div className="text-[10px] tracking-[.08em] text-muted-foreground">景观项目协作平台</div></div></div>
      <div className="px-4 pt-6"><div className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5"><div><p className="text-[10px] tracking-wider text-muted-foreground">当前工作空间</p><p className="mt-0.5 text-xs font-semibold">{roleArea}</p></div><ChevronDown size={15} className="text-muted-foreground" /></div></div>
      <div className="px-6 pb-2 pt-8 text-[10px] font-semibold tracking-[.16em] text-muted-foreground">工作空间</div>
      <nav aria-label="主导航" className="flex flex-1 flex-col gap-1 px-3">{navs.map(([name, Icon]) => <div key={name}><button onClick={() => openNav(name)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] ${nav === name || (nav === '项目详情' && (name === '项目档案' || name === '我的项目')) ? 'bg-secondary font-semibold text-primary' : 'text-[#737373] hover:bg-muted'}`}><Icon size={17} strokeWidth={1.7} />{name}{name === '审核与交接' && ops.state.requests.filter(r=>r.status==='待审核').length>0 && <span className="ml-auto rounded-full bg-primary px-1.5 text-[10px] text-primary-foreground">{ops.state.requests.filter(r=>r.status==='待审核').length}</span>}</button>{name==='团队与人员'&&nav==='团队与人员'&&<div className="org-subnav"><button className={orgMode==='teams'?'active':''} onClick={()=>setOrgMode('teams')}>团队管理</button><button className={orgMode==='people'?'active':''} onClick={()=>setOrgMode('people')}>人员管理</button></div>}</div>)}</nav>
      <div className="m-4 rounded-lg bg-background p-3"><div className="flex items-center gap-2 text-xs font-semibold"><Activity size={14} className="text-primary" /> 本地工作空间</div><p className="mt-2 text-[11px] leading-5 text-muted-foreground">虚构数据 · 本地原型。团队排期、会议和审批保存在当前浏览器。</p><p className="op-local-state mt-2">{ops.saveMessage}</p></div>
      <div className="flex items-center gap-3 border-t border-border p-4"><Avatar name={greeting} dark /><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{greeting}</p><p className="mt-0.5 text-[11px] text-muted-foreground">{roleLabel(role)}</p></div><button onClick={signOut} className="workspace-signout-icon" aria-label="退出当前账号" title="退出登录"><LogOut size={15} className="text-muted-foreground" /></button></div>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="sticky top-0 z-10 flex h-[76px] items-center justify-between gap-4 border-b border-border bg-card/95 px-5 backdrop-blur md:px-8"><div className="flex items-center gap-2 text-xs text-muted-foreground"><span>{roleArea}</span><ChevronRight size={13} /><span className="font-medium text-foreground">{nav}</span></div><div className="flex items-center gap-3"><div className="hidden items-center gap-2 rounded-lg border border-border px-3 py-2 text-muted-foreground lg:flex"><Search size={15} /><input aria-label="搜索项目" placeholder="搜索项目、任务..." value={query} onChange={e => setQuery(e.target.value)} className="w-32 bg-transparent text-xs outline-none" /><span className="rounded border border-border px-1 text-[10px]">⌘ K</span></div><button aria-label="消息通知" onClick={() => openNav('消息通知')} className="relative flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground"><Bell size={16} /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-[#666666]" /></button><div className="workspace-account"><div className="workspace-account-info" title={session?.email}><strong>{greeting}</strong><small>{roleLabel(role)}{actor.teamId ? ' · '+actor.teamId : ''}</small></div><Avatar name={greeting} /><button className="workspace-signout" onClick={signOut} aria-label="退出登录"><LogOut size={15}/><span>退出登录</span></button></div></div></header>
      <div className="flex gap-2 overflow-x-auto border-b border-border px-4 py-2 md:hidden">{navs.map(([name])=><button key={name} className="shrink-0 rounded px-3 py-2 text-xs" onClick={()=>openNav(name)}>{name}</button>)}</div><main className="mx-auto max-w-[1600px] px-5 pb-12 pt-7 md:px-8">
        {notice && <div role="status" className="mb-5 flex items-center justify-between rounded-lg border border-secondary bg-secondary px-4 py-3 text-sm text-primary"><span>{notice}</span><button aria-label="关闭提示" onClick={() => setNotice('')}><X size={16} /></button></div>}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><div className="mb-2 flex items-center gap-2 text-[11px] font-medium tracking-wide text-muted-foreground"><span>WORKSPACE</span><span>/</span><span>{nav.toUpperCase()}</span></div><h1 className="text-balance text-[25px] font-semibold tracking-tight">{nav === '个人工作台' ? `上午好，${greeting}` : nav === '项目详情' ? project.name : nav}</h1><p className="mt-1.5 text-[13px] text-muted-foreground">{nav === '个人工作台' ? '在这里，掌握项目的每一步进展。' : projectDetail ? '汇集项目资料、任务与交付，让协作有迹可循。' : '围绕项目高效协作，让每一项工作清晰有序。'}</p></div><div className="flex gap-2">{isManager && (dashboard || projectList) && <button onClick={() => setModal('newProject')} className={primaryBtn}><Plus size={15} /> 新建项目</button>}{projectDetail && <button onClick={() => openNav('排期管理')} className={btn}><CalendarDays size={15} /> 查看项目排期</button>}</div></div>
        {nav === '个人工作台' && !isBusiness && <div className="mb-6 flex gap-7 border-b border-border">{tabs.map(t => <button key={t} onClick={() => setTab(t)} className={`relative pb-3 text-[13px] ${tab === t ? 'font-semibold text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary' : 'text-muted-foreground'}`}>{t}</button>)}</div>}
        {dashboard && !isBusiness && <OperationsDashboard onNav={openNav} onProject={openProject}/>} {isManager&&dashboard&&<div className="mt-5"><BusinessInbox/></div>} {isBusiness&&<BusinessWorkspace nav={nav} onNav={openNav}/>}
        {projectList && <section className={`${panel} overflow-hidden`}><div className="flex flex-wrap items-center justify-between gap-3 p-5"><div className="flex gap-2"><button className={btn} onClick={() => setShowArchived(false)}>进行中项目</button><button className={btn} onClick={() => setShowArchived(true)}>归档项目</button></div><div className="flex gap-2"><input aria-label="搜索项目列表" placeholder="搜索项目或客户" value={query} onChange={e => setQuery(e.target.value)} className="rounded-md border border-border px-3 py-2 text-xs outline-none" /><button className={btn}><SlidersHorizontal size={14} /> 筛选</button></div></div><div className="overflow-x-auto"><table className="w-full min-w-[800px] text-left text-xs"><thead className="bg-background text-muted-foreground"><tr>{['项目编号 / 项目名称','客户单位','负责小组','设计阶段','业务状态','交付日期','操作'].map(x => <th key={x} className="px-5 py-3 font-medium">{x}</th>)}</tr></thead><tbody>{visibleProjects.map(p => <tr key={p.id} className="border-t border-border"><td className="px-5 py-4"><button onClick={() => openProject(p.name)} className="font-semibold text-primary">{p.name}</button><div className="mt-1 font-mono text-[10px] text-muted-foreground">{p.id}</div></td><td className="px-5 py-4">{p.client}</td><td className="px-5 py-4">{p.group}</td><td className="px-5 py-4">{p.stage}</td><td className="px-5 py-4"><Badge tone={p.archived ? 'gray' : 'green'}>{p.archived ? '已归档' : p.state}</Badge></td><td className="px-5 py-4">{p.date}</td><td className="px-5 py-4"><button onClick={() => openProject(p.name)} className="text-primary">查看详情</button></td></tr>)}</tbody></table>{visibleProjects.length === 0 && <p className="p-10 text-center text-sm text-muted-foreground">暂无符合条件的项目</p>}</div></section>}
        {schedule && <ScheduleView onProject={openProject}/>}
        {nav==='会议与纪要' && <MeetingsView/>}
        {reviews && <><ApprovalsView/>{isManager&&<BusinessInbox/>}</>}
        {projectDetail && <><div className="mb-5 flex flex-wrap gap-1 border-b border-border">{['协作概览','阶段与排期','会议与纪要','设计任务','成果与评审','项目资料','汇报交付','前后期交接'].map(x=><button key={x} onClick={()=>setProjectTab(x)} className={`px-3 pb-3 text-xs ${projectTab===x?'border-b-2 border-primary font-semibold text-primary':'text-muted-foreground'}`}>{x}</button>)}</div>{project?.archived && <div className="mb-4 rounded-lg bg-muted p-3 text-xs text-muted-foreground">此项目已归档，业务内容只读。</div>}
          {projectTab==='协作概览' && <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]"><section className={`${panel} p-5`}><SectionTitle title="项目概况" sub="项目信息与设计协作共享"/><div className="mt-5 grid grid-cols-2 gap-5 text-xs">{[['项目编号',project.id],['客户单位',project.client],['项目经理','周明远'],['负责小组',project.group],['当前设计阶段',project.stage],['执行状态',project.state]].map(([k,v])=><div key={k}><p className="text-muted-foreground">{k}</p><p className="mt-2 font-medium">{v}</p></div>)}</div><div className="mt-6 flex gap-2">{isDesign&&!project.archived&&<button className={btn} onClick={()=>{setChange('待审核');setNotice('修改申请已提交项目经理。')}}>申请修改信息</button>}</div></section><section className={`${panel} p-5`}><SectionTitle title="项目动态" sub="最近的协作进展"/><div className="mt-4 flex flex-col gap-4 text-xs"><p><span className="font-semibold">周可</span> 提交了中庭节点效果图 V2 <span className="text-muted-foreground">· 今天</span></p><p><span className="font-semibold">陈嘉</span> 更新了设计任务 <span className="text-muted-foreground">· 昨天</span></p><p><span className="font-semibold">周明远</span> 安排了甲方汇报 <span className="text-muted-foreground">· 12月05日</span></p></div></section></div>}
          {projectTab==='协作概览' && <div className="mt-5"><ProjectMembers project={project}/><ProjectLifecycle project={project}/></div>}
          {projectTab==='阶段与排期' && <ScheduleView projectId={project.id} onProject={openProject}/>}
          {projectTab==='会议与纪要' && <MeetingsView projectId={project.id}/>}
          {(projectTab==='设计任务'||projectTab==='成果与评审') && <section className={`${panel} overflow-hidden`}><div className="flex justify-between p-5"><SectionTitle title={projectTab} sub="查看任务要求、成果版本和审核记录"/>{isLeader&&!project.archived&&<button className={primaryBtn} onClick={()=>{setTaskOwner('');setNewName('');setModal('newTask')}}><Plus size={14}/>新增任务</button>}</div><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-xs"><thead className="bg-background text-muted-foreground"><tr>{['任务 / 成果','执行人','审核人','截止日期','当前版本','状态','操作'].map(x=><th className="px-5 py-3 font-medium" key={x}>{x}</th>)}</tr></thead><tbody>{tasks.filter(t=>t.project===project.name).map(t=><tr key={t.id} className="border-t border-border"><td className="px-5 py-4 font-semibold">{t.name}</td><td className="px-5 py-4">{t.owner}</td><td className="px-5 py-4">{t.reviewer}</td><td className="px-5 py-4">{t.date}</td><td className="px-5 py-4">{t.version ? `V${t.version}`:'—'}</td><td className="px-5 py-4"><Badge tone={t.state==='待修改'?'orange':t.state==='待审核'?'gray':'green'}>{t.state}</Badge></td><td className="px-5 py-4"><button className="text-primary" onClick={()=>{setSelectedTask(t.id);setModal('task')}}>查看详情</button></td></tr>)}</tbody></table></div></section>}
          {projectTab==='项目资料' && <section className={`${panel} p-5`}><SectionTitle title="项目资料" sub="场地资料、基础图纸与会议纪要"/><div className="mt-6 flex items-center gap-3 rounded-lg bg-background p-4"><FileText size={20} className="text-primary"/><div><p className="text-xs font-semibold">滨江里场地基础资料.pdf</p><p className="mt-1 text-[11px] text-muted-foreground">场地资料 · 周明远上传</p></div></div></section>}
          {projectTab==='汇报交付' && <section className={`${panel} p-5`}><SectionTitle title="概念方案第一轮汇报" sub={`计划汇报 ${calendarDate} · 整合负责人 林予安`} action={<Badge>{report}</Badge>}/><p className="mt-5 text-xs text-muted-foreground">选择本轮已通过的成果版本（演示数据），版本不会自动替换。</p><div className="mt-3 flex flex-col gap-2">{['概念方案 V4','主入口 V3','中庭节点 V2'].map(v=><label key={v} className="flex items-center gap-2 rounded-lg border border-border p-3 text-xs"><input type="checkbox" checked={selectedVersions.includes(v)} onChange={e=>setSelectedVersions(old=>e.target.checked?[...old,v]:old.filter(x=>x!==v))}/>{v} <span className="ml-auto text-primary">已通过</span></label>)}</div><div className="mt-5 flex gap-2"><button className={btn} onClick={()=>{if(selectedVersions.length===0){setNotice('请先选择成果版本。');return}setReport('待审核');setNotice('成果清单与汇报文本已提交组长审核。')}}>提交汇报审核</button>{role==='前期组长'&&<button className={primaryBtn} onClick={()=>{if(report==='待审核'){setReport('待汇报');setNotice('汇报内容已通过。')}else setNotice('请先提交汇报审核。')}}>组长审核通过</button>}{report==='待汇报'&&<button className={btn} onClick={()=>{setReport('已汇报');setNotice('已登记实际汇报。')}}>登记已汇报</button>}</div></section>}
          {projectTab==='前后期交接' && <ProjectLifecycle project={project}/>}</>}
        {(nav==='宣传任务'||nav==='内容与审核'||nav==='发布记录')&&<section className={`${panel} p-5`}><SectionTitle title="滨江里项目宣传" sub="公众号 · 项目故事与摄影素材" action={<Badge>{brand}</Badge>}/><p className="mt-5 text-xs leading-6 text-muted-foreground">宣传部门独立制作内容，由品牌宣传负责人审核。外部发布完成后登记发布结果。</p><div className="mt-5 flex flex-wrap gap-2">{role==='宣传执行'&&<button className={btn} onClick={()=>{setBrand('待审核');setNotice('内容已提交品牌宣传负责人审核。')}}>提交内容审核</button>}{role==='宣传负责人'&&<button className={primaryBtn} onClick={()=>{if(brand==='待审核'){setBrand('待发布');setNotice('内容审核通过，可进行发布。')}else setNotice('请先由宣传执行提交内容。')}}>审核通过</button>}{brand==='待发布'&&<button className={btn} onClick={()=>setModal('publish')}>登记发布</button>}</div></section>}
        {nav==='我的申请'&&<section className={`${panel} p-5`}><SectionTitle title="项目信息修改申请" sub="修改正式信息需要项目经理审核" action={<Badge tone="gray">{change}</Badge>}/><button className={`${primaryBtn} mt-5`} onClick={()=>{setChange('待审核');setNotice('信息变更申请已提交。')}}>提交修改申请</button></section>}
        {nav==='消息通知'&&<section className={`${panel} p-5`}><SectionTitle title="消息通知" sub="任务、审核与交接提醒"/><div className="mt-5 rounded-lg bg-background p-4 text-xs">项目协作演示已就绪。切换角色后可继续查看和处理共享的演示事项。</div></section>}
        {nav==='团队与人员'&&<><div className="op-filter-tabs op-mb"><button className={orgMode==='teams'?'active':''} onClick={()=>setOrgMode('teams')}>团队管理</button><button className={orgMode==='people'?'active':''} onClick={()=>setOrgMode('people')}>人员管理</button></div><OrganizationView key={orgMode} mode={orgMode} onProject={openProject}/></>}
        {nav==='项目素材'&&<section className={`${panel} p-5`}><SectionTitle title="项目素材" sub="仅展示已向宣传团队开放的资料"/><p className="mt-5 rounded-lg bg-background p-4 text-xs">滨江里项目摄影素材 · 项目介绍</p></section>}
        {nav==='项目管理设置'&&<section className={`${panel} p-5`}><SectionTitle title="项目管理设置" sub="预设阶段模板、任务类型及业务选项"/><p className="mt-5 rounded-lg bg-background p-4 text-xs">阶段模板：商务沟通 → 启动会 → 投标 → 概念设计 50% / 100% → 深化设计 50% / 100% → 前后期交接会 → 施工图设计 50% / 100% → 施工配合 → 归档审批</p></section>}
      </main>
    </div>
    <OperationsOverlays/>
    {modal && <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4" onMouseDown={e=>{if(e.target===e.currentTarget)setModal('')}}><div role="dialog" aria-modal="true" aria-labelledby="dialog-title" className="w-full max-w-lg rounded-xl bg-card p-6 shadow-xl"><div className="flex items-center justify-between"><h2 id="dialog-title" className="text-base font-semibold">{modal==='newProject'?'新建项目':modal==='task'?'任务与成果版本':modal==='meeting'?'调整会议日期':modal==='publish'?'登记发布':'新增设计任务'}</h2><button aria-label="关闭" onClick={()=>setModal('')} className="text-muted-foreground"><X size={18}/></button></div>
      {modal==='newProject'&&<form onSubmit={e=>{e.preventDefault();addProject()}} className="mt-5 flex flex-col gap-4"><label className="text-xs font-medium">项目名称 <span className="text-destructive">*</span><input required value={newName} onChange={e=>setNewName(e.target.value)} placeholder="输入项目名称" className="mt-2 w-full rounded-md border border-border px-3 py-2.5 outline-none"/></label><label className="text-xs font-medium">客户单位 <span className="text-destructive">*</span><input required value={newClient} onChange={e=>setNewClient(e.target.value)} placeholder="输入客户单位" className="mt-2 w-full rounded-md border border-border px-3 py-2.5 outline-none"/></label><label className="text-xs font-medium">负责设计组<select className="mt-2 w-full rounded-md border border-border p-3" value={newTeam} onChange={e=>setNewTeam(e.target.value)}>{ops.teams.filter(t=>t.kind==='front').map(t=><option key={t.id} value={t.id}>{t.id} · {t.name}</option>)}</select></label><p className="text-xs text-muted-foreground">新项目进入商务沟通阶段，由项目经理安排启动会。</p><button className={`${primaryBtn} self-end`} type="submit">创建项目</button></form>}
      {modal==='task'&&task&&<div className="mt-5"><div className="flex justify-between"><div><p className="text-sm font-semibold">{task.name}</p><p className="mt-1 text-xs text-muted-foreground">{task.owner} · 审核人 {task.reviewer} · 截止 {task.date}</p></div><Badge tone="gray">{task.state}</Badge></div><h3 className="mt-6 text-xs font-semibold">成果版本与审核记录</h3><div className="mt-3 flex flex-col gap-2">{task.history.length?task.history.map((h,i)=><div key={i} className="rounded-md bg-background px-3 py-2 text-xs text-muted-foreground">{h}</div>):<p className="text-xs text-muted-foreground">暂无成果记录</p>}</div><label className="mt-5 block text-xs font-medium">修改说明 / 审核意见<textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="填写修改说明或退回原因" className="mt-2 min-h-20 w-full rounded-md border border-border p-3 outline-none"/></label><div className="mt-5 flex flex-wrap justify-end gap-2">{task.ownerId===actor.id&&!project.archived&&<button className={primaryBtn} onClick={()=>{updateTask(task.id,'待审核',`V${task.version+1} 已提交审核${comment ? `：${comment}` : ''}`,true);setComment('');setModal('')}}>提交新版本</button>}{task.reviewerId===actor.id&&!project.archived&&task.state==='待审核'&&<><button className={btn} onClick={()=>{if(!comment.trim()){setNotice('退回时请填写原因。');return}updateTask(task.id,'待修改',`V${task.version} 已退回：${comment}`);setComment('');setModal('')}}>退回修改</button><button className={primaryBtn} onClick={()=>{if(task.state!=='待审核'){setNotice('仅待审核成果可通过。');return}updateTask(task.id,'已完成',`V${task.version} 审核通过`);setComment('');setModal('')}}>审核通过</button></>}</div></div>}
      {modal==='publish'&&<form className="mt-5 flex flex-col gap-4" onSubmit={e=>{e.preventDefault();setBrand('已发布');setModal('');setNotice('已登记发布记录。')}}><label className="text-xs font-medium">发布链接<input type="url" required placeholder="https://" className="mt-2 w-full rounded-md border border-border p-3"/></label><button className={`${primaryBtn} self-end`}>保存发布记录</button></form>}
      {modal==='newTask'&&<form className="mt-5 flex flex-col gap-4" onSubmit={e=>{e.preventDefault();if(!newName.trim()||!taskOwner)return;setTasks(old=>[...old,{id:Date.now(),name:newName,project:project.name,owner:ops.person(taskOwner)?.name||'',ownerId:taskOwner,reviewer:greeting,reviewerId:actor.id,date:'待确定',state:'待开始',version:0,history:[]}]);setNewName('');setModal('');setNotice('任务已创建。')}}><label className="text-xs font-medium">任务名称<input required value={newName} onChange={e=>setNewName(e.target.value)} className="mt-2 w-full rounded-md border border-border p-3"/></label><label className="text-xs font-medium">执行设计师<select required value={taskOwner} onChange={e=>setTaskOwner(e.target.value)} className="mt-2 w-full rounded-md border border-border p-3"><option value="">选择已参与项目的本组设计师</option>{ops.actors.filter(m=>(actor.teamId===project.teamId?project.memberIds:project.backMemberIds).includes(m.id)&&m.teamId===actor.teamId).map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label><p className="text-xs text-muted-foreground">若没有可选人员，请先在协作概览的项目成员中安排参与人。</p><button className={`${primaryBtn} self-end`}>创建任务</button></form>}
    </div></div>}
  </div>
}
