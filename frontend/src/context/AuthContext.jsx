import { createContext, useContext, useState } from 'react'
import * as authService from '../services/authService'

const AuthContext = createContext()

// Decode the payload of a JWT without any external dependency.
function decodeToken(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]))
  } catch {
    return null
  }
}

function userFromToken(token) {
  const payload = token ? decodeToken(token) : null
  if (!payload) return null
  return { id: Number(payload.sub), role: payload.role }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(() => userFromToken(localStorage.getItem('token')))

  const login = async (email, password) => {
    const { access_token } = await authService.login(email, password)
    localStorage.setItem('token', access_token)
    setToken(access_token)
    setUser(userFromToken(access_token))
  }

  const register = (data) => authService.register(data)

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  const value = {
    token,
    user,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
