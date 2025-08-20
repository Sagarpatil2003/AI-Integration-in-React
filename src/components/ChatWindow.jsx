import { useEffect, useRef } from 'react'
import { useChat } from '../context/ChatContext'
import MessageBubble from './MessageBubble'


export default function ChatWindow() {
const { messages, error, clearError } = useChat()
const scroller = useRef(null)


useEffect(() => {
if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight
}, [messages])


useEffect(() => {
if (!error) return
const t = setTimeout(() => clearError(), 4000)
return () => clearTimeout(t)
}, [error])


return (
<div className="window" ref={scroller} aria-live="polite">
{messages.length === 0 && <div className="empty">Start the conversation below</div>}
{messages.map((m, i) => (
<MessageBubble key={i} role={m.role} text={m.text || m.content} ts={m.ts} />
))}
{!!error && <div className="error" role="alert">{error}</div>}
</div>
)
}