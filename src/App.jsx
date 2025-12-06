import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import UploadPage from './pages/UploadPage'
import ChatPage from './pages/ChatPage'
import Settings from './pages/Settings'

export default function App(){
  const [route, setRoute] = useState('home')

  return (
    <div className="min-h-screen flex">
      <Sidebar route={route} setRoute={setRoute} />
      <main className="flex-1 p-6">
        {route === 'home' && <Dashboard />}
        {route === 'upload' && <UploadPage />}
        {route === 'chat' && <ChatPage />}
        {route === 'settings' && <Settings />}
      </main>
    </div>
  )
}
