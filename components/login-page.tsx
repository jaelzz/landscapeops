'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Building2, Eye, EyeOff, LockKeyhole, Mail, UsersRound } from 'lucide-react'
import { actors, departments, roleLabel, teamName, type Role } from '@/lib/operations'
import { useOperations } from './operations-context'

export function LoginPage() {
  const { signIn, ready, actors, teamName } = useOperations()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<Role>('项目经理')
  const [departmentId, setDepartmentId] = useState('management')
  const [actorId, setActorId] = useState('PM01')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const people = actors.filter(a => a.role === role)
  const selected = people.find(a => a.id === actorId) || people[0]
  const department = departments.find(d => d.id === departmentId)!

  function selectRole(value: Role) {
    setRole(value)
    setActorId(actors.find(a => a.role === value)?.id || '')
    setError('')
  }
  function selectDepartment(id: string) {
    setDepartmentId(id)
    selectRole(departments.find(d => d.id === id)!.roles[0])
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    try {
      signIn(email || selected?.email || `${selected?.id.toLowerCase()}@landspace.example.com`, selected?.id || '')
      setPassword('')
    } catch (error) { setError(error instanceof Error ? error.message : '登录未完成，请重试。') }
  }

  return <main className="login-page">
    <header className="login-header">
      <a className="login-brand" href="/" aria-label="LANDSPACE 首页"><span className="login-logo">L</span><span>LANDSPACE<small>景观项目协作平台</small></span></a>
    </header>
    <section className="login-panel" aria-labelledby="login-title">
      <div className="login-form-wrap">
        <h1 id="login-title">登录</h1>
        <p className="login-description">选择部门与角色，进入你的工作空间。</p>
        <form onSubmit={submit} className="login-form">
          <label className="login-field" htmlFor="login-email"><span>邮箱地址</span><div className="login-input"><Mail size={17} aria-hidden="true"/><input id="login-email" name="email" type="email" autoComplete="username" placeholder="name@example.com" maxLength={254} value={email} onChange={e => setEmail(e.target.value)}/></div></label>
          <label className="login-field" htmlFor="login-password"><span>密码</span><div className="login-input"><LockKeyhole size={17} aria-hidden="true"/><input id="login-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="off" placeholder="演示时可留空" maxLength={128} value={password} onChange={e => setPassword(e.target.value)}/><button type="button" aria-label={showPassword ? '隐藏密码' : '显示密码'} aria-pressed={showPassword} onClick={() => setShowPassword(v => !v)}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></label>
          <div className="login-role-fields"><label className="login-field" htmlFor="login-department"><span>所属部门</span><div className="login-input"><Building2 size={17} aria-hidden="true"/><select id="login-department" value={departmentId} onChange={e => selectDepartment(e.target.value)}>{departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></div></label>
          <label className="login-field" htmlFor="login-role"><span>登录角色</span><div className="login-input"><UsersRound size={17} aria-hidden="true"/><select id="login-role" value={role} onChange={e => selectRole(e.target.value as Role)}>{department.roles.map(r => <option key={r} value={r}>{roleLabel(r)}</option>)}</select></div></label></div>
          {people.length > 1 && <label className="login-field" htmlFor="login-member"><span>登录成员</span><div className="login-input"><select id="login-member" value={actorId} onChange={e => setActorId(e.target.value)}>{people.map(a => <option key={a.id} value={a.id}>{a.name} · {a.teamId} {teamName(a.teamId)}</option>)}</select></div></label>}
          {selected && <div className="login-identity"><span>{selected.name.slice(-2)}</span><div><strong>{selected.name}</strong><small>{selected.teamId ? `${selected.teamId} · ${teamName(selected.teamId)}` : department.name}</small></div><span className="login-identity-role">{roleLabel(role)}</span></div>}
          {!selected && <p className="login-error">该角色暂无在职人员，请先由项目管理添加。</p>}
          {error && <p className="login-error" role="alert">{error}</p>}
          <button className="login-submit" type="submit" disabled={!ready || !selected}><span>{ready ? '登录并进入工作台' : '正在加载工作空间…'}</span><ArrowRight size={18}/></button>
          <p className="login-demo-note">演示时选择部门和角色即可登录，邮箱和密码可留空。</p>
        </form>
      </div>
    </section>
  </main>
}
