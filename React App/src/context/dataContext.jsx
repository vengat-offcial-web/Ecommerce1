import { createContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const name = "kjsdv"
    return(
        <AuthContext.Provider value={name}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext;