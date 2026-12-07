'use client'
import {useState} from 'react'
import {useOperations} from './operations-context'
import {EditorDialog,EditorField as Field} from './editor-dialog'
import {applyCommand,departments,isLeader,roleLabel,uid,type Member,type Role} from '@/lib/operations'

export function PersonEditor({id}:{id?:string}) {
  const {state,actor,teams,person,send,setDialog}=useOperations(),old=id?person(id):undefined
  const [form,setForm]=useState<Member>(()=>old?structuredClone(old):{id:`EMP-${uid().slice(0,8).toUpperCase()}`,name:'',role:'设计师',teamId:'',title:'景观设计师',years:0,skills:[],active:true,email:'',phone:'',age:undefined,education:[{school:'',degree:'本科',major:'',graduated:''}],experience:[{company:'',position:'',start:'',end:'',description:''}],profileVersion:1,mockProfile:false})
  const [preview,setPreview]=useState<string[]|null>(null),[error,setError]=useState('')
  const update=(patch:Partial<Member>)=>{setForm(v=>({...v,...patch}));setPreview(null);setError('')}
  const people=old?state.people.map(m=>m.id===form.id?form:m):[...state.people,form]
  const command={type:'organization' as const,people,teams:state.teams.map(t=>({...t,leaderId:people.find(m=>m.active!==false&&m.teamId===t.id&&isLeader(m))?.id||''}))}
  const close=()=>setDialog(id?{type:'person',id}:null)
  function check(save=false){try{if(!form.email?.trim()||!form.phone?.trim()||!form.age)throw Error('请填写邮箱、电话和年龄。');if(!form.education?.length||!form.experience?.length)throw Error('请至少填写一条学历和一条工作经历。');const next=applyCommand(state,actor,command);setPreview(next.audit[0].items);setError('');if(save&&send(command))setDialog({type:'person',id:form.id})}catch(e){setError((e as Error).message)}}
  return <EditorDialog title={old?'编辑人员档案':'新增人员'} sub={`${form.id} · 填写资料 → 检查预览 → 确认保存`} onClose={close}>
    <h3 className="op-subtitle">基础信息</h3><div className="op-form-grid">
      <Field label="姓名"><input required maxLength={30} value={form.name} onChange={e=>update({name:e.target.value})}/></Field>
      <Field label="年龄"><input required type="number" min={18} max={80} value={form.age??''} onChange={e=>update({age:e.target.value?Number(e.target.value):undefined})}/></Field>
      <Field label="邮箱"><input required type="email" value={form.email||''} onChange={e=>update({email:e.target.value})}/></Field>
      <Field label="电话"><input required type="tel" value={form.phone||''} onChange={e=>update({phone:e.target.value})}/></Field>
      <Field label="部门 / 角色"><select value={form.role} onChange={e=>{const role=e.target.value as Role;update({role,title:roleLabel(role),teamId:['前期组长','设计师','后期负责人','后期设计师'].includes(role)?form.teamId:''})}}>{departments.map(d=><optgroup label={d.name} key={d.id}>{d.roles.map(r=><option key={r} value={r}>{roleLabel(r)}</option>)}</optgroup>)}</select></Field>
      <Field label="所属小组"><select value={form.teamId} onChange={e=>update({teamId:e.target.value})}><option value="">未分组 / 非设计部门</option>{teams.map(t=><option key={t.id} value={t.id}>{t.id} · {t.name}</option>)}</select></Field>
      <Field label="职务名称"><input value={form.title} maxLength={40} onChange={e=>update({title:e.target.value})}/></Field>
      <Field label="从业年限"><input type="number" min={0} max={60} value={form.years} onChange={e=>update({years:Number(e.target.value)})}/></Field>
      <Field label="专业能力（顿号分隔）"><input value={form.skills.join('、')} onChange={e=>update({skills:e.target.value.split('、')})}/></Field>
      <Field label="在职状态"><select value={form.active===false?'inactive':'active'} onChange={e=>update({active:e.target.value==='active'})}><option value="active">在职</option><option value="inactive">停用 / 离职</option></select></Field>
    </div>
    <h3 className="op-subtitle">学历信息</h3>{(form.education||[]).map((ed,i)=><div className="profile-entry" key={i}><div className="op-form-grid">{(['school','degree','major','graduated'] as const).map((key,j)=><Field key={key} label={['毕业院校','学历 / 学位','专业','毕业年份'][j]}><input value={ed[key]} placeholder={key==='graduated'?'如 2018':''} onChange={e=>update({education:form.education!.map((v,n)=>n===i?{...v,[key]:e.target.value}:v)})}/></Field>)}</div><button className="profile-remove" onClick={()=>update({education:form.education!.filter((_,n)=>n!==i)})}>移除此条学历</button></div>)}<button className="op-btn" onClick={()=>update({education:[...(form.education||[]),{school:'',degree:'本科',major:'',graduated:''}]})}>＋ 添加学历</button>
    <h3 className="op-subtitle">工作经历</h3>{(form.experience||[]).map((exp,i)=><div className="profile-entry" key={i}><div className="op-form-grid">{(['company','position','start','end'] as const).map((key,j)=><Field key={key} label={['工作单位','担任职务','开始时间','结束时间（留空表示至今）'][j]}><input type={j>1?'month':'text'} value={exp[key]} onChange={e=>update({experience:form.experience!.map((v,n)=>n===i?{...v,[key]:e.target.value}:v)})}/></Field>)}<Field wide label="工作内容"><textarea rows={2} value={exp.description} onChange={e=>update({experience:form.experience!.map((v,n)=>n===i?{...v,description:e.target.value}:v)})}/></Field></div><button className="profile-remove" onClick={()=>update({experience:form.experience!.filter((_,n)=>n!==i)})}>移除此条经历</button></div>)}<button className="op-btn" onClick={()=>update({experience:[...(form.experience||[]),{company:'',position:'',start:'',end:'',description:''}]})}>＋ 添加工作经历</button>
    {error&&<p role="alert" className="op-form-error">{error}</p>}{preview&&<div className="org-preview"><h3>资料确认 · {form.name}</h3><p>{form.age} 岁 · {form.phone} · {form.email}</p><p>{roleLabel(form.role)} · {teams.find(t=>t.id===form.teamId)?.name||'未分组'} · {form.title}</p><p>学历 {form.education?.length} 条 · 工作经历 {form.experience?.length} 条</p><ul>{preview.map((v,i)=><li key={i}>{v}</li>)}</ul></div>}
    <div className="org-commit-footer">{error&&<p role="alert" className="op-form-error">{error}</p>}<div className="op-actions op-right"><button className="op-btn" onClick={close}>取消</button><button className="op-btn" onClick={()=>check()}>预览变更</button><button className="op-btn op-primary" onClick={()=>check(true)}>确认保存</button></div></div>
  </EditorDialog>
}
