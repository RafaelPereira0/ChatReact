import { ChatContext } from "@/contexts/ChatContext"
import { UserContext } from "@/contexts/UserContext";
import { useContext } from "react"

export const ChatMessages = ()=> {

    const chatCtx = useContext(ChatContext);
    const userCtx = useContext(UserContext)

    return(
        <div className="flex flex-col gap-2">
            {chatCtx?.chat.map(item => (
                <div 
                    key={item.id} 
                    className={`border border-white/20 rounded-md p-3 text-sm ${item.user === userCtx?.user ? 'self-end bg-white/10 text-right' : 'self-start bg-white/5 text-left'}`}>
                    
                    <div className="font-bold">
                        {item.user}
                    </div>
                    <p>
                        {item.text}
                    </p>
                </div>
            ))}
        </div>
    )
}