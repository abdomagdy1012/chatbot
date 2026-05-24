import { ChatMessages } from "./ChatMessages";
import { useEffect , useRef } from "react";
import './ChatMessage.css';

function useAutoScroll(dependencies){
                const chatMessageRef = useRef(null)

                useEffect(()=>{
                    const containerEle = chatMessageRef.current;
                    if (containerEle){
                        containerEle.scrollTop = containerEle.scrollHeight
                    }
                },dependencies)
                    return chatMessageRef;
        }

function ChatMessage({chatMessage}){
      
            const chatMessageRef = useAutoScroll([chatMessage])
            

                if(chatMessage.length===0){
                    return (
                        <>
                          <p className="Empty-para">Welcome to chatbot project! send a message using textbox below</p>  
                        </>
                    )
                }
               
               return (
                
                <div className="messages-container"
                ref={chatMessageRef}
                >
                    {chatMessage.map((Chatmessage) =>{
                        return(
                        
                                <ChatMessages
                                message = {Chatmessage.message}
                                sender = {Chatmessage.sender}
                                key = {Chatmessage.id}
                                />
                        
                        );
                    })}
                </div>
            );
        }
export default ChatMessage