'use client'

import { BookOpen, LogOut } from 'lucide-react'
import { useOperations } from './operations-context'

export function KnowledgeWorkspace() {
  const { signOut, session } = useOperations()
  return <div className="knowledge-workspace">
    <header className="knowledge-header"><a className="login-brand" href="/" aria-label="LANDSPACE 首页"><span className="login-logo">L</span><span>LANDSPACE<small>景观项目协作平台</small></span></a><div className="workspace-account"><div className="workspace-account-info" title={session?.email}><strong>知识管理</strong><small>管理部门</small></div><button className="workspace-signout" onClick={signOut}><LogOut size={15}/><span>退出登录</span></button></div></header>
    <main className="knowledge-content"><p className="knowledge-breadcrumb">管理部门 / 知识管理</p><h1>知识管理</h1><section className="knowledge-placeholder"><BookOpen size={32} strokeWidth={1.2}/><h2>知识管理工作台</h2><p>工作台已预留，具体内容将在后续完善。</p></section></main>
  </div>
}
