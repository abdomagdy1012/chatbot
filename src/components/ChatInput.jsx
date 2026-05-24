import { useState } from "react";
import loadingspinner from '../assets/images/loading-spinner.gif';
import './ChatInput.css';


export function ChatInput({chatMessage , setChatMessage }){
            const [inputText , setInputText] = useState("");
            const [isLoading , setIsLoading] = useState("");
           
            function saveInputText(event){
               setInputText(event.target.value);
            }

            function keyDown(event){
                if (event.key === 'Enter'){
                    sendMessage();
                }
                else if(event.key === "Escape"){
                    setInputText("");
                    
                }
            }
            
            async function sendMessage(){
                if (isLoading || inputText === ""){
                    setInputText("")
                    return;
                }
                setIsLoading(true)
               const newChatMessage = [
                    ...chatMessage , 
                    {
                        message:inputText,
                        sender:"user",
                        id: crypto.randomUUID()
                    }
                    ]
                setChatMessage(newChatMessage)
                    
                setInputText("")

                setChatMessage([
                    ...newChatMessage ,
                    {
                        message: <img 
                        className="loading-spinner"
                        src={loadingspinner}  />,
                        sender: 'robot',
                        id: crypto.randomUUID()
                    }
                ])
                 
                const response =await window.Chatbot.getResponseAsync(inputText);
                setChatMessage( [
                    ...newChatMessage , 
                    {
                        message:response,
                        sender:"robot",
                        id: crypto.randomUUID()
                    }
                    ])
                setIsLoading(false)
                
        
    }
            
            return (
            <div className="input-container">
                <input 
                onChange={saveInputText}
                value={inputText}
                onKeyDown = {keyDown}
                placeholder='Send a message to Chatbot' className="input-style"/>
                <button onClick={sendMessage} className = "button-style">Send</button>
            </div>
        )
        }
        