import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api/api'

export default function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    try {
      setLoading(true)

      const res = await API.post('/auth/register', {
        email: form.email,
        username: form.username,
        password: form.password,
      })

      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))

      navigate('/home')
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-root d-flex align-items-center justify-content-center">
      <div className="auth-card p-5 shadow-lg">
        <div className="text-center mb-4">
          <h2 className="text-white">Create an account</h2>
        </div>

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label small text-muted">Email *</label>
            <input
              className="form-control form-control-dark"
              name="email"
              onChange={handleChange}
              placeholder="you@example.com"
              required
              type="email"
              value={form.email}
            />
          </div>

          <div className="mb-3">
            <label className="form-label small text-muted">Username *</label>
            <input
              className="form-control form-control-dark"
              name="username"
              onChange={handleChange}
              placeholder="cooluser123"
              required
              value={form.username}
            />
          </div>

          <div className="mb-3">
            <label className="form-label small text-muted">Password *</label>
            <input
              className="form-control form-control-dark"
              name="password"
              onChange={handleChange}
              required
              type="password"
              value={form.password}
            />
          </div>

          <div className="mb-3">
            <label className="form-label small text-muted">Confirm Password *</label>
            <input
              className="form-control form-control-dark"
              name="confirmPassword"
              onChange={handleChange}
              required
              type="password"
              value={form.confirmPassword}
            />
          </div>

          {error && <div className="auth-error mb-3">{error}</div>}

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Creating account...' : 'Continue'}
          </button>
        </form>

        <p className="text-center mt-3 small text-muted">Already have an account? <Link to="/">Log In</Link></p>
      </div>
    </div>
  )
}
