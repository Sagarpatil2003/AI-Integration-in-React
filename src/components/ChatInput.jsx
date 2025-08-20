import { useCallback, useRef, useState } from 'react'
import { useChat } from '../context/ChatContext'


export default function ChatInput() {
const [value, setValue] = useState('')
const { addMessage, sendToModel, loading } = useChat()
const formRef = useRef(null)


const submit = useCallback(async e => {
e.preventDefault()
const text = value.trim()
if (!text) return
const ts = Date.now()
addMessage({ role: 'user', text, ts })
setValue('')
await sendToModel(text)
}, [value, addMessage, sendToModel])


const onKey = e => {
if (e.key === 'Enter' && !e.shiftKey) submit(e)
}


return (
    <form ref={formRef} onSubmit={submit} className="inputBar" aria-label="Send a message">
    <input
        className="input"
        aria-label="Message input"
        placeholder="Type a message"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={onKey}
        disabled={loading}
    />
        <button className="button" type="submit" aria-busy={loading} disabled={loading}>
          {loading ? 'Thinking…' : 'Send'}
        </button>
    </form>
   )
}