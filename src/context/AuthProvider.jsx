import { createContext, useEffect, useState } from 'react'
import { getlocalstorage } from "../utils/localstorage.jsx";



export const AuthContext = createContext(null)

const AuthProvider = ({ children }) => {
  const [userData, setuserData] = useState(null)

  useEffect(() => {
    const data = getlocalstorage()
    if (!data) return

    const { Employees = [], Admin = null } = data
    setuserData({ Employees, Admin })
  }, [])

  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider