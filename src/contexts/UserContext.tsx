import { createContext, ReactNode, useState } from "react";

export type UserContextType = {
    user: string;
    setUser: (user: string) => void;
}

export const UserContext =createContext<UserContextType | null>(null);


export const UserProvider = ({children}: {children: ReactNode}) => {

    const [user, setUser] = useState('');
    return(
    <UserContext.Provider value={{user, setUser}}>
        {children}
    </UserContext.Provider>
    )
}


