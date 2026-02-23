import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'

export const AuthContext=createContext()

export const   AuthProvider=({children}) =>{
  const storedUser = localStorage.getItem("user");

const [user, setUser] = useState(
  storedUser && storedUser !== "undefined"
    ? JSON.parse(storedUser)
    : null
);
    const login=(data)=>{
        setUser(data.user);
        localStorage.setItem('user',JSON.stringify(data.user));
        localStorage.setItem('token',data.token);

    };
    const logout=()=>{
        setUser(null)
        localStorage.clear();

    };
  return (
    <AuthContext.Provider value={{user,login,logout}}>
        {children}
    </AuthContext.Provider>
  );
}
