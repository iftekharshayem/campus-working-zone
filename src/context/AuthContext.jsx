import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth, firebaseReady } from '../lib/firebase'

const AuthContext = createContext(null)

export function isInstitutionalEmail(value) {
  return /^[^\s@]+@(?:[a-z0-9-]+\.)*ac\.bd$/i.test(value.trim())
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!auth) {
      setLoading(false)
      return undefined
    }
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser?.emailVerified ? nextUser : null)
      setLoading(false)
    })
  }, [])

  async function register(name, email, password) {
    if (!auth) throw new Error('Firebase setup is not complete yet.')
    if (!isInstitutionalEmail(email)) {
      throw new Error('Use an institutional email such as student@iiuc.ac.bd.')
    }
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password)
    try {
      if (name.trim()) await updateProfile(credential.user, { displayName: name.trim() })
      await sendEmailVerification(credential.user)
    } finally {
      // A newly registered account must verify its email before entering the workspace.
      await signOut(auth)
    }
  }

  async function login(email, password) {
    if (!auth) throw new Error('Firebase setup is not complete yet.')
    if (!isInstitutionalEmail(email)) {
      throw new Error('Use an institutional email such as student@iiuc.ac.bd.')
    }
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password)
    await credential.user.reload()
    if (!credential.user.emailVerified) {
      await signOut(auth)
      throw new Error('Please verify your email from the message sent to your inbox, then sign in again.')
    }
    setUser(credential.user)
  }

  async function logout() {
    if (auth) await signOut(auth)
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, loading, firebaseReady, register, login, logout }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider.')
  return value
}
