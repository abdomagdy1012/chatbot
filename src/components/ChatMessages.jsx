import robotimage from '../assets/images/robot.png';
import userImage from '../assets/images/user.png';
import './ChatMessages.css';

export function ChatMessages({message , sender }){
            return (
                <div className={
                    sender === "user" 
                        ? "user-style"
                        : "robot-style"  
                }>
                    {sender === 'robot' && <img src={robotimage} className="img-style"/>}
                    <div className="message-text-style">
                        {message}    
                    </div>
                    
                    {sender === 'user' && <img src={userImage} className="img-style"/>}
                </div>
            )
        }