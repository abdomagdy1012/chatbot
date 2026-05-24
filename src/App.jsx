import { useState } from 'react'
import ChatMessage from './components/ChatMessage'
import { ChatInput } from './components/ChatInput'
import './App.css'

function App() {
   const [chatMessage , setChatMessage] = useState([])
           
            return (
                <div className="app-container">
                    
                    <ChatMessage chatMessage = {chatMessage} />
                    <ChatInput 
                    chatMessage={chatMessage}
                    setChatMessage = {setChatMessage}
                    
                    />
                </div>
            )
}

export default App
