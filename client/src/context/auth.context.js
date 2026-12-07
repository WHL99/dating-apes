import React, { useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = React.createContext()

function AuthProviderWrapper(props) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState(null)

  const verifyStoredToken = async () => {
    try {
      const response = await axios.get(`/auth/verify`)
      setUser(response.data)
      setIsLoggedIn(true)
    } catch (error) {
      setUser(null)
      setIsLoggedIn(false)
    } finally {
      setIsLoading(false)
    }
  }

  const logOutUser = async () => {
    try {
      await axios.post(`/auth/logout`)
    } catch (err) {
      console.error(err)
    } finally {
      setUser(null)
      setIsLoggedIn(false)
    }
  }

  useEffect(() => {
    verifyStoredToken()
  }, [])

  return <AuthContext.Provider value={{ isLoggedIn, isLoading, user, verifyStoredToken, logOutUser }}>{props.children}</AuthContext.Provider>
}

export { AuthProviderWrapper, AuthContext }
