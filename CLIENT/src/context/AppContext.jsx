import React, { createContext, useEffect, useState } from 'react'

export const AppContext = createContext()

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem('imagifyUser'))
  } catch {
    return null
  }
}

const AppContextProvider = (props) => {
  const [user, setUser] = useState(readUser)
  const [showLogin, setShowLogin] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    localStorage.setItem('imagifyUser', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 2500)
    return () => clearTimeout(timer)
  }, [message])

  const addCredits = (amount) =>
    setUser((current) => ({ ...current, credits: current.credits + amount }))

  const value = { user, setUser, showLogin, setShowLogin, addCredits, setMessage }

  return (
    <AppContext.Provider value={value}>
      {props.children}
      {message && (
        <div role="status" className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-zinc-800 text-white px-6 py-2 rounded-full">
          {message}
        </div>
      )}
    </AppContext.Provider>
  )
}

export default AppContextProvider
