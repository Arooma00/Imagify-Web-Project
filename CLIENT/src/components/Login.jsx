import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'

const field = 'w-full border border-gray-300 rounded-full px-5 py-2 mt-3 outline-blue-500'

const Login = () => {
  const { setUser, setShowLogin } = useContext(AppContext)
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [isForgot, setIsForgot] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setShowLogin(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setShowLogin])

  // Demo login until the backend is built
  const submit = (e) => {
    e.preventDefault()
    setLoading(true)
    const data = Object.fromEntries(new FormData(e.target))
    setTimeout(() => {
      setUser({ name: data.name || data.email.split('@')[0], email: data.email, credits: 5 })
      setShowLogin(false)
    }, 1200)
  }

  const wrapper = 'fixed inset-0 z-40 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4'

  if (isForgot) {
    return (
      <div onClick={() => setShowLogin(false)} className={wrapper}>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl p-8 w-full max-w-sm text-center">
          <h2 className="text-2xl font-medium">Reset Password</h2>
          <input type="email" placeholder="Email" required className={field} />
          {sent && <p className="mt-3 text-sm text-green-700">Demo: no email is sent yet. It will work with the backend.</p>}
          <button className="w-full mt-5 py-2 rounded-full bg-blue-600 text-white">Send reset link</button>
          <button type="button" onClick={() => { setIsForgot(false); setSent(false) }} className="mt-4 text-sm text-blue-600">Back to Login</button>
        </form>
      </div>
    )
  }

  return (
    <div onClick={() => setShowLogin(false)} className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4">
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="relative bg-white rounded-xl p-8 w-full max-w-sm text-center">
        <button type="button" aria-label="Close" onClick={() => setShowLogin(false)} className="absolute top-3 right-4 text-gray-400">✕</button>
        <h2 className="text-2xl font-medium text-gray-800">{isSignUp ? 'Sign Up' : 'Login'}</h2>
        {isSignUp && <input name="name" placeholder="Full name" required className={field} />}
        <input name="email" type="email" placeholder="Email" required className={field} />
        <input name="password" type="password" placeholder="Password" minLength={6} required className={field} />
        {!isSignUp && <button type="button" onClick={() => setIsForgot(true)} className="block mt-3 text-sm text-blue-600">Forgot Password?</button>}
        <button disabled={loading} className="w-full mt-5 py-2 rounded-full bg-blue-600 text-white disabled:opacity-50">
          {loading ? 'Please wait...' : isSignUp ? 'Create account' : 'Login'}
        </button>
        <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="mt-4 text-sm text-blue-600">
          {isSignUp ? 'Already have an account? Login' : "Don't have an account? Sign up"}
        </button>
      </form>
    </div>
  )
}

export default Login
