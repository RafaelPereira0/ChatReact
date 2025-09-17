import { ChatContext } from "@/contexts/ChatContext"
import { useContext, useState } from "react"

type Props = {
    name: string
}

export const ChatInput = ({name}: Props) => {

    const chatCtx =useContext(ChatContext);
    const [textInput, setTextInput] =useState('');

    const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if(e.code.toLowerCase() === 'enter'){
            if(textInput.trim()){
                chatCtx?.addMessage(name, textInput.trim())
                setTextInput('')
            }   
        }
    }

    return(
        <input type="text" 
            className="w-full bg-transparent text-white text-md outline-none"
            placeholder={`${name}: Digite uma mensagem`}
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyUp={handleKeyUp}
        />
    )
}