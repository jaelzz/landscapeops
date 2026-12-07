export type Role = '项目经理' | '前期组长' | '设计师' | '后期负责人' | '后期设计师' | '商务人员' | '宣传执行' | '宣传负责人' | '系统管理员' | '知识管理'
export const departments: { id: string; name: string; roles: Role[] }[] = [
  { id: 'business', name: '商务部门', roles: ['商务人员'] },
  { id: 'management', name: '管理部门', roles: ['项目经理', '系统管理员', '知识管理'] },
  { id: 'design', name: '设计部门', roles: ['前期组长', '后期负责人', '设计师', '后期设计师'] },
  { id: 'brand', name: '宣传部门', roles: ['宣传负责人', '宣传执行'] },
]
export const roleLabel = (role: Role) => role === '项目经理' ? '项目管理' : role === '系统管理员' ? '系统管理' : role === '设计师' ? '前期设计师' : role
export type Education = { school: string; degree: string; major: string; graduated: string }
export type Experience = { company: string; position: string; start: string; end: string; description: string }
export type ContractPlan = { confirmed: boolean; handoffDate: string; contractNodes: Record<string,string> }
export type Attachment = { id: string; name: string; size: number; type: string }
export type Member = { deleted?: boolean; id: string; name: string; role: Role; teamId: string; title: string; years: number; skills: string[]; active?: boolean; email?: string; phone?: string; age?: number; education?: Education[]; experience?: Experience[]; profileVersion?: 1; mockProfile?: boolean }
export type Team = { id: string; name: string; leaderId: string; kind: 'front' | 'back'; active?: boolean }
export type Milestone = { id: string; name: string; date: string; done: boolean }
export type Stage = { color?: string; id: string; name: string; start: string; end: string; kind: 'front' | 'back'; nodes: Milestone[] }
export type Project = { removedStages?: Stage[]; id: string; name: string; client: string; group: string; teamId: string; stage: string; state: string; date: string; progress: number; archived?: boolean; deadline: string; phase: 'business' | 'front' | 'back' | 'support'; handedOver: boolean; stages: Stage[]; memberIds: string[]; backTeamId: string; backMemberIds: string[]; plan?: ContractPlan }
export type Minutes = { attachments?: Attachment[]; draft: string; state: '待撰写' | '草稿' | '待组长确认' | '已退回' | '已确认'; feedback: string; official: string; versions: { attachments?: Attachment[]; text: string; date: string; reviewer: string }[] }
export type Meeting = { id: string; projectId: string; stageId: string; title: string; kind: '启动会' | '阶段汇报' | '交接会' | '施工协调'; start: string; end: string; url: string; attendees: string[]; clients: string; recorderId: string; reviewerId: string; status: '待召开' | '已结束'; minutes: Minutes }
export type Request = { id: string; projectId: string; kind: '前期完成' | '项目归档'; applicantId: string; note: string; status: '待审核' | '已通过' | '已退回'; decision: string; date: string }
export type WorkTask = { id: number; name: string; project: string; owner: string; reviewer: string; ownerId: string; reviewerId: string; date: string; state: string; version: number; history: string[] }
export type AuditEntry = { id: string; date: string; actor: string; action: string; items: string[] }
export type MemberHandoff = { id: string; projectId: string; memberId: string; fromTeamId: string; receivingTeamId: string; workKeys: string[]; status: '待组长分配' | '已交接'; receiverId?: string; createdAt: string; resolvedAt?: string }
export type ProjectTransfer = { projectId: string; teamId: string; side: 'front' | 'back'; note: string }
export type BusinessFollowup = {id:string;date:string;kind:string;content:string}
export type BidItem = {id:string;name:string;status:'待办理'|'待盖章'|'已完成'}
export type BusinessRecord = {projectType?:string;location?:string;source?:string;nextAction?:string;nextDate?:string;followups?:BusinessFollowup[];bidItems?:BidItem[];bidOutcome?:'进行中'|'已中标'|'未中标';bidReview?:string;id:string;name:string;client:string;contact:string;description:string;ownerId:string;status:'跟进中'|'投标准备'|'投标中'|'未中标'|'合同洽谈'|'已签约'|'已停止'; bidDeadline:string;bidRequirements:string;compensation:'有'|'无'|'待确认';contractAmount:number;contractDate:string;contractScope:string;contractDeadline:string;paymentPlan:string;payments:{id:string;date:string;amount:number;note:string}[];handoffs:{id:string;type:'投标'|'签约';status:'待接收'|'已接收'|'已退回';note:string;feedback:string;createdAt:string}[];projectId:string}
export type BusinessResource = {id:string;type:'客户与联系人'|'案例库'|'资质与模板库';name:string;category:string;contact:string;detail:string;ownerId:string}
export type OpsState = { businessExamplesEnriched?:boolean; businessSeeded?:boolean; resourcesSeeded?:boolean; businessResources?:BusinessResource[]; business?: BusinessRecord[]; meetingHistory?: (Meeting & { removedAt: string; reason: string })[]; version: 4; projects: Project[]; meetings: Meeting[]; requests: Request[]; teams: Team[]; people: Member[]; tasks: WorkTask[]; audit: AuditEntry[]; memberHandoffs?: MemberHandoff[] }
export const TODAY = '2026-12-07'
export const teams: Team[] = [...Array.from({ length: 6 }, (_, i) => ({ id: `D0${i + 1}`, name: `设计${'一二三四五六'[i]}组`, leaderId: `D0${i + 1}-01`, kind: 'front' as const })), { id: 'P01', name: '后期施工图组', leaderId: 'P01-01', kind: 'back' }]
const memberNames = [['陈嘉','林予安','周可','宋禾','顾青'],['陆川','江宁','苏珊','温知','郑远'],['许砚','李念','陈诺','夏青','傅言'],['唐越','梁悦','何然','沈一','方禾'],['程景','叶溪','秦安','林舒','江澄'],['赵序','吴优','陈希','周望','陆遥'],['沈言','许宁','赵朗','周沐','唐知','陈序','顾宁','宋远']]
export const members: Member[] = teams.flatMap((t, i) => memberNames[i].map((name, j) => ({ id: `${t.id}-0${j + 1}`, name, role: (t.kind === 'front' ? j === 0 ? '前期组长' : '设计师' : j === 0 ? '后期负责人' : '后期设计师') as Role, teamId: t.id, title: j === 0 ? t.kind === 'front' ? '前期设计组长' : '后期施工图负责人' : t.kind === 'front' ? ['景观设计师','方案设计师','植物设计师','效果表现设计师'][j - 1] : ['施工图设计师','结构协调设计师','铺装设计师','水景设计师','植物施工图设计师','材料设计师','现场配合设计师'][j - 1], years: j === 0 ? 9 + i % 3 : 2 + (i + j) % 6, skills: t.kind === 'front' ? ['商业景观','概念方案',j % 2 ? '空间推敲' : '方案深化'] : ['施工图设计',j % 2 ? '现场协调' : '节点详图','材料工艺'] })))
export const actors: Member[] = [{ id: 'PM01', name: '周明远', role: '项目经理', teamId: '', title: '项目经理', years: 12, skills: ['项目统筹'] }, ...members, ...(['商务人员','宣传执行','宣传负责人','系统管理员'] as Role[]).map((role, i) => ({ id: `O0${i}`, name: ['何沐','叶知','陆青','系统管理员'][i], role, teamId: '', title: role, years: 5, skills: [] })), { id: 'KM01', name: '知识管理', role: '知识管理', teamId: '', title: '知识管理', years: 0, skills: [] }]
export const isManager = (a: Member) => a.role === '项目经理' || a.role === '系统管理员'
export const isLeader = (a: Member) => a.role === '前期组长' || a.role === '后期负责人'
export const person = (id: string) => actors.find(a => a.id === id)
export const teamName = (id: string) => teams.find(t => t.id === id)?.name || id
export const addDays = (day: string, n: number) => { const d = new Date(`${day}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10) }
export const dayDiff = (a: string, b: string) => Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / 86400000)
export const shortDate = (date: string) => date.slice(5, 10).replace('-', '.')
export const uid = () => globalThis.crypto.randomUUID()
export const blankMinutes = (): Minutes => ({ draft: '', state: '待撰写', feedback: '', official: '', versions: [] })

function makeStages(offset: number, completed: number): Stage[] {
  const definitions = [['business','商务沟通',8],['bid','投标',14],['concept','概念设计',28],['detail','深化设计',35],['drawing','施工图设计',35],['support','施工配合',55]] as const
  let cursor = addDays(TODAY, offset)
  return definitions.map(([id, name, length], index) => {
    const start = cursor, end = addDays(cursor, length - 1)
    cursor = addDays(end, 1)
    const nodeNames = index === 0 ? ['确认启动'] : index === 1 ? ['投标交付','中标确认'] : index < 5 ? [`${name} 50%`,`${name} 100%`] : ['施工配合完成']
    return { id, name, start, end, kind: index < 4 ? 'front' : 'back', nodes: nodeNames.map((name, k) => ({ id: `${id}-${k}`, name, date: k === nodeNames.length - 1 ? end : addDays(start, Math.floor(length / 2)), done: index < completed })) }
  })
}
export function createProject(id: string, name: string, client: string, teamId: string, offset = 0, completed = 0): Project {
  const stages = makeStages(offset, completed)
  return syncProject({ id, name, client, group: teamName(teamId), teamId, stage: '', state: '进行中', date: '', progress: 0, deadline: stages[5].end, phase: completed === 0 ? 'business' : completed >= 5 ? 'support' : completed >= 4 ? 'back' : 'front', handedOver: completed >= 4, stages, memberIds: [], backTeamId: 'P01', backMemberIds: [], plan: { confirmed: completed > 0, handoffDate: stages[3].end, contractNodes: Object.fromEntries(stages.flatMap(s=>s.nodes).map(n=>[n.id,n.date])) } })
}
export function syncProject(p: Project): Project {
  const unfinished = p.stages.flatMap(s => s.nodes).filter(n => !n.done)
  const current = p.stages.find(s => s.nodes.some(n => !n.done))
  const count = p.stages.flatMap(s => s.nodes).length
  const awaitingHandoff = !!p.stages.length && p.stages.some(s=>s.kind==='back') && !p.handedOver && p.stages.filter(s => s.kind === 'front').every(s => s.nodes.every(n => n.done))
  return { ...p, stage: p.archived ? '已结项' : !p.stages.length ? '待编制排期' : awaitingHandoff ? '待前后期交接' : current?.name || '待归档', date: unfinished[0]?.date || p.deadline, progress: count ? Math.round((count - unfinished.length) / count * 100) : 0, state: p.archived ? '已归档' : awaitingHandoff ? '待交接' : current?.id === 'business' ? '商务沟通中' : '进行中' }
}
const projectNames = [
  ['上海滨江里商业综合体','苏州河畔商业投标项目','南京云岸生活中心','无锡运河里街区'],
  ['杭州云栖商业街区','宁波海曙城市广场','嘉兴湖畔商业公园'],
  ['深圳湾汇购物中心','广州云境商业街','珠海海岸生活港','佛山岭南里更新'],
  ['成都星河广场景观更新','重庆山城里商业街','西安曲江生活中心'],
  ['武汉江岸城市客厅','长沙星悦商业公园','郑州绿谷购物中心','合肥新站商业街'],
  ['北京望京街区更新','天津滨海文化商业街','济南泉畔生活中心'],
]
export function initialState(): OpsState {
  const projects = projectNames.flatMap((names, i) => names.map((name, j) => {
    const completed = [3,0,2,1,4,2,1,2,3,1,0,3,2,1,5,2,0,1,2,3,1][projectNames.slice(0,i).flat().length+j]
    const offset = completed === 0 ? -2 : completed === 1 ? -13 : completed === 2 ? -30 : completed === 3 ? -68 : completed === 4 ? -95 : -130
    const specialId = name === '上海滨江里商业综合体' ? 'LS-2026-018' : name === '苏州河畔商业投标项目' ? 'LS-2026-021' : name === '杭州云栖商业街区' ? 'LS-2026-016' : `LS-2026-${String(30 + i * 5 + j).padStart(3,'0')}`
    return createProject(specialId, name, ['远山商业集团','云栖置业','融汇商业','城市更新发展有限公司'][j], `D0${i + 1}`, offset + j * 2, completed)
  }))
  const p = projects[0]
  const meetings: Meeting[] = [
    { id: 'MT-001', projectId: p.id, stageId: 'detail', title: '滨江里 · 深化设计 50% 汇报', kind: '阶段汇报', start: `${TODAY}T14:00`, end: `${TODAY}T15:30`, url: '', attendees: ['PM01',...members.filter(m => m.teamId === 'D01').map(m => m.id)], clients: '王总｜甲方项目负责人\n李经理｜设计管理部', recorderId: 'D01-02', reviewerId: 'D01-01', status: '待召开', minutes: blankMinutes() },
    { id: 'MT-002', projectId: projects[1].id, stageId: 'business', title: '苏州河畔 · 项目启动会', kind: '启动会', start: `${addDays(TODAY,1)}T10:00`, end: `${addDays(TODAY,1)}T11:00`, url: '', attendees: ['PM01',...members.filter(m => m.teamId === 'D01').map(m => m.id)], clients: '', recorderId: 'D01-03', reviewerId: 'D01-01', status: '待召开', minutes: blankMinutes() },
    { id: 'MT-003', projectId: p.id, stageId: 'concept', title: '滨江里 · 概念设计 100% 汇报', kind: '阶段汇报', start: `${addDays(TODAY,-3)}T14:00`, end: `${addDays(TODAY,-3)}T15:30`, url: '', attendees: ['PM01',...members.filter(m => m.teamId === 'D01').map(m => m.id)], clients: '王总｜甲方项目负责人', recorderId: 'D01-02', reviewerId: 'D01-01', status: '已结束', minutes: { ...blankMinutes(), state: '待组长确认', draft: '一、会议结论\n甲方确认概念方案总体方向，保留中央开放空间。\n\n二、修改事项\n深化入口铺装与夜景照明；补充商业外摆与人行动线关系。\n\n三、后续安排\n设计一组推进深化设计，于下一轮汇报提交节点详图。' } },
  ]
  return migrateState({ version: 3, projects, meetings, requests: [] })
}
export function teamProjects(state: OpsState, teamId: string) { return state.projects.filter(p => !p.archived && (p.teamId === teamId || p.backTeamId === teamId && p.handedOver)) }
export function canSeeProject(p: Project, actor: Member) {
  if (actor.active === false || actor.role === '知识管理') return false
  if (isManager(actor) || !actor.teamId && !['设计师','后期设计师','前期组长','后期负责人'].includes(actor.role)) return true
  return isLeader(actor) ? actor.teamId === p.teamId || actor.teamId === p.backTeamId && p.handedOver : p.memberIds.includes(actor.id) && actor.teamId === p.teamId || p.handedOver && p.backMemberIds.includes(actor.id) && actor.teamId === p.backTeamId
}
export function canEditStage(p: Project, s: Stage, a: Member) { return !p.archived && (isManager(a) || isLeader(a) && (s.kind === 'front' ? a.teamId === p.teamId : a.teamId === p.backTeamId && p.handedOver)) }
export function approvalStatus(state: OpsState, p: Project, kind: Request['kind']) { return state.requests.filter(r => r.projectId === p.id && r.kind === kind).at(-1)?.status }
export const isComplete = (p: Project, stageId: string) => !!p.stages.find(s => s.id === stageId)?.nodes.every(n => n.done)
export const frontComplete = (p: Project) => p.stages.filter(s => s.kind === 'front').every(s => s.nodes.every(n => n.done))
export const archiveReady = (state: OpsState, p: Project) => !!p.stages.length && (p.handedOver || !p.stages.some(s=>s.kind==='back')) && p.stages.every(s => s.nodes.every(n => n.done)) && state.meetings.filter(m => m.projectId === p.id).every(m => m.status === '已结束' && m.minutes.state === '已确认')
export function canRequest(state: OpsState, p: Project, a: Member, kind: Request['kind']) {
  const last = approvalStatus(state, p, kind)
  if (p.archived || last === '待审核' || last === '已通过') return false
  return kind === '前期完成' ? a.role === '前期组长' && a.teamId === p.teamId && p.stages.some(s=>s.kind==='back') && frontComplete(p) && !p.handedOver : (a.role === '后期负责人' && a.teamId === p.backTeamId || !p.stages.some(s=>s.kind==='back') && a.role==='前期组长' && a.teamId===p.teamId) && archiveReady(state,p)
}
export function canScheduleHandoff(state: OpsState, p: Project) { return !p.archived && p.stages.some(s=>s.kind==='back') && !p.handedOver && approvalStatus(state, p, '前期完成') === '已通过' && !state.meetings.some(m => m.projectId === p.id && m.kind === '交接会') }
export type ScheduleCommand =
  | {type:'deletePerson'; id:string; replacementId:string}
  | {type:'deleteMeeting'; id:string; reason:string}
  | {type:'moveStage'; projectId:string; stageId:string; days:number}
  | {type:'moveNode'; projectId:string; stageId:string; nodeId:string; days:number}
  | {type:'moveMeeting'; id:string; days:number}
  | {type:'flow'; projectId:string; stages:Stage[]; reason:string}
  | {type:'createScheduledProject'; project:Project}
export type BusinessCommand = {type:'businessDelete';id:string} | {type:'resourceSave';resource:BusinessResource} | {type:'resourceDelete';id:string} | {type:'businessSave';record:BusinessRecord} | {type:'businessSubmit';id:string;kind:'投标'|'签约';note:string} | {type:'businessReceive';id:string;handoffId:string;accept:boolean;teamId:string;feedback:string}
export type Command = OrgCommand | ScheduleCommand | BusinessCommand
  | { type: 'projectPlan'; projectId: string; stages: Stage[]; deadline: string; handoffDate: string; contractNodes: Record<string,string>; confirmContract: boolean; revisionNote: string }
  | { type: 'stage'; projectId: string; stage: Stage; deadline: string }
  | { type: 'milestone'; projectId: string; stageId: string; nodeId: string }
  | { type: 'meeting'; meeting: Meeting }
  | { type: 'endMeeting'; id: string }
  | { type: 'minutes'; id: string; text: string; attachments?: Attachment[]; submit: boolean }
  | { type: 'reviewMinutes'; id: string; approve: boolean; feedback: string }
  | { type: 'request'; projectId: string; kind: Request['kind']; note: string; id: string }
  | { type: 'reviewRequest'; id: string; approve: boolean; note: string }
function assert(condition: unknown, message: string): asserts condition { if (!condition) throw new Error(message) }
export function applyCommand(state: OpsState, actor: Member, c: Command): OpsState {
  if (c.type==='deletePerson'||c.type==='deleteMeeting'||c.type==='moveStage'||c.type==='moveNode'||c.type==='moveMeeting'||c.type==='flow'||c.type==='createScheduledProject') return applyScheduleCommand(state,actor,c as ScheduleCommand)
  if(c.type==='businessSave'||c.type==='businessSubmit'||c.type==='businessReceive'||c.type==='businessDelete'||c.type==='resourceSave'||c.type==='resourceDelete') return applyBusinessCommand(state,actor,c)
  if (c.type === 'projectPlan') return applyProjectPlan(state,actor,c)
  if (c.type === 'organization' || c.type === 'projectMembers' || c.type === 'transferProject' || c.type === 'tasks') return applyOrgCommand(state, actor, c as OrgCommand)
  const next = structuredClone(state)
  const person = (id: string) => next.people.find(m => m.id === id)
  const leaderId = (id: string) => next.teams.find(t => t.id === id)?.leaderId || ''
  assert(next.people.some(m => m.id === actor.id && m.active !== false && m.role === actor.role && m.teamId === actor.teamId), '人员身份已变化，请重新登录。')
  if (c.type === 'stage' || c.type === 'milestone' || c.type === 'request') {
    const p = next.projects.find(p => p.id === c.projectId)
    if (!p) throw new Error('项目不存在。')
    assert(!p.archived, '已归档项目为只读。')
    if (c.type === 'stage') {
      const old = p.stages.find(s => s.id === c.stage.id)
      assert(old && canEditStage(p, old, actor), '只有项目经理或负责小组的组长可以调整此阶段。')
      const datePattern = /^\d{4}-\d{2}-\d{2}$/
      assert([c.stage.start,c.stage.end,c.deadline,...c.stage.nodes.map(n => n.date)].every(d => datePattern.test(d) && !Number.isNaN(Date.parse(d))), '请填写完整日期。')
      assert(c.stage.start <= c.stage.end, '阶段结束日期不能早于开始日期。')
      assert(c.stage.nodes.every(n => n.date >= c.stage.start && n.date <= c.stage.end), '交付节点必须在阶段起止日期内。')
      assert(c.stage.nodes.every((n,i,all) => i === 0 || all[i-1].date <= n.date), '50% 节点不能晚于 100% 节点。')
      assert(p.stages.every(s => (s.id === c.stage.id ? c.stage.end : s.end) <= c.deadline), '项目截止日期不能早于任何阶段的结束日期。')
      // Dates can overlap for realistic parallel preparation. Completion is guarded separately.
      p.stages = p.stages.map(s => s.id === c.stage.id ? { ...s, start: c.stage.start, end: c.stage.end, nodes: s.nodes.map(n => ({ ...n, date: c.stage.nodes.find(v => v.id === n.id)?.date || n.date })) } : s)
      if (p.plan?.confirmed) assert(c.deadline === p.deadline, '项目总截止日期已确定，请由项目管理在总计划中修订。')
      p.deadline = c.deadline
      if (p.plan) validateProjectPlan(p)
    } else if (c.type === 'milestone') {
      const s = p.stages.find(s => s.id === c.stageId), n = s?.nodes.find(n => n.id === c.nodeId)
      assert(s && n && canEditStage(p, s, actor), '当前角色不能确认此节点。')
      assert(!n.done, '该节点已完成。')
      assert(s.id !== 'business', '请由项目经理安排并完成启动会，确认项目启动。')
      assert(s.kind !== 'back' || p.handedOver, '完成前后期交接会后，才能确认后期成果。')
      const all = p.stages.flatMap(s => s.nodes)
      assert(all.slice(0, all.findIndex(v => v.id === n.id)).every(v => v.done), '请先完成前序交付节点。')
      n.done = true
      if (s.id === 'drawing' && s.nodes.every(n => n.done)) p.phase = 'support'
    } else {
      assert(canRequest(next,p,actor,c.kind), '请完成对应成果节点，并由负责组长提交申请；不能重复提交。')
      assert(c.note.trim(), '请填写成果说明或归档说明。')
      next.requests.push({ id: c.id, projectId: p.id, kind: c.kind, applicantId: actor.id, note: c.note.trim(), status: '待审核', decision: '', date: new Date().toISOString() })
    }
    Object.assign(p,syncProject(p))
  } else if (c.type === 'meeting') {
    const m = c.meeting, p = next.projects.find(p => p.id === m.projectId), old = next.meetings.find(v => v.id === m.id)
    assert(isManager(actor) && p && !p.archived, '请由项目经理为未归档项目安排会议。')
    assert(!old || old.projectId===m.projectId && old.kind===m.kind, '已有会议的项目与业务类型不能改变。')
    assert(m.title.trim() && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(m.start) && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(m.end) && m.end > m.start, '请填写会议名称，并确保结束时间晚于开始时间。')
    assert(!m.url || /^https?:\/\//i.test(m.url), '会议链接应为 http 或 https 地址。')
    assert(p.stages.some(s => s.id === m.stageId), '请选择关联阶段。')
    const writer = person(m.recorderId), reviewer = person(m.reviewerId)
    const historicResponsibility=old?.status==='已结束'&&old.recorderId===m.recorderId&&old.reviewerId===m.reviewerId
    if(!historicResponsibility){
    assert(writer && ['设计师','后期设计师'].includes(writer.role) && m.attendees.includes(writer.id), '请从内部参会设计师中指定纪要负责人。')
    assert(reviewer && isLeader(reviewer) && writer.teamId === reviewer.teamId && reviewer.id === leaderId(writer.teamId), '纪要确认人应为撰写人的组长。')
    assert(m.attendees.includes(reviewer.id), '请将纪要确认人加入内部参会人员。')

    assert(writer.teamId === p.teamId || writer.teamId === p.backTeamId && (p.handedOver || m.kind === '交接会'), '纪要负责人需来自项目相关小组。')
    assert((writer.teamId === p.teamId ? p.memberIds : p.backMemberIds).includes(writer.id), '纪要负责人须为组长安排的项目成员。')
    }
    assert(m.attendees.every(id => person(id) && (person(id)?.active !== false || old?.status==='已结束' && old.attendees.includes(id))), '参会人员不存在或已离职。')
    assert(m.attendees.every(id => { if(old?.status==='已结束'&&old.attendees.includes(id))return true;const a = person(id)!; return !a.teamId || a.teamId === p.teamId || a.teamId === p.backTeamId && (p.handedOver || m.kind === '交接会') }), '不能邀请无关小组的设计人员。')
    if (m.kind === '交接会' && old?.status!=='已结束') {
      assert(p.handedOver === false && approvalStatus(next,p,'前期完成') === '已通过', '前期完成申请通过后才能安排交接会。')
      assert(!next.meetings.some(v => v.id !== m.id && v.projectId === p.id && v.kind === '交接会'), '该项目已有交接会。')
      assert(m.attendees.some(id => person(id)?.role === '项目经理' && person(id)?.active !== false) && m.attendees.includes(leaderId(p.teamId)) && m.attendees.includes(leaderId(p.backTeamId)), '交接会需要项目经理、前期组长和后期负责人参加。')
    }
    if (m.kind === '启动会' && old?.status!=='已结束') {
      assert(p.phase === 'business' && !next.meetings.some(v => v.id !== m.id && v.projectId === p.id && v.kind === '启动会'), '该项目已启动或已有启动会。')
      assert(m.attendees.some(id => person(id)?.role === '项目经理' && person(id)?.active !== false) && m.attendees.includes(leaderId(p.teamId)), '启动会需要项目经理和前期组长参加。')
    }
    assert(m.kind !== '启动会' || m.stageId === 'business', '启动会应关联商务沟通阶段。')
    assert(m.kind !== '交接会' || m.stageId === (p.stages.filter(s=>s.kind==='front').at(-1)?.id||p.stages[0]?.id), '交接会应关联最后一个前期环节（没有前期环节时关联首个后期环节）。')
    const minutes=structuredClone(old?.minutes||blankMinutes())
    if(old && (old.recorderId!==m.recorderId || old.reviewerId!==m.reviewerId) && minutes.state==='待组长确认') minutes.state='草稿'
    const saved = { ...m, minutes, status: old?.status || '待召开' as const }
    audit(next,actor,`${old?'修改':'安排'}会议 · ${m.title}`,[`${old?old.start+' → ':''}${m.start} — ${m.end}`,`参会：${m.attendees.map(id=>person(id)?.name||id).join('、')}`,'正式纪要及已完成的启动 / 交接状态保留。'])
    next.meetings = old ? next.meetings.map(v => v.id === old.id ? saved : v) : [...next.meetings,saved]
  } else if (c.type === 'reviewRequest') {
    const r = next.requests.find(r => r.id === c.id)
    assert(isManager(actor) && r && r.status === '待审核', '当前申请不可审核。')
    assert(c.approve || c.note.trim(), '退回时请填写原因。')
    r.status = c.approve ? '已通过' : '已退回'; r.decision = c.note.trim()
    const p = next.projects.find(p => p.id === r.projectId)!
    if (c.approve && r.kind === '项目归档') assert(archiveReady(next,p), '请先完成全部阶段、会议与纪要确认，再归档项目。')
    if (c.approve && r.kind === '项目归档') { p.archived = true; Object.assign(p,syncProject(p)) }
  } else {
    const m = next.meetings.find(m => m.id === c.id)
    assert(m, '会议不存在。')
    const p = next.projects.find(p => p.id === m.projectId)!
    assert(!p.archived, '已归档项目为只读。')
    if (c.type === 'endMeeting') {
      assert(isManager(actor) && m.status === '待召开', '请由项目经理确认会议已召开。')
      m.status = '已结束'
      if (m.kind === '启动会') { p.phase = 'front'; p.stages.find(s=>s.id==='business')?.nodes.forEach(n => { n.done = true }); Object.assign(p,syncProject(p)) }
      if (m.kind === '交接会') { assert(approvalStatus(next,p,'前期完成') === '已通过', '前期完成尚未通过审核。'); p.handedOver = true; p.phase = 'back'; Object.assign(p,syncProject(p)) }
    } else if (c.type === 'minutes') {
      assert(canSeeProject(p,actor) && m.status === '已结束' && actor.id === m.recorderId && m.minutes.state !== '待组长确认', '仅纪要负责人可以在会后编辑或提交纪要。')
      assert(!c.submit || c.text.trim() || (c.attachments||m.minutes.attachments)?.length, '请填写纪要或上传纪要文件再提交。')
      if(c.attachments) { assert(c.attachments.every(a=>a.id&&a.name&&a.size>0&&a.size<=10*1024*1024),'纪要附件信息无效。');m.minutes.attachments=structuredClone(c.attachments) }
      m.minutes.draft = c.text
      m.minutes.state = c.submit ? '待组长确认' : '草稿'
      m.minutes.feedback = ''
    } else if (c.type === 'reviewMinutes') {
      assert(canSeeProject(p,actor) && actor.id === m.reviewerId && m.minutes.state === '待组长确认', '仅指定组长可以确认待审纪要。')
      assert(c.approve || c.feedback.trim(), '请填写退回意见。')
      m.minutes.state = c.approve ? '已确认' : '已退回'; m.minutes.feedback = c.feedback
      if (c.approve) { m.minutes.official = m.minutes.draft || '会议纪要详见正式版附件。'; m.minutes.versions.push({ attachments: structuredClone(m.minutes.attachments||[]), text: m.minutes.draft, date: new Date().toISOString(), reviewer: actor.name }) }
    }
  }
  return next
}


const seedTasks = [
  { id: 1, name: '主入口景观方案深化', project: '上海滨江里商业综合体', owner: '林予安', reviewer: '陈嘉', date: '12月09日', state: '待修改', version: 1, history: ['V1 已提交审核', '组长退回：请优化入口铺装与植物层次'] },
  { id: 2, name: '中庭节点效果图设计', project: '上海滨江里商业综合体', owner: '周可', reviewer: '陈嘉', date: '12月10日', state: '待审核', version: 2, history: ['V1 已通过', 'V2 已提交审核'] },
  { id: 3, name: '概念方案汇报文本整合', project: '上海滨江里商业综合体', owner: '林予安', reviewer: '陈嘉', date: '12月12日', state: '进行中', version: 0, history: [] },
  { id: 4, name: '商业街区铺装施工图', project: '杭州云栖商业街区', owner: '许宁', reviewer: '沈言', date: '12月15日', state: '进行中', version: 0, history: [] },
]

export type OrgCommand =
  | { type: 'organization'; teams: Team[]; people: Member[]; projectTransfers?: ProjectTransfer[] }
  | { type: 'projectMembers'; projectId: string; memberIds: string[]; assignments: Record<string, string> }
  | { type: 'transferProject'; projectId: string; teamId: string; side: 'front' | 'back'; note: string }
  | { type: 'tasks'; tasks: WorkTask[] }

export function migrateState(raw: unknown): OpsState {
  const data = raw as OpsState
  assert(data && [3,4].includes(data.version) && Array.isArray(data.projects) && data.projects.every(p => p.id && Array.isArray(p.stages)) && Array.isArray(data.meetings) && Array.isArray(data.requests), '本地数据格式不匹配')
  if (data.version === 4) {
    assert(Array.isArray(data.people) && Array.isArray(data.teams) && Array.isArray(data.tasks) && Array.isArray(data.audit), '人员数据格式不匹配')
    return enrichState(structuredClone(data))
  }
  const next = structuredClone(data)
  next.version = 4; next.people = structuredClone(actors); next.teams = structuredClone(teams); next.audit = []
  next.tasks = seedTasks.filter(t => next.projects.some(p => p.name === t.project)).map(t => ({ ...t, ownerId: actors.find(m => m.name === t.owner)?.id || '', reviewerId: actors.find(m => m.name === t.reviewer)?.id || '' }))
  next.projects.forEach((p, i) => {
    const pool = members.filter(m => m.teamId === p.teamId && !isLeader(m))
    p.memberIds = pool.filter((_, j) => (j + i) % 4 < (i % 2 ? 3 : 2)).map(m => m.id)
    p.backTeamId = 'P01'; p.backMemberIds = p.handedOver ? ['P01-02','P01-03'] : []
    const required = [...next.tasks.filter(t => t.project === p.name).map(t => t.ownerId), ...next.meetings.filter(m => m.projectId === p.id).map(m => m.recorderId)]
    for (const id of required) {
      const member = next.people.find(m => m.id === id)
      if (!member || isLeader(member)) continue
      const ids = member.teamId === p.teamId ? p.memberIds : p.backMemberIds
      if (!ids.includes(id)) ids.push(id)
    }
  })
  return enrichState(next)
}

export function projectPeople(state: OpsState, p: Project, side: 'front' | 'back') {
  const ids = side === 'front' ? p.memberIds : p.backMemberIds
  const teamId = side === 'front' ? p.teamId : p.backTeamId
  return state.people.filter(m => m.active !== false && m.teamId === teamId && (ids.includes(m.id) || isLeader(m)))
}
export function pendingWork(state: OpsState, p: Project, teamId: string) {
  const lead = state.teams.find(t => t.id === teamId)?.leaderId
  const side = p.teamId === teamId ? 'front' : 'back'
  return [
    ...state.tasks.filter(t => t.project === p.name && t.state !== '已完成' && (t.reviewerId === lead || state.people.find(m => m.id === t.reviewerId)?.teamId === teamId)).map(t => ({ key: `task:${t.id}`, title: t.name, ownerId: t.ownerId, reviewerId: t.reviewerId, kind: '设计任务' })),
    ...state.meetings.filter(m => m.projectId === p.id && (m.status === '待召开' || m.minutes.state !== '已确认') && (m.reviewerId === lead || state.people.find(a => a.id === m.reviewerId)?.teamId === teamId || (side === 'front' ? ['business','bid','concept','detail'].includes(m.stageId) : ['drawing','support'].includes(m.stageId)) && !m.reviewerId)).map(m => ({ key: `meeting:${m.id}`, title: m.title, ownerId: m.recorderId, reviewerId: m.reviewerId, kind: '会议与纪要' })),
  ]
}
function audit(state: OpsState, actor: Member, action: string, items: string[]) {
  state.audit.unshift({ id: uid(), date: new Date().toISOString(), actor: actor.name, action, items })
}
function putAssignment(state: OpsState, key: string, ownerId: string, reviewerId: string) {
  if (key.startsWith('task:')) {
    const task = state.tasks.find(t => `task:${t.id}` === key)!
    if (task.ownerId !== ownerId || task.reviewerId !== reviewerId) {
      const owner = state.people.find(m => m.id === ownerId)?.name || '待组长分配'
      const reviewer = state.people.find(m => m.id === reviewerId)?.name || '待分配'
      task.history.push(`责任调整：${task.owner || '待分配'} → ${owner}；审核 ${task.reviewer} → ${reviewer}`)
      if (task.ownerId !== ownerId && task.state === '待审核') task.state = '待修改'
      Object.assign(task, { ownerId, reviewerId, owner, reviewer })
    }
  } else {
    const m = state.meetings.find(m => `meeting:${m.id}` === key)!
    if (m.recorderId !== ownerId && m.minutes.state === '待组长确认') m.minutes.state = '草稿'
    m.recorderId = ownerId; m.reviewerId = reviewerId
    if (m.status === '待召开') m.attendees = [...new Set([...m.attendees, ownerId, reviewerId].filter(Boolean))]
  }
}

function applyOrgCommand(state: OpsState, actor: Member, c: OrgCommand): OpsState {
  let next = structuredClone(state)
  const actual = next.people.find(m => m.id === actor.id && m.active !== false)
  assert(actual && actual.role === actor.role && actual.teamId === actor.teamId, '人员身份已变化，请重新登录。')
  if (c.type === 'organization') {
    for (const transfer of c.projectTransfers || []) next = applyOrgCommand(next, actor, {type:'transferProject', ...transfer})
  }
  if (c.type === 'projectMembers') {
    const p = next.projects.find(p => p.id === c.projectId)
    assert(p && !p.archived && isLeader(actor) && [p.teamId, p.backTeamId].includes(actor.teamId) && next.teams.some(t => t.id === actor.teamId && t.leaderId === actor.id), '仅负责小组的组长可调整项目成员。')
    const ids = [...new Set(c.memberIds)]
    assert(ids.every(id => next.people.some(m => m.id === id && m.active !== false && m.teamId === actor.teamId && !isLeader(m))), '项目成员只能选择本组在职设计师，不允许跨组。')
    const work = pendingWork(next, p, actor.teamId)
    for (const item of work) {
      const assigned = c.assignments[item.key] ?? item.ownerId
      assert(!assigned || ids.includes(assigned), `「${item.title}」请改派给已选项目成员，或选择待分配。`)
      putAssignment(next, item.key, assigned, actor.id)
    }
    const previous = actor.teamId === p.teamId ? p.memberIds : p.backMemberIds
    const removed = previous.filter(id => !ids.includes(id))
    next.meetings.filter(m => m.projectId === p.id && m.status === '待召开').forEach(m => { m.attendees = m.attendees.filter(id => !removed.includes(id)) })
    if (actor.teamId === p.teamId) p.memberIds = ids; else p.backMemberIds = ids
    for (const h of pendingMemberHandoffs(next, actor.teamId).filter(h => h.projectId === p.id)) {
      const receiver = c.assignments[`handoff:${h.id}`]
      if (!receiver) continue
      assert(ids.includes(receiver), '交接接手人须为本组已选项目成员。')
      assert(h.workKeys.every(key => { const item = work.find(w => w.key === key); return !item || (c.assignments[key] ?? item.ownerId) === receiver }), '请将交接清单中的未完成工作一并改派给接手人。')
      h.status = '已交接'; h.receiverId = receiver; h.resolvedAt = new Date().toISOString()
    }
    const names = (list: string[]) => list.map(id => next.people.find(m => m.id === id)?.name || id).join('、') || '暂无成员'
    audit(next, actor, `调整项目成员 · ${p.name}`, [`原成员：${names(previous)}`, `现成员：${names(ids)}`, ...work.map(w => `${w.kind}「${w.title}」 → ${names([c.assignments[w.key] ?? w.ownerId].filter(Boolean))}`)])
  } else if (c.type === 'transferProject') {
    assert(isManager(actor), '仅项目管理可调整项目归属。')
    const p = next.projects.find(p => p.id === c.projectId), target = next.teams.find(t => t.id === c.teamId && t.active !== false)
    assert(p && !p.archived && target && target.kind === c.side, '请选择同类型的有效接收组。')
    const sourceId = c.side === 'front' ? p.teamId : p.backTeamId
    assert(sourceId !== target.id, '接收组不能与原小组相同。')
    assert(c.note.trim(), '请填写移交说明。')
    const work = pendingWork(next, p, sourceId)
    for (const h of pendingMemberHandoffs(next, sourceId).filter(h => h.projectId === p.id)) h.receivingTeamId = target.id
    const departingIds = c.side === 'front' ? p.memberIds : p.backMemberIds
    departingIds.forEach(id => addMemberHandoff(next, p.id, id, sourceId, target.id, work.filter(w => w.ownerId === id).map(w => w.key)))
    work.forEach(item => putAssignment(next, item.key, '', target.leaderId))
    next.meetings.filter(m => m.projectId === p.id && m.status === '待召开').forEach(m => {
      if (m.attendees.some(id => next.people.find(a => a.id === id)?.teamId === sourceId)) m.attendees = [...new Set([...m.attendees.filter(id => next.people.find(a => a.id === id)?.teamId !== sourceId), target.leaderId])]
    })
    if (c.side === 'front') { p.teamId = target.id; p.group = target.name; p.memberIds = [] }
    else { p.backTeamId = target.id; p.backMemberIds = [] }
    audit(next, actor, `项目移交 · ${p.name}`, [`${state.teams.find(t => t.id === sourceId)?.name} → ${target.name}`, c.note.trim(), '阶段、日期与历史成果保留；接收组组长安排成员与执行人。', ...work.map(w => `${w.kind}「${w.title}」：执行人待组长分配；审核人 ${next.people.find(m => m.id === target.leaderId)?.name}`)])
  } else if (c.type === 'organization') {
    assert(isManager(actor), '仅项目管理可调整团队与人员。')
    assert(c.people.some(m => m.role === '项目经理' && m.active !== false), '至少保留一位在职项目管理人员。')
    assert(c.people.some(m => m.id === actor.id && m.active !== false && m.role === actor.role), '不能在当前会话停用或改变自己的管理角色。')
    assert(new Set(c.people.map(m => m.id)).size === c.people.length && new Set(c.teams.map(t => t.id)).size === c.teams.length, '编号不能重复。')
    assert(state.people.every(m => c.people.some(a => a.id === m.id)) && state.teams.every(t => c.teams.some(a => a.id === t.id)), '已有人员和团队应停用归档，保留历史编号。')
    assert(c.people.every(m => m.name.trim() && m.title.trim() && m.years >= 0 && departments.some(d => d.roles.includes(m.role))), '请填写有效姓名、职务、角色和经验年限。')
    for (const m of c.people) {
      assert(m.age === undefined || Number.isInteger(m.age) && m.age >= 18 && m.age <= 80, `${m.name}：年龄需为 18–80 岁。`)
      assert(!m.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email), `${m.name}：邮箱格式不正确。`)
      assert(!m.phone || /^[+\d][\d\s()-]{6,24}$/.test(m.phone), `${m.name}：电话格式不正确。`)
      assert(!m.education?.some(e => !e.school.trim() || !e.degree.trim() || !e.major.trim() || !/^\d{4}$/.test(e.graduated)), `${m.name}：请补全学历信息。`)
      assert(!m.experience?.some(e => !e.company.trim() || !e.position.trim() || !/^\d{4}-\d{2}$/.test(e.start) || e.end && (!/^\d{4}-\d{2}$/.test(e.end) || e.end < e.start)), `${m.name}：工作经历的单位、职务或时间不完整。`)
    }
    for (const t of c.teams.filter(t => t.active !== false)) {
      assert(t.name.trim(), '请填写团队名称。')
      const leaders = c.people.filter(m => m.active !== false && m.teamId === t.id && isLeader(m))
      assert(leaders.length === 1 && leaders[0].id === t.leaderId, `「${t.name}」必须且只能有一位组长，请同时安排原组长的去向。`)
    }
    for (const m of c.people.filter(m => m.active !== false)) {
      const t = c.teams.find(t => t.id === m.teamId && t.active !== false)
      if (m.teamId) assert(t && (t.kind === 'front' ? ['前期组长','设计师'] : ['后期负责人','后期设计师']).includes(m.role), `「${m.name}」的角色与所属小组不匹配。`)
      else assert(!isLeader(m), `「${m.name}」是组长，必须安排所属小组。`)
    }
    for (const p of next.projects.filter(p => !p.archived)) {
      assert(c.teams.some(t => t.id === p.teamId && t.active !== false) && c.teams.some(t => t.id === p.backTeamId && t.active !== false), `请先移交「${p.name}」的项目归属，再停用小组。`)
    }
    const changes: string[] = []
    for (const m of c.people) {
      const old = state.people.find(a => a.id === m.id)
      if (JSON.stringify(old) !== JSON.stringify(m)) changes.push(`${m.id} ${m.name}：${old ? `${old.teamId || '未分组'} / ${roleLabel(old.role)}` : '新增'} → ${m.active === false ? '已停用' : `${m.teamId || '未分组'} / ${roleLabel(m.role)}`}；职务 ${m.title}`)
    }
    for (const m of c.people) {
      const old = state.people.find(v => v.id === m.id)
      if (old) for (const [key,label] of [['email','邮箱'],['phone','电话'],['age','年龄'],['education','学历'],['experience','工作经历']] as const) {
        if (JSON.stringify(old[key]) !== JSON.stringify(m[key])) changes.push(`${m.name}：更新${label}`)
      }
    }
    for (const t of c.teams) {
      if (JSON.stringify(state.teams.find(a => a.id === t.id)) !== JSON.stringify(t)) changes.push(`${t.id} ${t.name}：${t.active === false ? '已解散归档' : `组长 ${c.people.find(m => m.id === t.leaderId)?.name}`}`)
    }
    // Capture pending responsibility before changing the organization, then reconcile atomically.
    const assignments = next.projects.filter(p => !p.archived).flatMap(p => [p.teamId, p.backTeamId].flatMap(teamId => pendingWork(next, p, teamId).map(w => ({ p, teamId, w }))))
    for (const p of next.projects.filter(p => !p.archived)) {
      for (const teamId of [p.teamId,p.backTeamId]) {
        const ids = teamId === p.teamId ? p.memberIds : p.backMemberIds
        for (const id of ids) {
          const after = c.people.find(m => m.id === id)
          if (!after || after.active === false || after.teamId !== teamId || isLeader(after)) {
            const keys = pendingWork(next,p,teamId).filter(w => w.ownerId === id).map(w => w.key)
            addMemberHandoff(next,p.id,id,teamId,teamId,keys)
            changes.push(`${next.people.find(m => m.id === id)?.name}退出「${p.name}」，项目参与权限与 ${keys.length} 项未完成工作待原组组长安排接手人。`)
          }
        }
      }
    }
    next.people = structuredClone(c.people); next.teams = structuredClone(c.teams)
    next.projects.filter(p => !p.archived).forEach(p => {
      const eligible = (id: string, teamId: string) => next.people.some(m => m.id === id && m.teamId === teamId && m.active !== false && !isLeader(m))
      p.memberIds = p.memberIds.filter(id => eligible(id, p.teamId)); p.backMemberIds = p.backMemberIds.filter(id => eligible(id, p.backTeamId))
      p.group = next.teams.find(t => t.id === p.teamId)?.name || p.group
    })
    for (const { p, teamId, w } of assignments) {
      const ids = teamId === p.teamId ? p.memberIds : p.backMemberIds
      const owner = ids.includes(w.ownerId) ? w.ownerId : ''
      const reviewer = next.teams.find(t => t.id === teamId)!.leaderId
      putAssignment(next, w.key, owner, reviewer)
      if (owner !== w.ownerId || reviewer !== w.reviewerId) changes.push(`${w.title}：执行 ${next.people.find(m => m.id === owner)?.name || '待组长分配'}；审核 ${next.people.find(m => m.id === reviewer)?.name}`)
    }
    next.meetings.filter(m => m.status === '待召开' && !next.projects.find(p => p.id === m.projectId)?.archived).forEach(m => {
      const p = next.projects.find(p => p.id === m.projectId)!
      m.attendees = m.attendees.filter(id => { const person = next.people.find(a => a.id === id); return person && person.active !== false && (!person.teamId && !['设计师','后期设计师'].includes(person.role) || person.teamId === p.teamId || person.teamId === p.backTeamId) })
    })
    audit(next, actor, '团队与人员调整', changes)
  } else {
    assert(c.tasks.length >= state.tasks.length && state.tasks.every(t => c.tasks.some(v => v.id === t.id)), '任务历史不能直接删除。')
    for (const t of c.tasks) {
      const old = state.tasks.find(v => v.id === t.id)
      if (JSON.stringify(old) === JSON.stringify(t)) continue
      const p = next.projects.find(p => p.name === t.project)
      assert(p && !p.archived && canSeeProject(p, actor), '不能操作无权访问或已归档项目的任务。')
      const team = next.teams.find(v => v.id === actor.teamId)
      if (!old) {
        assert(isLeader(actor) && t.reviewerId === actor.id && [p.teamId,p.backTeamId].includes(actor.teamId), '仅本组组长可新增项目任务。')
        assert((actor.teamId === p.teamId ? p.memberIds : p.backMemberIds).includes(t.ownerId), '请从已安排的项目成员中选择执行人。')
      } else {
        assert(t.ownerId === old.ownerId && t.reviewerId === old.reviewerId && t.project === old.project && t.name === old.name, '请通过项目成员管理改派任务。')
        assert(actor.id === old.ownerId && t.state === '待审核' || actor.id === old.reviewerId && team?.leaderId === actor.id && old.state === '待审核' && ['已完成','待修改'].includes(t.state), '仅执行人可提交，指定组长可审核待审任务。')
      }
    }
    next.tasks = structuredClone(c.tasks)
  }
  return next
}

export const initialProjects = initialState().projects

function enrichState(state: OpsState): OpsState {
  if(!state.businessSeeded){state.business??=[];state.business=[...state.business,...businessSeed().filter(seed=>!state.business!.some(existing=>existing.id===seed.id))];state.businessSeeded=true}
  if(!state.resourcesSeeded){state.businessResources??=[];state.businessResources=[...state.businessResources,...resourceSeed().filter(seed=>!state.businessResources!.some(existing=>existing.id===seed.id))];state.resourcesSeeded=true}
  if(!state.businessExamplesEnriched){
    const samples=[['商业综合体','上海','老客户推荐','方案汇报','2026-12-14'],['商业街区','苏州','招标邀请','提交标书','2026-12-08'],['生活中心','南京','合作推荐','条款确认会','2026-12-09'],['购物中心','杭州','老客户推荐','项目移交','2026-12-10'],['城市广场','宁波','客户转介绍','首次拜访','2026-12-12'],['街区更新','无锡','公开招标','投标复盘','2026-12-15']]
    state.business=state.business?.map(r=>{const i=Number(r.id.match(/^DEMO-BIZ-0(\d)$/)?.[1])-1;if(i<0||i>=samples.length||!Number.isFinite(i))return r;const [projectType,location,source,nextAction,nextDate]=samples[i];return {...r,projectType:r.projectType||projectType,location:r.location||location,source:r.source||source,nextAction:r.nextAction||nextAction,nextDate:r.nextDate||nextDate,followups:r.followups??[{id:`DEMO-FOLLOW-${i}`,date:'2026-12-01',kind:'沟通',content:'模拟记录：与甲方沟通项目范围、节点及下一步合作安排。'}]}})
    state.businessExamplesEnriched=true
  }
  state.memberHandoffs ??= []
  state.people = state.people.map((m,i) => {
    if (m.profileVersion === 1) return m
    const year=2026-Math.max(1,m.years), design=['前期组长','设计师','后期负责人','后期设计师'].includes(m.role)
    return {...m,profileVersion:1,mockProfile:true,email:m.email||`${m.id.toLowerCase()}@landspace.example.com`,phone:m.phone||`1380000${String(i+1).padStart(4,'0')}`,age:m.age??24+m.years+(i%3),education:m.education??[{school:['同济大学','南京林业大学','华南理工大学','浙江大学'][i%4],degree:i%4===0?'硕士':'本科',major:design?'风景园林':m.role==='商务人员'?'市场营销':m.role.startsWith('宣传')?'视觉传达设计':'管理学',graduated:String(year)}],experience:m.experience??[{company:'澄序设计顾问（模拟）',position:design?'景观设计师':roleLabel(m.role),start:`${year}-07`,end:`${Math.max(year,2023)}-06`,description:design?'参与商业综合体与公共空间项目，承担方案推敲、成果整理及甲方汇报配合。':'参与项目协调、资料管理与部门协作。'},{company:'LANDSPACE（模拟）',position:m.title,start:`${Math.max(year,2023)}-07`,end:'',description:design?'负责当前小组的景观项目设计与协作交付。':'负责当前部门的业务执行与协同。'}].filter(e=>!e.end||e.start<=e.end)}
  })
  state.projects.forEach(p=>{if(!p.plan)p.plan={confirmed:p.phase!=='business',handoffDate:p.stages.find(s=>s.id==='detail')?.end||p.deadline,contractNodes:Object.fromEntries(p.stages.flatMap(s=>s.nodes).map(n=>[n.id,n.date]))}})
  return state
}
export function getProjectPlan(p: Project): ContractPlan {
  return p.plan || {confirmed:false,handoffDate:p.stages.find(s=>s.id==='detail')?.end||p.deadline,contractNodes:Object.fromEntries(p.stages.flatMap(s=>s.nodes).map(n=>[n.id,n.date]))}
}
export function validateProjectPlan(p: Project) {
  const plan=getProjectPlan(p)
  const valid=(d:string)=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(Date.parse(d))&&new Date(`${d}T00:00:00Z`).toISOString().slice(0,10)===d
  assert(valid(p.deadline)&&valid(plan.handoffDate),'请填写有效的项目截止日期及交接日期。')
  let previous=''
  for(const s of p.stages){
    assert(valid(s.start)&&valid(s.end)&&s.start>=p.stages[0].start&&s.start<=s.end&&s.end<=p.deadline,`${s.name}：阶段起止日期须有效，且不得超出项目总截止日期。`)
    for(const n of s.nodes){
      assert(valid(n.date)&&n.date>=s.start&&n.date<=s.end,`${n.name}：节点须在本阶段起止日期内。`)
      assert(!previous||n.date>=previous,`${n.name}：交付节点不得早于前序节点。`)
      previous=n.date
      if(plan.confirmed){const agreed=plan.contractNodes[n.id];assert(valid(agreed)&&agreed<=p.deadline,`${n.name}：请填写有效合同节点，且不得超出总截止日期。`);assert(n.date<=agreed,`${n.name}：计划日期超过合同节点，请调整计划或正式修订合同约定。`)}
    }
  }
  const detail=p.stages.find(s=>s.id==='detail'),drawing=p.stages.find(s=>s.id==='drawing')
  assert(!detail||!drawing||plan.handoffDate>=(detail.nodes.at(-1)?.date||detail.end)&&plan.handoffDate<=drawing.start,'前后期交接须安排在深化 100% 交付之后、施工图设计开始之前（可同日）。')
  if(plan.confirmed){const dates=p.stages.flatMap(s=>s.nodes).map(n=>plan.contractNodes[n.id]);assert(dates.every((d,i)=>!i||d>=dates[i-1]),'合同节点须按项目交付顺序排列。')}
}
function applyProjectPlan(state: OpsState,actor: Member,c: Extract<Command,{type:'projectPlan'}>): OpsState {
  assert(state.people.some(m=>m.id===actor.id&&m.active!==false&&m.role===actor.role)&&isManager(actor),'请由项目管理编制和确认项目总计划。')
  const next=structuredClone(state),p=next.projects.find(p=>p.id===c.projectId)
  assert(p&&!p.archived,'项目不存在或已归档。')
  assert(c.stages.length===p.stages.length&&p.stages.every(s=>c.stages.filter(v=>v.id===s.id).length===1),'项目阶段结构不能改变。')
  const old=getProjectPlan(p),revised=old.confirmed&&(p.deadline!==c.deadline||JSON.stringify(old.contractNodes)!==JSON.stringify(c.contractNodes))
  assert(!old.confirmed||c.confirmContract,'已确认合同节点不能撤回为未确认状态。')
  assert(!revised||c.revisionNote.trim(),'修订已确认的合同节点或总截止日期时，请填写变更原因。')
  const changes:string[]=[]
  if(p.deadline!==c.deadline)changes.push(`项目总截止：${p.deadline} → ${c.deadline}`)
  p.stages=p.stages.map(s=>{const submitted=c.stages.find(v=>v.id===s.id)!;assert(s.nodes.length===submitted.nodes.length&&s.nodes.every(n=>submitted.nodes.filter(v=>v.id===n.id).length===1),'交付节点结构不能改变。');if(s.start!==submitted.start||s.end!==submitted.end)changes.push(`${s.name}阶段：${s.start}—${s.end} → ${submitted.start}—${submitted.end}`);return {...s,start:submitted.start,end:submitted.end,nodes:s.nodes.map(n=>{const date=submitted.nodes.find(v=>v.id===n.id)!.date;if(date!==n.date)changes.push(`${n.name}：${n.date} → ${date}`);return {...n,date}})}})
  if(old.handoffDate!==c.handoffDate)changes.push(`前后期交接：${old.handoffDate} → ${c.handoffDate}`)
  p.deadline=c.deadline;p.plan={confirmed:c.confirmContract,handoffDate:c.handoffDate,contractNodes:{...c.contractNodes}}
  validateProjectPlan(p)
  if(revised)changes.push(`合同节点修订：${c.revisionNote.trim()}`, ...p.stages.flatMap(s=>s.nodes).filter(n=>old.contractNodes[n.id]!==c.contractNodes[n.id]).map(n=>`${n.name}合同约定：${old.contractNodes[n.id]} → ${c.contractNodes[n.id]}`))
  if(!old.confirmed&&c.confirmContract)changes.push('确认合同交付节点与总截止日期')
  Object.assign(p,syncProject(p));audit(next,actor,`项目总计划 · ${p.name}`,changes.length?changes:['检查并保存项目总计划'])
  return next
}


export function isUnassignedDesigner(m: Member) {
  return m.active !== false && !m.teamId && ['设计师','后期设计师'].includes(m.role)
}
export function pendingMemberHandoffs(state: OpsState, teamId?: string) {
  return (state.memberHandoffs || []).filter(h => h.status === '待组长分配' && (!teamId || h.receivingTeamId === teamId) && !state.projects.find(p => p.id === h.projectId)?.archived)
}
export function memberProjectLinks(state: OpsState, member: Member) {
  return state.projects.filter(p => !p.archived && (isLeader(member) ? p.teamId === member.teamId || p.backTeamId === member.teamId && p.handedOver : p.memberIds.includes(member.id) || p.backMemberIds.includes(member.id)))
}
function addMemberHandoff(state: OpsState, projectId: string, memberId: string, fromTeamId: string, receivingTeamId: string, workKeys: string[]) {
  state.memberHandoffs ??= []
  const previous = state.memberHandoffs.find(h => h.projectId === projectId && h.memberId === memberId && h.status === '待组长分配')
  if (previous) { previous.receivingTeamId = receivingTeamId; previous.workKeys = [...new Set([...previous.workKeys,...workKeys])]; return }
  state.memberHandoffs.push({id:uid(),projectId,memberId,fromTeamId,receivingTeamId,workKeys,status:'待组长分配',createdAt:new Date().toISOString()})
}

function applyScheduleCommand(state: OpsState, actor: Member, c: ScheduleCommand): OpsState {
  assert(state.people.some(m=>m.id===actor.id&&m.active!==false&&m.role===actor.role&&m.teamId===actor.teamId),'人员身份已变化，请重新登录。')
  let next=structuredClone(state)
  if(c.type==='deletePerson') {
    assert(isManager(actor),'仅项目管理可删除人员。')
    const target=next.people.find(m=>m.id===c.id&&!m.deleted)
    assert(target&&target.id!==actor.id,'不能删除当前登录人员。')
    const people=next.people.map(m=>m.id===target.id?{...m,deleted:true,active:false,teamId:''}:m)
    const group=next.teams.find(t=>t.active!==false&&t.leaderId===target.id)
    if(group){const replacement=people.find(m=>m.id===c.replacementId&&m.active!==false&&m.teamId===group.id&&!isLeader(m));assert(replacement,'请指定本组在职设计师接任组长。');replacement.role=group.kind==='front'?'前期组长':'后期负责人';replacement.title=group.kind==='front'?'前期设计组长':'后期施工图负责人'}
    next=applyOrgCommand(next,actor,{type:'organization',people,teams:next.teams.map(t=>t.id===group?.id?{...t,leaderId:c.replacementId}:t)})
    audit(next,actor,`删除人员 · ${target.name}`,['从人员列表、登录选项与当前项目成员中移除；历史成果署名保留。','未完成项目工作由原组组长安排接手人。'])
    return next
  }
  if(c.type==='createScheduledProject') {
    assert(isManager(actor),'仅项目管理可新增项目。')
    const p=structuredClone(c.project)
    assert(p.id&&p.name.trim()&&p.client.trim()&&!next.projects.some(v=>v.id===p.id),'请填写项目名称与甲方，项目编号不能重复。')
    const team=next.teams.find(t=>t.id===p.teamId&&t.kind==='front'&&t.active!==false)
    assert(team&&next.teams.some(t=>t.id===p.backTeamId&&t.kind==='back'&&t.active!==false),'请选择有效的前期与后期小组。')
    assert(p.stages.length&&p.stages.every(s=>s.nodes.every(n=>!n.done))&&!p.archived&&!p.handedOver&&!p.memberIds.length&&!p.backMemberIds.length,'新增项目应从未完成流程开始，项目成员由组长安排。')
    validateProjectPlan(p);p.group=team.name
    next.projects.unshift(syncProject(p));audit(next,actor,`新增项目与排期 · ${p.name}`,[team.name,`总截止 ${p.deadline}`,`${p.stages.length} 个阶段，项目成员待组长安排`]);return next
  }
  if(c.type==='deleteMeeting'||c.type==='moveMeeting') {
    const m=next.meetings.find(m=>m.id===c.id),p=next.projects.find(p=>p.id===m?.projectId)
    assert(isManager(actor)&&m&&p&&!p.archived,'请由项目管理调整未归档项目的会议。')
    if(c.type==='deleteMeeting') {
      assert(c.reason.trim(),'请填写删除原因。')
      next.meetingHistory??=[];next.meetingHistory.push({...m,removedAt:new Date().toISOString(),reason:c.reason.trim()});next.meetings=next.meetings.filter(v=>v.id!==m.id)
      audit(next,actor,`删除会议 · ${m.title}`,[c.reason,'从排期与待办移除；纪要及已完成启动 / 交接记录保留在历史记录。'])
    } else {
      assert(Number.isInteger(c.days),'请按整天移动会议。')
      const original=m.start;m.start=addDays(m.start.slice(0,10),c.days)+m.start.slice(10);m.end=addDays(m.end.slice(0,10),c.days)+m.end.slice(10)
      assert(m.start.slice(0,10)<=p.deadline&&m.end.slice(0,10)<=p.deadline,'会议超出项目截止日期，请先修订总计划。')
      audit(next,actor,`移动会议 · ${m.title}`,[`${original} → ${m.start}`,'会议时长、参会人和已确认纪要保持不变。'])
    }
    return next
  }
  const p=next.projects.find(p=>p.id===c.projectId)
  assert(p&&!p.archived,'项目不存在或已归档。')
  if(c.type==='flow') {
    assert(isManager(actor),'仅项目管理可增删项目流程环节。')
    assert(c.reason.trim(),'请填写流程调整说明。')
    assert(new Set(c.stages.map(s=>s.id)).size===c.stages.length,'流程环节不能重复。')
    const removed=p.stages.filter(s=>!c.stages.some(v=>v.id===s.id))
    const added=c.stages.filter(s=>!p.stages.some(v=>v.id===s.id))
    assert(added.every(s=>s.id&&s.name.trim()&&s.nodes.length&&s.nodes.every(n=>!n.done)),'新增环节需有名称和未完成的交付节点。')
    const existing=new Map(p.stages.map(s=>[s.id,s]))
    p.stages=c.stages.map(s=>structuredClone(existing.get(s.id)||s))
    // Preserve outcomes and formal minutes, but remove cancelled stages from the live process.
    p.removedStages=[...(p.removedStages||[]),...removed]
    const cancelled=next.meetings.filter(m=>m.projectId===p.id&&removed.some(s=>s.id===m.stageId))
    next.meetingHistory=[...(next.meetingHistory||[]),...cancelled.map(m=>({...m,removedAt:new Date().toISOString(),reason:`流程调整：${c.reason}`}))]
    next.meetings=next.meetings.filter(m=>!cancelled.some(v=>v.id===m.id))
    if(p.plan){for(const s of added)for(const n of s.nodes)p.plan.contractNodes[n.id]=n.date}
    validateProjectPlan(p)
    // Pending approvals were based on the previous scope; a lead can submit against the new scope.
    next.requests.filter(r=>r.projectId===p.id&&(r.status==='待审核'||r.kind==='前期完成'&&!p.handedOver)).forEach(r=>{r.status='已退回';r.decision='项目流程调整，请按最新成果范围重新提交。'})
    if(p.phase==='business'&&!p.stages.some(s=>s.id==='business'))p.phase='front'
    Object.assign(p,syncProject(p));audit(next,actor,`调整项目流程 · ${p.name}`,[c.reason,...removed.map(s=>`删除环节：${s.name}；${s.nodes.length} 个节点移入历史`),...added.map(s=>`新增环节：${s.name}`),`${cancelled.length} 场关联会议移入历史`]);return next
  }
  const s=p.stages.find(s=>s.id===c.stageId)
  assert(s&&canEditStage(p,s,actor),'无权调整此阶段。')
  assert(Number.isInteger(c.days),'请按整天移动排期。')
  if(c.type==='moveStage') {
    const before=`${s.start} — ${s.end}`;s.start=addDays(s.start,c.days);s.end=addDays(s.end,c.days)
    assert(s.end<=p.deadline,'阶段超出项目总截止日期，请先在总计划中修订截止日期。')
    audit(next,actor,`移动阶段 · ${s.name}`,[`${before} → ${s.start} — ${s.end}`,'交付节点、合同约定、会议日期未移动。'])
  } else {
    const n=s.nodes.find(n=>n.id===c.nodeId);assert(n,'交付节点不存在。')
    const before=n.date;n.date=addDays(n.date,c.days)
    assert(n.date<=p.deadline,'节点不能晚于项目截止日期。')
    assert(!p.plan?.confirmed||n.date<=p.plan.contractNodes[n.id],'节点超过合同约定，请先由项目管理修订合同日期。')
    const dates=p.stages.flatMap(s=>s.nodes).map(n=>n.date)
    assert(dates.every((d,i)=>!i||d>=dates[i-1]),'交付节点不能早于前序节点。')
    audit(next,actor,`移动交付节点 · ${n.name}`,[`${before} → ${n.date}`,'阶段条、会议和合同约定未移动。'])
  }
  Object.assign(p,syncProject(p));return next
}

function applyBusinessCommand(state:OpsState,actor:Member,c:BusinessCommand):OpsState {
 assert(state.people.some(p=>p.id===actor.id&&p.active!==false&&p.role===actor.role),'当前身份无效，请重新登录。')
 const next=structuredClone(state);next.business??=[]
 if(c.type==='resourceSave'||c.type==='resourceDelete'){
  assert(actor.role==='商务人员','仅商务人员可管理资源。');next.businessResources??=[]
  if(c.type==='resourceSave'){const r=structuredClone(c.resource);assert(r.name.trim()&&r.detail.trim(),'请填写名称和说明。');const old=next.businessResources.find(v=>v.id===r.id);assert(!old||old.ownerId===actor.id,'只能修改自己负责的资料。');r.ownerId=actor.id;next.businessResources=old?next.businessResources.map(v=>v.id===r.id?r:v):[r,...next.businessResources];audit(next,actor,`${old?'编辑':'新增'}资源 · ${r.name}`,[r.type])}
  else {const r=next.businessResources.find(v=>v.id===c.id);assert(r&&r.ownerId===actor.id,'无权删除此资源。');next.businessResources=next.businessResources.filter(v=>v.id!==c.id);audit(next,actor,`删除资源 · ${r.name}`,[r.type])}return next
 }
 if(c.type==='businessDelete'){assert(actor.role==='商务人员','仅商务人员可删除。');const r=next.business.find(v=>v.id===c.id&&v.ownerId===actor.id);assert(r,'项目不存在。');assert(!r.projectId&&!r.handoffs.some(h=>h.status==='待接收'||h.status==='已接收'),'项目已提交或关联设计项目，请先完成交接处理，不能删除历史。');next.business=next.business.filter(v=>v.id!==r.id);audit(next,actor,`删除商务项目 · ${r.name}`,['未交接项目已删除']);return next}
 if(c.type==='businessSave'){
  assert(actor.role==='商务人员','仅商务人员可编辑商务资料。')
  const old=next.business.find(b=>b.id===c.record.id),r=structuredClone(c.record)
  assert(r.name.trim()&&r.client.trim(),'请填写项目名称和客户单位。')
  assert(Number.isFinite(r.contractAmount)&&r.contractAmount>=0&&r.payments.every(p=>p.date&&Number.isFinite(p.amount)&&p.amount>0),'合同金额与实际回款必须为有效金额。')
  assert(!old||old.ownerId===actor.id,'只能编辑自己负责的商务项目。')
  if(old){r.handoffs=old.handoffs;r.projectId=old.projectId;r.ownerId=old.ownerId}else{r.handoffs=[];r.projectId='';r.ownerId=actor.id}
  next.business=old?next.business.map(b=>b.id===r.id?r:b):[r,...next.business]
  audit(next,actor,`${old?'更新':'新建'}商务项目 · ${r.name}`,[`客户：${r.client}`]);return next
 }
 const r=next.business.find(b=>b.id===c.id);assert(r,'商务项目不存在。')
 if(c.type==='businessSubmit'){
  assert(actor.role==='商务人员'&&r.ownerId===actor.id,'仅项目负责商务人员可提交。')
  assert(!r.handoffs.some(h=>h.type===c.kind&&['待接收','已接收'].includes(h.status)),'该交接已提交或已接收。')
  if(c.kind==='投标'){assert(r.bidDeadline&&r.bidRequirements.trim(),'请填写投标截止日期和成果要求。');r.status='投标中'}
  else{assert(r.status==='已签约'&&r.contractDate&&r.contractScope.trim()&&r.contractDeadline,'请先填写签约日期、合同范围和项目截止日期，并确认已签约。')}
  r.handoffs.push({id:uid(),type:c.kind,status:'待接收',note:c.note,feedback:'',createdAt:new Date().toISOString()});audit(next,actor,`提交${c.kind}交接 · ${r.name}`,[c.note]);return next
 }
 assert(isManager(actor),'仅项目管理可接收或退回交接。')
 const h=r.handoffs.find(h=>h.id===c.handoffId);assert(h?.status==='待接收','交接不存在或已处理。')
 if(!c.accept){assert(c.feedback.trim(),'请填写退回原因。');h.status='已退回';h.feedback=c.feedback;audit(next,actor,`退回${h.type}交接 · ${r.name}`,[c.feedback]);return next}
 const team=next.teams.find(t=>t.id===c.teamId&&t.kind==='front'&&t.active!==false);assert(team,'请选择负责前期设计组。')
 if(r.projectId){const existing=next.projects.find(p=>p.id===r.projectId);assert(existing,'关联项目不存在。');assert(existing.teamId===team.id,'项目已经分组，如需更换请在团队管理中移交。')}
 else {const back=next.teams.find(t=>t.kind==='back'&&t.active!==false);assert(back,'请先配置后期团队。');const p=createProject(`LS-${uid().slice(0,8).toUpperCase()}`,r.name,r.client,team.id);p.group=team.name;p.backTeamId=back.id;next.projects.unshift(p);r.projectId=p.id}
 h.status='已接收';h.feedback=c.feedback;audit(next,actor,`接收${h.type}交接 · ${r.name}`,[`负责团队：${team.name}`,`项目编号：${r.projectId}`,'合同日期及详细排期需在项目总计划中核对。']);return next
}

function businessSeed():BusinessRecord[]{
 const rows=[['滨江里商业综合体','远山商业集团','王总','投标中'],['苏州河畔商业街区','澄湾置业','李经理','投标准备'],['南京云岸生活中心','云岸商业','周女士','合同洽谈'],['杭州星河购物中心','星河商业','张经理','已签约'],['宁波海曙城市广场','海曙发展','陈总','跟进中'],['无锡运河里更新项目','运河城投','赵女士','未中标']] as const
 return rows.map(([name,client,contact,status],i)=>({id:`DEMO-BIZ-0${i+1}`,name,client,contact,description:'模拟项目：商业景观更新与公共空间设计。',ownerId:'O00',status,bidDeadline:`2026-12-${String(12+i*2).padStart(2,'0')}`,bidRequirements:'提交概念设计方案、团队资质及报价文件。',compensation:'待确认',contractAmount:i===3?1280000:0,contractDate:i===3?'2026-11-20':'',contractScope:i===3?'概念、深化及施工图设计':'',contractDeadline:i===3?'2027-06-30':'',paymentPlan:i===3?'签约 30%，概念 30%，深化 30%，结项 10%':'',payments:i===3?[{id:'DEMO-PAY-1',date:'2026-12-03',amount:384000,note:'模拟签约首付款'}]:[],handoffs:[],projectId:''}))
}
function resourceSeed():BusinessResource[]{
 const data:[BusinessResource['type'],string,string,string,string][]=[
 ...['远山商业集团','澄湾置业','云岸商业','星河商业','海曙发展','运河城投'].map((n,i)=>['客户与联系人',n,'商业地产',`${['王总','李经理','周女士','张经理','陈总','赵女士'][i]} · 项目联系人`,'模拟客户档案：关注商业空间品质与景观落地。'] as [BusinessResource['type'],string,string,string,string]),
 ...['滨江商业综合体','城市生活街区','滨水开放公园','商业中心更新','文旅商业小镇','城市公共广场'].map((n,i)=>['案例库',n,['商业综合体','商业街区','滨水景观'][i%3],'','模拟案例：涵盖项目背景、设计策略与成果亮点。'] as [BusinessResource['type'],string,string,string,string]),
 ...['企业资质清单','团队人员履历模板','投标响应文件模板','商务报价模板','设计合同模板','项目交接清单模板'].map((n,i)=>['资质与模板库',n,i<2?'资质资料':'商务模板','','模拟资料条目：可编辑说明，后续补充正式文件。'] as [BusinessResource['type'],string,string,string,string])]
 return data.map(([type,name,category,contact,detail],i)=>({id:`DEMO-RESOURCE-${i+1}`,type,name,category,contact,detail,ownerId:'O00'}))
}
