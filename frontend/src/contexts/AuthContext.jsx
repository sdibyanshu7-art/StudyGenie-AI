import { createContext, useContext, useEffect, useState } from 'react'
import API from '../services/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('studygenie_token'))
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (token) {
      const storedUser = localStorage.getItem('studygenie_user')
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
    }
    setLoading(false)
  }, [token])

  const login = async (email, password) => {
    setError(null)
    try {
      const response = await API.post('/login', { email, password })
      const { access_token, user: userData } = response.data
      localStorage.setItem('studygenie_token', access_token)
      localStorage.setItem('studygenie_user', JSON.stringify(userData))
      setToken(access_token)
      setUser(userData)
      return userData
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed')
      throw err
    }
  }

  const signup = async (name, email, password) => {
    setError(null)
    try {
      const response = await API.post('/signup', { name, email, password })
      const { access_token, user: userData } = response.data
      localStorage.setItem('studygenie_token', access_token)
      localStorage.setItem('studygenie_user', JSON.stringify(userData))
      setToken(access_token)
      setUser(userData)
      return userData
    } catch (err) {
      setError(err.response?.data?.detail || 'Signup failed')
      throw err
    }
  }

  const logout = () => {
    localStorage.removeItem('studygenie_token')
    localStorage.removeItem('studygenie_user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
