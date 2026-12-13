import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context
    const [authError, setAuthError] = useState("")

    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        setAuthError("")
        try {
            const data = await login({ email, password })
            setUser(data.user)
            return true
        } catch (err) {
            setAuthError(err.message || "Login failed.")
            return false
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true)
        setAuthError("")
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            return true
        } catch (err) {
            setAuthError(err.message || "Registration failed.")
            return false
        } finally {
            setLoading(false)
        }
    }

    const handleDemoLogin = () => {
        setAuthError("")
        setUser({
            _id: "demo-user",
            username: "Sachin (Demo)",
            email: "demo@prepai.app",
            isDemo: true
        })
        setLoading(false)
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            if (!user?.isDemo) {
                await logout()
            }
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getMe()
                if (data?.user) {
                    setUser(data.user)
                }
            } finally {
                setLoading(false)
            }
        }

        if (!user) {
            getAndSetUser()
        } else {
            setLoading(false)
        }
    }, [])

    return { user, loading, authError, handleRegister, handleLogin, handleDemoLogin, handleLogout }
}
