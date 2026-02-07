import { useContext, createContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {

    const [token, setToken] = useState(()=> {
        return localStorage.getItem("authToken") || null;
    })

    const login = (username, password) => {

        if(username === "admin" && password === "1234"){
            const token = `fake-token-${username}`;
            setToken(token);
            localStorage.setItem('authToken',token);
            return true;
        }
        return false;
    };

    const logout = () => {
        localStorage.removeItem('authToken');
        setToken(null);
    };

    return(
        <AuthContext.Provider value={{token, login, logout}}>
            {children}
        </AuthContext.Provider>
    )

}

export const useAuthContext = () => useContext(AuthContext);