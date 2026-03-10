import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm]         = useState({ email: '', password: '' })
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [fieldErr, setFieldErr] = useState({})

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    setFieldErr(e => ({ ...e, [k]: '' }))
    setError('')
  }

  const validate = () => {
    const errs = {}
    if (!form.email)    errs.email    = 'Email is required'
    if (!form.password) errs.password = 'Password is required'
    setFieldErr(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true); setError('')
    try {
      const { data } = await axios.post('/api/auth/login', form)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />

      <style>{`
        body {
          background: linear-gradient(135deg, #e0f2f1 0%, #e8eaf6 100%);
          min-height: 100vh;
        }
        .card {
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 2px 8px rgba(0,0,0,.05), 0 20px 60px rgba(0,0,0,.08);
        }
        .logo-box {
          width: 42px; height: 42px;
          background: linear-gradient(135deg, #00897b, #00acc1);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 12px rgba(0,137,123,.3);
        }
        .btn-teal {
          background: linear-gradient(135deg, #00897b, #00acc1);
          color: #fff; border: none;
          box-shadow: 0 4px 14px rgba(0,137,123,.3);
          transition: all .2s;
        }
        .btn-teal:hover:not(:disabled) {
          background: linear-gradient(135deg, #00796b, #0097a7);
          color: #fff; transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(0,137,123,.4);
        }
        .btn-teal:disabled { opacity: .6; color: #fff; }
        .form-control:focus {
          border-color: #00897b;
          box-shadow: 0 0 0 3px rgba(0,137,123,.12);
        }
        .form-control.is-invalid:focus {
          box-shadow: 0 0 0 3px rgba(220,53,69,.12);
        }
        .input-group-text {
          background: #f8fafb; border-right: none; color: #b0bac4;
        }
        .form-control { border-left: none; background: #f8fafb; }
        .form-control:focus { border-left: none; }
        .input-group:focus-within .input-group-text,
        .input-group:focus-within .form-control { border-color: #00897b; }
        .eye-btn {
          background: #f8fafb; border: 1.5px solid #dee2e6;
          border-left: none; color: #b0bac4; cursor: pointer;
          transition: color .2s; border-radius: 0 8px 8px 0 !important;
        }
        .eye-btn:hover { color: #6b7a8d; background: #f8fafb; }
        .divider-text { position: relative; text-align: center; }
        .divider-text::before, .divider-text::after {
          content: ''; position: absolute; top: 50%;
          width: 42%; height: 1px; background: #e2e8f0;
        }
        .divider-text::before { left: 0; }
        .divider-text::after  { right: 0; }
        .link-teal { color: #00897b; font-weight: 600; }
        .link-teal:hover { color: #00696b; }
      `}</style>

      <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="card p-4 p-md-5 w-100" style={{ maxWidth: 420 }}>

          {/* Logo */}
          <div className="d-flex align-items-center gap-2 mb-4">
            <div className="logo-box">
              <span style={{ fontSize: 20 }}>🔐</span>
            </div>
            <span className="fw-bold fs-5 text-dark">AuthApp</span>
          </div>

          {/* Heading */}
          <h1 className="fw-bold mb-1" style={{ fontSize: 26, letterSpacing: '-0.03em' }}>
            Welcome back
          </h1>
          <p className="text-secondary mb-4" style={{ fontSize: 14 }}>
            Sign in to your account to continue.
          </p>

          {/* API Error */}
          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 py-2 px-3" style={{ fontSize: 13 }}>
              <i className="bi bi-exclamation-triangle-fill" /> {error}
            </div>
          )}

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-uppercase"
              style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>
              Email
            </label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-envelope" /></span>
              <input
                type="email"
                className={`form-control${fieldErr.email ? ' is-invalid' : ''}`}
                placeholder="you@example.com"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                autoFocus
              />
            </div>
            {fieldErr.email && (
              <div className="text-danger mt-1" style={{ fontSize: 12 }}>
                <i className="bi bi-exclamation-circle me-1" />{fieldErr.email}
              </div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-uppercase"
              style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>
              Password
            </label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-lock" /></span>
              <input
                type={showPw ? 'text' : 'password'}
                className={`form-control${fieldErr.password ? ' is-invalid' : ''}`}
                placeholder="Your password"
                value={form.password}
                onChange={e => set('password', e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
              <button className="eye-btn btn px-3" onClick={() => setShowPw(v => !v)} type="button">
                <i className={`bi bi-${showPw ? 'eye-slash' : 'eye'}`} />
              </button>
            </div>
            {fieldErr.password && (
              <div className="text-danger mt-1" style={{ fontSize: 12 }}>
                <i className="bi bi-exclamation-circle me-1" />{fieldErr.password}
              </div>
            )}
          </div>

          {/* Forgot password */}
          <div className="text-end mb-4" style={{ marginTop: -8 }}>
            <Link to="/forgot-password" className="link-teal text-decoration-none" style={{ fontSize: 12 }}>
              Forgot password?
            </Link>
          </div>

          {/* Submit */}
          <button
            className="btn btn-teal w-100 fw-bold py-2"
            onClick={handleSubmit}
            disabled={loading}
            style={{ borderRadius: 10, fontSize: 15 }}
          >
            {loading
              ? <><span className="spinner-border spinner-border-sm me-2" />Signing in...</>
              : <>Sign In <i className="bi bi-arrow-right ms-1" /></>
            }
          </button>

          {/* Divider */}
          <div className="divider-text my-4 text-secondary" style={{ fontSize: 12 }}>or</div>

          {/* Switch to signup */}
          <p className="text-center text-secondary mb-0" style={{ fontSize: 14 }}>
            Don't have an account?{' '}
            <Link to="/signup" className="link-teal text-decoration-none">Create one</Link>
          </p>

        </div>
      </div>
    </>
  )
}