'use client'
import {useEffect,useRef,type ReactNode} from 'react'
import {useOperations} from './operations-context'
import {X} from 'lucide-react'
import {mountModalDialog} from '@/lib/modal-dialog'
export function EditorDialog({title,sub,children,onClose}:{title:string;sub?:string;children:ReactNode;onClose:()=>void}) {
  const {toast,setToast}=useOperations()
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>mountModalDialog(ref.current),[])
  return <dialog ref={ref} className="op-dialog op-dialog-wide" onCancel={onClose}><div className="op-dialog-inner"><div className="op-dialog-header"><div><h2>{title}</h2>{sub&&<p>{sub}</p>}</div><button type="button" className="op-icon-btn" onClick={onClose} aria-label="关闭"><X size={20}/></button></div>{children}{toast&&<div className="editor-message" role="status">{toast}<button aria-label="关闭提示" onClick={()=>setToast('')}>×</button></div>}</div></dialog>
}
export function EditorField({label,children,wide=false}:{label:string;children:ReactNode;wide?:boolean}){return <label className={`op-field ${wide?'op-wide':''}`}><span>{label}</span>{children}</label>}
