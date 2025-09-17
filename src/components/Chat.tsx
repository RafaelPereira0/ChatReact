import { UserContext } from "@/contexts/UserContext"
import { useContext, useState } from "react";
import { NameInput } from "./NameInput";
import { ChatInput } from "./ChatInput";
import { ChatMessages } from "./ChatMessages";

export const Chat = () => {

    const userCtx = useContext(UserContext);

    return(
        <div className="border border-white/50 rounded-md">
            {userCtx?.user && (
                <>
                    <div className="h-96 p-3 overflow-y-scroll">
                        <ChatMessages/>
                    </div>    
                    <div className="border-t border-white/30 p-3">
                        <ChatInput name={userCtx.user}/>
                    </div>
                    <div className="border-t border-white/30 p-3">
                        <ChatInput name='bot'/>
                    </div>
                </>
            )}
            {!userCtx?.user && (<div className="flex flex-col">
                <NameInput/>
            </div>)}
        </div>
    )
}