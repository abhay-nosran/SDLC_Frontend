import React from 'react'
import Chat from '../components/Chat'

export default function ChatPage(){
  return (
    <div className="h-full flex flex-col gap-4">
      <h2 className="text-2xl font-semibold">Chat</h2>
      <div className="bg-white rounded shadow p-4 flex-1 flex flex-col" style={{minHeight: 400}}>
        <Chat />
      </div>
    </div>
  )
}
