import React, { createContext, useContext, useEffect, useState } from 'react'
import { getlocalStorage, setlocalStorage } from '../utlis/LocalStorage';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const [userData, setuserData] = useState(null)

  useEffect(() => {
    setlocalStorage()
    const { employees} = getlocalStorage()
    setuserData(employees)
  }, [])

  return (
    <div>
      <AuthContext.Provider value={[userData,setuserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider
