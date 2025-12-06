import React from 'react'

const Item = ({label, icon, active, onClick}) => (
  <button onClick={onClick} className={`w-full text-left px-4 py-2 rounded-md flex items-center gap-3 hover:bg-gray-100 ${active ? 'bg-white shadow' : ''}`}>
    <span className="text-sm font-medium">{label}</span>
  </button>
)

export default function Sidebar({route, setRoute}){
  return (
    <aside className="w-64 bg-gray-100 border-r p-4 flex flex-col gap-4">
      <div className="mb-4">
        <h1 className="text-xl font-semibold">SDLC Nexus</h1>
        <p className="text-xs text-gray-600">Documentation & SDLC Hub</p>
      </div>
      <nav className="flex-1 flex flex-col gap-2">
        <Item label="Home" active={route==='home'} onClick={()=>setRoute('home')} />
        <Item label="Document Upload" active={route==='upload'} onClick={()=>setRoute('upload')} />
        <Item label="Chat" active={route==='chat'} onClick={()=>setRoute('chat')} />
        <Item label="Settings" active={route==='settings'} onClick={()=>setRoute('settings')} />
      </nav>
      <div className="text-xs text-gray-500">v0.1 • frontend only</div>
    </aside>
  )
}
