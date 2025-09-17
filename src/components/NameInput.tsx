import { UserContext } from "@/contexts/UserContext";
import { useContext, useState } from "react";

export const NameInput = () => {

    const [userName, setUserName] = useState('');
    const userCtx = useContext(UserContext);

    const handleAddUserButton = () => {
        if(userName.trim() && userName.trim() !== 'bot'){
            userCtx?.setUser(userName.trim());

            setUserName('');
        }
    }
    return(
        <>
            <input className="p-3 m-4" type="text" placeholder="Digite seu nome para começar: " value={userName} onChange={(e)=> setUserName(e.target.value)}/>
            <button className="border border-white rounded-md p-2 m-3" onClick={handleAddUserButton}>
                    Começar
            </button>
        </>

    )
}