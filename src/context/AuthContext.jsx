import React, { createContext, useContext, useState, useEffect } from 'react'
import { auth, isFirebaseConfigured } from '../firebase'
import { 
    onAuthStateChanged, 
    signInWithEmailAndPassword, 
    signOut 
} from 'firebase/auth'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null)
    const [isLegacyLoggedIn, setIsLegacyLoggedIn] = useState(
        sessionStorage.getItem('isLoggedIn') === 'true'
    )
    const [loading, setLoading] = useState(true)

    const login = async (email, password) => {
        if (!isFirebaseConfigured) {
            // FALLBACK: Legacy login
            if (email === 'zeta' && password === 'zeta123') {
                setIsLegacyLoggedIn(true)
                sessionStorage.setItem('isLoggedIn', 'true')
                return true
            }
            return false
        }

        try {
            await signInWithEmailAndPassword(auth, email, password)
            return true
        } catch (error) {
            console.error("Login Error:", error.message)
            return false
        }
    }

    const logout = async () => {
        if (!isFirebaseConfigured) {
            setIsLegacyLoggedIn(false)
            sessionStorage.removeItem('isLoggedIn')
            return;
        }
        return signOut(auth)
    }

    useEffect(() => {
        if (!isFirebaseConfigured) {
            setLoading(false)
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user)
            setLoading(false)
        })
        return unsubscribe
    }, [])

    const value = {
        currentUser,
        isLoggedIn: isFirebaseConfigured ? !!currentUser : isLegacyLoggedIn,
        login,
        logout,
        loading,
        isFirebaseConfigured
    }

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
