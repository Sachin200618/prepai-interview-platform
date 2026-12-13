import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'

const Register = () => {
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const { loading, authError, handleRegister, handleDemoLogin } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        const ok = await handleRegister({ username, email, password })
        if (ok) {
            navigate("/")
        }
    }

    const onDemoClick = () => {
        handleDemoLogin()
        navigate("/")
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
                            Turn every job posting into a <span className="highlight">winning plan</span>.
                        </h2>
                        <p className="showcase-sub">
                            Designed for software engineers preparing for off-campus and startup technical rounds.
                        </p>
                        <ul className="feature-list">
                            <li><span className="check">&#10003;</span> PDF Resume Parsing with Multer</li>
                            <li><span className="check">&#10003;</span> Structured JSON Outputs via Zod</li>
                            <li><span className="check">&#10003;</span> ATS-Friendly Resume PDF Export</li>
                        </ul>
                    </div>
                    <p className="showcase-footer">Built by Sachin Sharma &bull; MERN + Google Gemini</p>
                </section>

                <div className="form-container">
                    <div className="form-header">
                        <h1>Create account</h1>
                        <p>Start generating personalized interview roadmaps.</p>
                    </div>

                    {authError && (
                        <div className="auth-error" role="alert">
                            {authError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="username">Full Name / Username</label>
                            <input
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                type="text"
                                id="username"
                                name="username"
                                placeholder="Sachin Sharma"
                            />
                        </div>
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
                                placeholder="Create a strong password"
                            />
                        </div>

                        <button className="button primary-button" type="submit" disabled={loading}>
                            {loading ? "Creating account..." : "Create Account"}
                        </button>
                    </form>

                    <div className="auth-divider">or</div>

                    <button type="button" className="button secondary-button" onClick={onDemoClick}>
                        Try Interactive Demo (No DB Required)
                    </button>

                    <p className="auth-switch">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </p>
                </div>
            </div>
        </main>
    )
}

export default Register
