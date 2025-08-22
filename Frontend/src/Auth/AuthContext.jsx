import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({children})=>{

    const isValidToken = (token)=>{
        try{
            const decoded = jwtDecode(token);
            const currentTime = Date.now()/1000;
            return decoded.exp>currentTime;
        }catch(err){
            return false;
        }
    }

    const [token, setToken] = useState(()=>{
         const savedToken = localStorage.getItem("token");
         return savedToken && isValidToken(savedToken) ?savedToken:null;
    });
    const [user, setUser] = useState(()=>{
        const savedToken = localStorage.getItem("token");
        if(savedToken && isValidToken(savedToken)){
            const decoded = jwtDecode(savedToken);
            return {name: decoded.sub, role: decoded.role};
        }
        return null;
    });


    
    
    // useEffect(()=>{
    //     const savedToken = localStorage.getItem("token");
    //     if(savedToken && isValidToken(savedToken)){
    //         setToken(savedToken);
    //         const decoded = jwtDecode(savedToken);
    //         const obj = {name: decoded.sub,role:decoded.role};
    //         setUser({...user, name: decoded.sub, role: decoded.role});
    //     }else{
    //         localStorage.removeItem("token");
    //         setUser(null);
            
    //     } 
        
    // },[])

    const logout = ()=>{
        setToken(null);
        setUser(null);
        localStorage.removeItem("token");
        // console.log("logout")
    }

    const login = (newToken)=>{
        if(isValidToken(newToken)){
            setToken(newToken);
            localStorage.setItem("token", newToken);
            const decoded = jwtDecode(newToken);
            setUser({name: decoded.sub, role: decoded.role});
        }else {
            console.warn("Invalid or expired token");
        }
        // console.log("login")
    }

    // Auto logout when token expires

    useEffect(()=>{
        if(!token) return;

        const decoded = jwtDecode(token);
        const exp = decoded.exp*1000;
        const timeout = exp - Date.now();
        if(timeout>0){
            const timer = setTimeout(() => {
                logout();
                setUser(null);
                alert("Session expired. Please log in again")
            }, timeout);

            return ()=>clearTimeout(timer);
        }else {
            setUser(null)
            logout(); //already expired
        }
       
    }, [token]);

    

    return (
        <AuthContext.Provider value={{token, login, logout, user}}>
            {children}
        </AuthContext.Provider>
    );
}