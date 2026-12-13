import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'

const Login = () => {
    const { loading, authError, handleLogin, handleDemoLogin } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        const ok = await handleLogin({ email, password })
        if (ok) {
            navigate('/')
        }
    }

    const onDemoClick = () => {
        handleDemoLogin()
        navigate('/')
    }

    return (
        <main className="auth-page">
            <div className="auth-shell">
                <section className="auth-showcase">
                    <div>
                        <div className="brand-pill">
                            <span className="brand-dot" />
                            <span>PrepAI</span>
                        </div>
                        <h2 style={{ marginTop: "1.5rem" }}>
                            Crack your next tech interview with <span className="highlight">AI precision</span>.
                        </h2>
                        <p className="showcase-sub">
                            Upload your resume, paste any target job description, and get a complete prep strategy in seconds.
                        </p>
                        <ul className="feature-list">
                            <li><span className="check">&#10003;</span> Resume-to-JD Match Score &amp; Skill Gaps</li>
                            <li><span className="check">&#10003;</span> Tailored Technical &amp; Behavioral Q&amp;A</li>
                            <li><span className="check">&#10003;</span> Day-by-Day Study Roadmap &amp; PDF Export</li>
                        </ul>
                    </div>
                    <p className="showcase-footer">Built by Sachin Sharma &bull; MERN + Google Gemini</p>
                </section>

                <div className="form-container">
                    <div className="form-header">
                        <h1>Welcome back</h1>
                        <p>Sign in to access your saved interview plans.</p>
                    </div>

                    {authError && (
                        <div className="auth-error" role="alert">
                            {authError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="email">Email</label>
                            <input
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                id="email"
                                name="email"
                                placeholder="sachin@example.com"
                            />
                        </div>
                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <input
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                            />
                        </div>
                        <button className="button primary-button" type="submit" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    <div className="auth-divider">or</div>

                    <button type="button" className="button secondary-button" onClick={onDemoClick}>
                        Try Interactive Demo (No DB Required)
                    </button>

                    <p className="auth-switch">
                        Don&apos;t have an account? <Link to="/register">Create account</Link>
                    </p>
                </div>
            </div>
        </main>
    )
}

export default Login
