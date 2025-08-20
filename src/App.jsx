import ChatWindow from './components/ChatWindow'
import ChatInput from './components/ChatInput'


export default function App() {
return (
    <div className="app">
     <div className="widget" role="region" aria-label="Gemini chat widget">
     <header className="header">Gemini Chat</header>
        <ChatWindow />
        <ChatInput />
    </div>
    </div>
)
}