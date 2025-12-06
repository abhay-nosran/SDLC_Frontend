import React, { useState, useRef, useEffect } from 'react'

const Message = ({m}) => (
  <div className={`mb-3 max-w-xs ${m.role==='user' ? 'ml-auto text-right' : ''}`}>
    <div className={`inline-block p-3 rounded ${m.role==='user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
      {m.text}
    </div>
    <div className="text-xs text-gray-400 mt-1">{m.role}</div>
  </div>
)

export default function Chat(){
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello — ask me about your uploaded documents.' }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const boxRef = useRef(null)

  useEffect(()=>{
    if(boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight
  }, [messages, typing])

  const send = async () =>{
    if(!input.trim()) return
    const userMsg = { role: 'user', text: input }
    setMessages(m=>[...m, userMsg])
    setInput('')
    setTyping(true)

    // fake API call to /api/chat
    setTimeout(()=>{
      setMessages(m=>[...m, { role: 'bot', text: `Simulated response for: "${userMsg.text}"` }])
      setTyping(false)
    }, 900 + Math.random()*800)
  }

  const onKey = (e)=>{ if(e.key === 'Enter') send() }

  return (
    <div className="flex flex-col h-full">
      <div ref={boxRef} className="flex-1 overflow-auto p-4 scrollbar-hide">
        {messages.map((m, i)=>(<Message key={i} m={m}/>))}
        {typing && <div className="mb-3"><div className="inline-block p-2 bg-gray-100 rounded">Typing...</div></div>}
      </div>

      <div className="mt-2 flex gap-2">
        <input value={input} onChange={(e)=>setInput(e.target.value)} onKeyDown={onKey} className="flex-1 border rounded px-3 py-2" placeholder="Ask about your documents..." />
        <button onClick={send} className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
      </div>
    </div>
  )
}
