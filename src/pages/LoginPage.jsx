import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        const success = await login(username, password)
        if (success) {
            navigate('/admin')
        } else {
            setError('Authentication failed. Please check your credentials.')
        }
    }

    return (
        <div className="login-split">
            <div className="login-left">
                <div className="login-left-content reveal">
                    <h2>ZETA ENGINEERING</h2>
                    <h1 style={{ letterSpacing: '0.2rem', margin: '1rem 0', color: 'var(--primary)' }}>CENTRAL COMMAND</h1>
                    <p style={{ opacity: 0.8, maxWidth: '400px' }}>Secure portal for managing internal resources, portfolio updates, and structural service data.</p>
                </div>
            </div>
            
            <div className="login-right">
                <div className="login-card glass reveal delay-1">
                    <h2 className="text-center" style={{ marginBottom: '0.5rem' }}>INTERNAL ACCESS</h2>
                    <p className="text-center" style={{ opacity: 0.6, marginBottom: '2rem', fontSize: '0.9rem' }}>Please verify your administrative credentials.</p>
                    
                    <form onSubmit={handleSubmit} className="modern-form">
                        <div className="form-group">
                            <label>OPERATOR ID</label>
                            <input 
                                type="text" 
                                value={username} 
                                onChange={(e) => setUsername(e.target.value)} 
                                required 
                                className="modern-input"
                                placeholder="Enter Username..."
                            />
                        </div>
                        <div className="form-group mt-3">
                            <label>SECURITY KEY</label>
                            <input 
                                type="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                                className="modern-input"
                                placeholder="••••••••••••"
                            />
                        </div>
                        {error && <p className="error-msg text-center mt-3" style={{ color: '#ff4d4d' }}>{error}</p>}
                        
                        <button type="submit" className="btn btn-primary w-100 mt-4" style={{ padding: '1rem' }}>
                            AUTHENTICATE
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default LoginPage
