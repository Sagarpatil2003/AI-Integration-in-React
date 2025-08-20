import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'


const ChatContext = createContext(null)


const load = () => {
    try {
      const raw = localStorage.getItem('gcw:v1')
    if (!raw) return { messages: [] }
      return JSON.parse(raw)
    } catch (_) {
       return { messages: [] }
     }
}


const save = data => {
try {
  localStorage.setItem('gcw:v1', JSON.stringify(data))
} catch (_) {}
}


export function ChatProvider({ children }) {
const [messages, setMessages] = useState(() => load().messages || [])
const [loading, setLoading] = useState(false)
const [error, setError] = useState('')
const abortRef = useRef(null)


useEffect(() => save({ messages }), [messages])


const addMessage = m => setMessages(prev => [...prev, m])
const clearError = () => setError('')


const sendToModel = async content => {
if (loading) return
clearError()
setLoading(true)
const controller = new AbortController()
abortRef.current = controller
const key = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.REACT_APP_GEMINI_API_KEY
const url = 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions'
const body = {
model: 'gemini-1.5-flash',
messages: messages.concat({ role: 'user', content })
}
const doFetch = async attempt => {
try {
const res = await fetch(url, {
method: 'POST',
headers: {
'Content-Type': 'application/json',
Authorization: `Bearer ${key}`
},
body: JSON.stringify(body),
signal: controller.signal
})
if (!res.ok) throw new Error(`HTTP ${res.status}`)
const data = await res.json()
const text = data?.choices?.[0]?.message?.content || ''
if (!text) throw new Error('Empty response')
addMessage({ role: 'assistant', text, ts: Date.now() })
} catch (e) {
if (attempt < 1) return doFetch(attempt + 1)
setError('Failed to reach Gemini. Check your key and network.')
} finally {
setLoading(false)
abortRef.current = null
}
}
await doFetch(0)
}


const value = useMemo(() => ({ messages, addMessage, sendToModel, loading, error, clearError }), [messages, loading, error])


return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}


export const useChat = () => useContext(ChatContext)