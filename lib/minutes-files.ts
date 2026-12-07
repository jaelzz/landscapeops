export type StoredFile = {id:string;name:string;size:number;type:string}
function openStore():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const r=indexedDB.open('landspace-minute-files',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(Error('无法打开附件存储，请检查浏览器设置。'))})}
export async function storeMinutesFile(file:File):Promise<StoredFile>{
 if(!file.size||file.size>10*1024*1024)throw Error('请选择非空文件，单个文件最大 10 MB。')
 const id=crypto.randomUUID(),db=await openStore()
 await new Promise<void>((resolve,reject)=>{const tx=db.transaction('files','readwrite');tx.objectStore('files').put(file,id);tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>{db.close();reject(Error('附件保存失败，请检查浏览器可用空间。'))}})
 return {id,name:file.name,size:file.size,type:file.type}
}
export async function downloadMinutesFile(file:StoredFile){
 const db=await openStore(),blob=await new Promise<Blob>((resolve,reject)=>{const tx=db.transaction('files','readonly'),r=tx.objectStore('files').get(file.id);r.onsuccess=()=>r.result?resolve(r.result):reject(Error('当前浏览器没有此附件文件。'));r.onerror=()=>reject(Error('读取附件失败。'));tx.oncomplete=()=>db.close()})
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
