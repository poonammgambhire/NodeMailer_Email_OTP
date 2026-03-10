import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function EnterEmail() {
  const navigate          = useNavigate()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSend = async () => {
    if (!email)                       return setError('Please enter your email')
    if (!/\S+@\S+\.\S+/.test(email)) return setError('Please enter a valid email')
    setLoading(true); setError('')
    try {
      await axios.post('/api/forgot/forgot-password', { email })
      sessionStorage.setItem('reset_email', email)
      navigate('/verify-otp')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
      <style>{`
        body { background: linear-gradient(135deg,#e0f2f1,#e8eaf6); min-height:100vh; }
        .card { border-radius:20px;border:1px solid #e2e8f0;box-shadow:0 20px 60px rgba(0,0,0,.08);animation:rise .4s ease; }
        @keyframes rise { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .logo-box { width:42px;height:42px;background:linear-gradient(135deg,#00897b,#00acc1);border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,137,123,.3); }
        .step-icon { width:56px;height:56px;border-radius:16px;background:rgba(0,137,123,.1);border:1px solid rgba(0,137,123,.2);display:flex;align-items:center;justify-content:center;font-size:24px;color:#00897b;margin-bottom:16px; }
        .input-group-text { background:#f8fafb;border-right:none;color:#b0bac4; }
        .form-control { border-left:none;background:#f8fafb; }
        .form-control:focus { border-color:#00897b;box-shadow:0 0 0 3px rgba(0,137,123,.12);border-left:none;background:#fff; }
        .input-group:focus-within .input-group-text,
        .input-group:focus-within .form-control { border-color:#00897b; }
        .btn-teal { background:linear-gradient(135deg,#00897b,#00acc1);color:#fff;border:none;box-shadow:0 4px 14px rgba(0,137,123,.3);transition:all .2s; }
        .btn-teal:hover:not(:disabled) { background:linear-gradient(135deg,#00796b,#0097a7);color:#fff;transform:translateY(-1px); }
        .btn-teal:disabled { opacity:.6;color:#fff; }
        .link-teal { color:#00897b;font-weight:600;text-decoration:none; }
        .link-teal:hover { text-decoration:underline; }
      `}</style>

      <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="card p-4 p-md-5 w-100" style={{ maxWidth: 420 }}>

          <div className="d-flex align-items-center gap-2 mb-4">
            <div className="logo-box"><span style={{ fontSize: 20 }}>🔐</span></div>
            <span className="fw-bold fs-6">AuthApp</span>
          </div>

          <div className="step-icon"><i className="bi bi-envelope-fill" /></div>

          <h4 className="fw-bold mb-1">Forgot Password?</h4>
          <p className="text-secondary mb-4" style={{ fontSize: 14 }}>
            Enter your email address and we'll send you an OTP.
          </p>

          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 py-2 px-3 mb-3" style={{ fontSize: 13 }}>
              <i className="bi bi-exclamation-triangle-fill" /> {error}
            </div>
          )}

          <div className="mb-4">
            <label className="form-label fw-semibold text-uppercase mb-1"
              style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>
              Email Address
            </label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-envelope" /></span>
              <input
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value={email}
                onChange={e => { setEmail(e.target.value); setError('') }}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                autoFocus
              />
            </div>
          </div>

          <button className="btn btn-teal w-100 fw-bold py-2 mb-3"
            onClick={handleSend} disabled={loading}
            style={{ borderRadius: 10, fontSize: 15 }}>
            {loading
              ? <><span className="spinner-border spinner-border-sm me-2" />Sending OTP...</>
              : <>Send OTP <i className="bi bi-arrow-right ms-1" /></>}
          </button>

          <p className="text-center text-secondary mb-0" style={{ fontSize: 14 }}>
            Remembered your password? <Link to="/login" className="link-teal">Sign in</Link>
          </p>

        </div>
      </div>
    </>
  )
}