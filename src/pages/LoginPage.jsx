import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('doctor@clinic.com')
  const [password, setPassword] = useState('demo1234')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      login({ email, password })
      navigate('/')
    } catch (err) {
      setError(err.message || 'Login failed')
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-mark large">Rx</div>
          <h1>AI-Assisted Prescription</h1>
          <p className="muted">Sign in to generate and review prescription suggestions.</p>
        </div>
        <form onSubmit={handleSubmit} className="form">
          <label className="field">
            <span>Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="doctor@clinic.com" required />
          </label>
          <label className="field">
            <span>Password</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" required />
          </label>
          {error && <div className="error">{error}</div>}
          <button type="submit" className="btn btn-primary btn-full">Sign in</button>
          <p className="hint">Demo login: any email/password works (frontend-only).</p>
        </form>
      </div>
    </div>
  )
}
