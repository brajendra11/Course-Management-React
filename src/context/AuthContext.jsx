import React, { createContext } from 'react'
 export let Auth=createContext();
const AuthContext = ({children}) => {
    
  return (
    <div>AuthContext</div>
  )
}

export default AuthContext