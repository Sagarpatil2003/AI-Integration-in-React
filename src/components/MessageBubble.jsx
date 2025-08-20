import { formatTime } from '../lib/gemini'


export default function MessageBubble({ role, text, ts }) {
const isUser = role === 'user'
return (
<div className={`row ${isUser ? 'user' : 'assistant'}`}>
<div className={`bubble ${isUser ? 'user' : 'assistant'}`}>
{text}
{ts && <span className="meta">{formatTime(ts)}</span>}
</div>
</div>
)
}