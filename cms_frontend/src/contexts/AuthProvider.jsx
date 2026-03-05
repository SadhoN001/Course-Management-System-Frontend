import { createContext, useContext, useEffect, useState } from "react";
import { login, register } from "../utils/authService";

const AuthContext = createContext()

export const useAuth = () =>{
    const context = useContext(AuthContext)
    if(!context){
        throw new Error('useAuth must be usedin an AuthProvider')
    }
    return context
};


export const AuthProvider = ({children})=>{
    const [user, setUser] = useState(null)
    const [isAuthLoading, setIsAuthLoading] = useState(true)
    const islogged = !!user

    async function registerUser(formData) {
        await register(formData)
    }

    async function loginUser(credentials) {
        const res = await login(credentials)

        const userData = {
        email: res.user.email,
        username: res.user.username,
        role: res.user.role,
        bio: res.user.bio,
        token: res.tokens.access,
        };
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData)); 
        // localStorage.setItem('email', res.user.email)
        // localStorage.setItem('token', res.tokens.access)

    }

    async function getCurrentUser() {
        // const email = localStorage.getItem('email')
        // const token = localStorage.getItem('token')
         const storedUser = localStorage.getItem("user");

        if(storedUser){
            setUser(JSON.parse(storedUser))
        }
        setIsAuthLoading(false);
        
    }

    async function logoutUser(params) {
        setUser(null)
        // localStorage.removeItem('email')
        // localStorage.removeItem('token')
        localStorage.removeItem('user');
    }

    useEffect(()=>{
        getCurrentUser()
    }, [])

    return(
        <AuthContext.Provider value={{ user, registerUser, loginUser, getCurrentUser, logoutUser, isAuthLoading,
        islogged: !!user }}>
            {children}
        </AuthContext.Provider>
    )
}