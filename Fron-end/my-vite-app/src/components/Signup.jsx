import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function pwStrength(pw) {
  let s = 0
  if (pw.length >= 6)           s++
  if (/[A-Z]/.test(pw))        s++
  if (/[0-9]/.test(pw))        s++
  if (/[^A-Za-z0-9]/.test(pw)) s++
  return s
}

const strLabel  = ['', 'Weak', 'Fair', 'Good', 'Strong']
const strColor  = ['', 'danger', 'warning', 'info', 'success']

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm]         = useState({ name: '', email: '', password: '' })
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState('')
  const [fieldErr, setFieldErr] = useState({})

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    setFieldErr(e => ({ ...e, [k]: '' }))
    setError('')
    setSuccess('')
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim())  errs.name     = 'Name is required'
    if (!form.email)        errs.email    = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.password)     errs.password = 'Password is required'
    else if (form.password.length < 6)    errs.password = 'Minimum 6 characters'
    setFieldErr(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true); setError(''); setSuccess('')
    try {
      const { data } = await axios.post('/api/auth/register', form)

      // Show success message instead of auto-login
      setSuccess(`Registration successful! An email has been sent to ${form.email}`)

      // Optionally store token/user if you want auto-login
      // localStorage.setItem('token', data.token)
      // localStorage.setItem('user', JSON.stringify(data.user))

      // Redirect to login after 3 seconds
      setTimeout(() => navigate('/login'), 3000)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const strength = pwStrength(form.password)

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />

      <style>{`
        body { background: linear-gradient(135deg, #e0f2f1, #e8eaf6); min-height: 100vh; }
        .auth-card { border-radius: 20px; border: 1px solid #e2e8f0; box-shadow: 0 2px 8px rgba(0,0,0,.05), 0 20px 60px rgba(0,0,0,.08); animation: rise .4s cubic-bezier(.22,1,.36,1); }
        @keyframes rise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .logo-box { width: 42px; height: 42px; background: linear-gradient(135deg, #00897b, #00acc1); border-radius: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,137,123,.3); flex-shrink: 0; }
        .btn-teal { background: linear-gradient(135deg, #00897b, #00acc1); color: #fff; border: none; box-shadow: 0 4px 14px rgba(0,137,123,.3); transition: all .2s; }
        .btn-teal:hover:not(:disabled) { background: linear-gradient(135deg, #00796b, #0097a7); color: #fff; transform: translateY(-1px); box-shadow: 0 8px 20px rgba(0,137,123,.4); }
        .btn-teal:disabled { opacity: .6; color: #fff; }
        .input-group-text { background: #f8fafb; border-right: none; color: #b0bac4; }
        .form-control { border-left: none; background: #f8fafb; }
        .form-control:focus { border-color: #00897b; box-shadow: 0 0 0 3px rgba(0,137,123,.12); border-left: none; }
        .input-group:focus-within .input-group-text, .input-group:focus-within .form-control { border-color: #00897b; }
        .input-group.is-invalid-group .input-group-text, .input-group.is-invalid-group .form-control { border-color: #dc3545; }
        .eye-btn { background: #f8fafb; border: 1.5px solid #dee2e6; border-left: none; color: #b0bac4; cursor: pointer; transition: color .2s; border-radius: 0 8px 8px 0 !important; }
        .eye-btn:hover { color: #6b7a8d; background: #f8fafb; }
        .strength-seg { height: 4px; border-radius: 99px; background: #e2e8f0; flex: 1; transition: background .3s; }
        .link-teal { color: #00897b; font-weight: 600; }
        .link-teal:hover { color: #00696b; }
        .divider-line { display: flex; align-items: center; gap: 12px; color: #b0bac4; font-size: 12px; }
        .divider-line::before, .divider-line::after { content: ''; flex: 1; height: 1px; background: #e2e8f0; }
      `}</style>

      <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="card auth-card p-4 p-md-5 w-100" style={{ maxWidth: 420 }}>

          {/* Logo */}
          <div className="d-flex align-items-center gap-2 mb-4">
            <div className="logo-box"><span style={{ fontSize: 20 }}>🔐</span></div>
            <span className="fw-bold fs-5 text-dark">AuthApp</span>
          </div>

          {/* Heading */}
          <h1 className="fw-bold mb-1" style={{ fontSize: 26, letterSpacing: '-0.03em' }}>Create account</h1>
          <p className="text-secondary mb-4" style={{ fontSize: 14 }}>Join us today — it only takes a minute.</p>

          {/* API Error */}
          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 py-2 px-3 mb-3" style={{ fontSize: 13 }}>
              <i className="bi bi-exclamation-triangle-fill" />
              {error}
            </div>
          )}

          {/* Success message */}
          {success && (
            <div className="alert alert-success d-flex align-items-center gap-2 py-2 px-3 mb-3" style={{ fontSize: 13 }}>
              <i className="bi bi-check-circle-fill" />
              {success}
            </div>
          )}

          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-uppercase mb-1" style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>Full Name</label>
            <div className={`input-group${fieldErr.name ? ' is-invalid-group' : ''}`}>
              <span className="input-group-text"><i className="bi bi-person" /></span>
              <input
                type="text"
                className={`form-control${fieldErr.name ? ' is-invalid' : ''}`}
                placeholder="John Doe"
                value={form.name}
                onChange={e => set('name', e.target.value)}
                autoFocus
                disabled={loading}
              />
            </div>
            {fieldErr.name && <div className="text-danger mt-1" style={{ fontSize: 12 }}><i className="bi bi-exclamation-circle me-1" />{fieldErr.name}</div>}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-uppercase mb-1" style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>Email</label>
            <div className={`input-group${fieldErr.email ? ' is-invalid-group' : ''}`}>
              <span className="input-group-text"><i className="bi bi-envelope" /></span>
              <input
                type="email"
                className={`form-control${fieldErr.email ? ' is-invalid' : ''}`}
                placeholder="you@example.com"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                disabled={loading}
              />
            </div>
            {fieldErr.email && <div className="text-danger mt-1" style={{ fontSize: 12 }}><i className="bi bi-exclamation-circle me-1" />{fieldErr.email}</div>}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-uppercase mb-1" style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>Password</label>
            <div className={`input-group${fieldErr.password ? ' is-invalid-group' : ''}`}>
              <span className="input-group-text"><i className="bi bi-lock" /></span>
              <input
                type={showPw ? 'text' : 'password'}
                className={`form-control${fieldErr.password ? ' is-invalid' : ''}`}
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={e => set('password', e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                disabled={loading}
              />
              <button className="eye-btn btn px-3" type="button" onClick={() => setShowPw(v => !v)}>
                <i className={`bi bi-${showPw ? 'eye-slash' : 'eye'}`} />
              </button>
            </div>

            {/* Password strength bar */}
            {form.password && (
              <div className="mt-2">
                <div className="d-flex gap-1 mb-1">
                  {[1,2,3,4].map(n => (
                    <div
                      key={n}
                      className="strength-seg"
                      style={{ background: strength >= n ? ['', '#dc3545', '#fd7e14', '#0dcaf0', '#00897b'][strength] : '#e2e8f0' }}
                    />
                  ))}
                </div>
                <small className={`text-${strColor[strength]} fw-semibold`}>{strLabel[strength]}</small>
              </div>
            )}

            {fieldErr.password && <div className="text-danger mt-1" style={{ fontSize: 12 }}><i className="bi bi-exclamation-circle me-1" />{fieldErr.password}</div>}
          </div>

          {/* Submit */}
          <button className="btn btn-teal w-100 fw-bold py-2 mt-1" onClick={handleSubmit} disabled={loading} style={{ borderRadius: 10, fontSize: 15 }}>
            {loading ? <><span className="spinner-border spinner-border-sm me-2" />Creating account...</> : <>Create Account <i className="bi bi-arrow-right ms-1" /></>}
          </button>

          {/* Divider */}
          <div className="divider-line my-4">or</div>

          {/* Switch to login */}
          <p className="text-center text-secondary mb-0" style={{ fontSize: 14 }}>
            Already have an account? <Link to="/login" className="link-teal text-decoration-none">Sign in</Link>
          </p>

        </div>
      </div>
    </>
  )
}