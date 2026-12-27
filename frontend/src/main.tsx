import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronRight, FileText, Folder, FolderPlus, Folders, LayoutDashboard,
  Layers, ListChecks, PanelLeft, Plus, Search, Star, X, Clock3, Menu } from 'lucide-react'
import { Art } from './Art'
import { loadWorkspace, saveWorkspace, type Note } from './workspace'
import './style.css'

const pages = ['Dashboard','All notes','Starred','Folders'] as const
type Page = typeof pages[number]
const icons = [LayoutDashboard,FileText,Star,Folders]
const date = new Date()
const greeting = date.getHours()<12?'morning':date.getHours()<18?'afternoon':'evening'

function elapsed(time:number) {
  const m=Math.floor((Date.now()-time)/60000)
  if(m<1) return 'Just now'
  if(m<60) return m+' min ago'
  if(m<1440) return Math.floor(m/60)+' hr ago'
  return new Date(time).toLocaleDateString('en-US',{month:'short',day:'numeric'})
}

function App(){
  const [data,setData]=useState(loadWorkspace)
  const {notes,folders}=data
  const [page,setPage]=useState<Page>('Dashboard')
  const [folder,setFolder]=useState('')
  const [collapsed,setCollapsed]=useState(false)
  const [mobile,setMobile]=useState(false)
  const [query,setQuery]=useState('')
  const [draft,setDraft]=useState<Note>()
  const [name,setName]=useState('')
  const [error,setError]=useState(false)
  const editor=useRef<HTMLDialogElement>(null)
  const search=useRef<HTMLDialogElement>(null)
  const createFolder=useRef<HTMLDialogElement>(null)
  const drawer=useRef<HTMLDialogElement>(null)

  useEffect(()=>{
    try {saveWorkspace(data); setError(false)} catch {setError(true)}
  },[data])
  useEffect(()=>{
    function shortcut(e:KeyboardEvent){
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault()
        if(!document.querySelector('dialog[open]')) openSearch()
      }
    }
    window.addEventListener('keydown',shortcut)
    return ()=>window.removeEventListener('keydown',shortcut)
  },[])
  useEffect(()=>{
    if(mobile) drawer.current?.showModal()
    else drawer.current?.close()
  },[mobile])

  function go(next:Page,selected=''){
    setPage(next); setFolder(selected); setMobile(false)
    window.scrollTo(0,0)
  }
  function openSearch(){
    setMobile(false); setQuery(''); search.current?.showModal()
  }
  function edit(note?:Note){
    search.current?.close()
    setDraft(note??{id:crypto.randomUUID(),title:'',content:'',folder,starred:page==='Starred',art:notes.length%3,updated:Date.now()})
    editor.current?.showModal()
  }
  function addFolder(){
    setMobile(false); setName(''); createFolder.current?.showModal()
  }
  function star(id:string){
    setData({...data,notes:notes.map(n=>n.id===id?{...n,starred:!n.starred}:n)})
  }

  const home=page==='Dashboard'
  const visible=notes.filter(n=>(!folder||n.folder===folder)&&(page!=='Starred'||n.starred))
  const results=notes.filter(n=>[n.title,n.content,n.folder].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const stats=[
    {label:'Total notes',value:notes.length,Icon:FileText},
    {label:'Folders',value:folders.length,Icon:Folder},
    {label:'Flashcards',value:32,Icon:Layers},
    {label:'Quizzes',value:6,Icon:ListChecks}
  ]
  const sidebar=<>
    <div className="brand"><Layers size={25} strokeWidth={2.5}/>NoteMind
      <button className="plain desktop" aria-label="Collapse sidebar" onClick={()=>setCollapsed(true)}><PanelLeft/></button>
      <button className="plain small" aria-label="Close navigation" onClick={()=>setMobile(false)}><X/></button>
    </div>
    <nav aria-label="Workspace">
      <button className="search" onClick={openSearch}><Search/>Search<kbd>Ctrl K</kbd></button>
      {pages.map((p,i)=>{
        const Icon=icons[i]
        return <button key={p} aria-current={page===p&&!folder?'page':undefined} onClick={()=>go(p)}><Icon/>{p}</button>
      })}
      <div className="label">My folders<button className="plain" aria-label="New folder" onClick={addFolder}><Plus/></button></div>
      {folders.map(f=><button key={f} aria-current={folder===f?'page':undefined} onClick={()=>go('Folders',f)}><Folder/><span>{f}</span></button>)}
    </nav>
    <div className="profile"><b>AK</b><div>Akshay Kumar<small>Local workspace</small></div></div>
  </>
  return <div className={collapsed?'shell collapsed':'shell'}>
    {!collapsed&&<aside>{sidebar}</aside>}
    <dialog ref={drawer} className="drawer" onClose={()=>setMobile(false)}>{mobile&&sidebar}</dialog>
    <main>
      <header>
        <button className="plain small" aria-label="Open navigation" onClick={()=>setMobile(true)}><Menu/></button>
        {collapsed&&<button className="plain desktop" aria-label="Expand sidebar" onClick={()=>setCollapsed(false)}><PanelLeft/></button>}
        <span>Workspace</span><ChevronRight size={14}/>
        {folder?<><button onClick={()=>go('Folders')}>Folders</button><ChevronRight size={14}/></>:null}
        <strong>{folder||page}</strong>
        <button className="plain small" aria-label="Search notes" onClick={openSearch}><Search/></button>
      </header>
      <div className="content">
        {error&&<p role="alert">Browser storage is unavailable. Changes will be lost on reload.</p>}
        <div className="intro">
          <div><h1>{home?`Good ${greeting}, Akshay`:folder||page}</h1>
          <p>{home?date.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}):page==='Folders'&&!folder?'Organize your notes by subject.':visible.length+' notes'}</p></div>
          {page==='Folders'&&!folder?<button className="primary" onClick={addFolder}><FolderPlus/>New folder</button>:
            <button className="primary" onClick={()=>edit()}><Plus/>New note</button>}
        </div>
        {home&&<div className="stats">{stats.map(({label,value,Icon})=><div key={label}><Icon/><div><small>{label}</small><b>{value}</b></div></div>)}</div>}
        {(page!=='Folders'||folder)&&<section>
          {home&&<div className="heading"><h2>Recent notes</h2><button onClick={()=>go('All notes')}>View all <ArrowRight/></button></div>}
          <div className="grid">
            {visible.slice(0,home?3:undefined).map(n=><article key={n.id}>
              <button className="card" onClick={()=>edit(n)}>
                <Art kind={n.art}/>
                <div className="details">
                  <h3>{n.title}</h3><p>{n.content||'Empty note'}</p>
                  <div className="meta"><Folder size={14}/><span>{n.folder||'Unfiled'}</span><time>{elapsed(n.updated)}</time></div>
                </div>
              </button>
              <button className="plain star" aria-label={'Star '+n.title} aria-pressed={n.starred} onClick={()=>star(n.id)}><Star fill={n.starred?'currentColor':'none'}/></button>
            </article>)}
          </div>
          {!visible.length&&<p className="empty">{page==='Starred'?'Star a note to see it here.':'Create a note to get started.'}</p>}
        </section>}
        {(home||page==='Folders'&&!folder)&&<section>
          {home&&<div className="heading"><h2>Folders</h2><button onClick={()=>go('Folders')}>View all <ArrowRight/></button></div>}
          <div className="folderList">{folders.slice(0,home?4:undefined).map(f=>{
            const count=notes.filter(n=>n.folder===f).length
            return <button key={f} onClick={()=>go('Folders',f)}><Folder fill="#eee"/><span>{f}</span><small>{count} {count===1?'note':'notes'}</small><ChevronRight size={15}/></button>
          })}</div>
        </section>}
      </div>
    </main>
    <dialog ref={search} aria-label="Search notes">
      <div className="heading"><h2>Search notes</h2><button aria-label="Close search" onClick={()=>search.current?.close()}><X/></button></div>
      <input autoFocus aria-label="Search by title, content or folder" placeholder="Search by title, content or folder" value={query} onChange={e=>setQuery(e.target.value)}/>
      <div className="results">{results.map(n=><button key={n.id} onClick={()=>edit(n)}><FileText/><span>{n.title}</span></button>)}
      {!results.length&&<p>No notes match your search.</p>}</div>
    </dialog>
    <dialog ref={createFolder} aria-label="New folder">
      <form onSubmit={e=>{
        e.preventDefault()
        setData({...data,folders:[name.trim(),...folders]})
        createFolder.current?.close(); go('Folders',name.trim())
      }}>
        <h2>New folder</h2>
        <input aria-label="Folder name" placeholder="Folder name" maxLength={60} value={name} onChange={e=>setName(e.target.value)}/>
        {folders.some(f=>f.toLowerCase()===name.trim().toLowerCase())&&<small>This folder already exists.</small>}
        <footer><button type="button" onClick={()=>createFolder.current?.close()}>Cancel</button>
        <button className="primary" disabled={!name.trim()||folders.some(f=>f.toLowerCase()===name.trim().toLowerCase())}>Create folder</button></footer>
      </form>
    </dialog>
    <dialog ref={editor} aria-label="Note editor" className="editor">
      {draft&&<form onSubmit={e=>{
        e.preventDefault()
        const updated={...draft,title:draft.title.trim(),updated:Date.now()}
        setData({...data,notes:[updated,...notes.filter(n=>n.id!==updated.id)]})
        editor.current?.close()
        if(folder!==updated.folder&&!home||page==='Folders'&&!folder) go(updated.folder?'Folders':'All notes',updated.folder)
      }}>
        <div className="heading"><h2>{notes.some(n=>n.id===draft.id)?'Edit note':'New note'}</h2><small><Clock3 size={14}/>Local only</small></div>
        <input ref={el=>{if(el&&document.activeElement===editor.current)el.focus()}} placeholder="Note title" aria-label="Note title" maxLength={150} value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value})}/>
        <select aria-label="Folder" value={draft.folder} onChange={e=>setDraft({...draft,folder:e.target.value})}>
          <option value="">Unfiled</option>{folders.map(f=><option key={f}>{f}</option>)}
        </select>
        <textarea aria-label="Note content" placeholder="Start writing…" value={draft.content} onChange={e=>setDraft({...draft,content:e.target.value})}/>
        <footer><button type="button" onClick={()=>editor.current?.close()}>Cancel</button><button className="primary" disabled={!draft.title.trim()}>Save note</button></footer>
      </form>}
    </dialog>
  </div>
}

createRoot(document.getElementById('root')!).render(<App/>)
