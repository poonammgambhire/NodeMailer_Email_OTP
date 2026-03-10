import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function ResetPassword() {
  const navigate                  = useNavigate()
  const [newPw, setNewPw]         = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [showPw, setShowPw]       = useState(false)
  const [showCp, setShowCp]       = useState(false)
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState('')
  const email                     = sessionStorage.getItem('reset_email') || ''
  const otp                       = sessionStorage.getItem('reset_otp') || ''

  const pwStrength = (pw) => {
    let s = 0
    if (pw.length >= 6)           s++
    if (/[A-Z]/.test(pw))        s++
    if (/[0-9]/.test(pw))        s++
    if (/[^A-Za-z0-9]/.test(pw)) s++
    return s
  }
  const strength = pwStrength(newPw)
  const strLabel = ['', 'Weak', 'Fair', 'Good', 'Strong']
  const strColor = ['', '#dc3545', '#fd7e14', '#0dcaf0', '#00897b']
  const strText  = ['', 'danger', 'warning', 'info', 'success']

  const handleReset = async () => {
    if (!newPw)              return setError('Please enter a new password')
    if (newPw.length < 6)   return setError('Password must be at least 6 characters')
    if (newPw !== confirmPw) return setError('Passwords do not match')
    setLoading(true); setError('')
    try {
      await axios.post('/api/forgot/reset-password', { email, otp, newPassword: newPw })
      sessionStorage.removeItem('reset_email')
      sessionStorage.removeItem('reset_otp')
      navigate('/password-updated')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update password. Please try again.')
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
        .eye-btn { background:#f8fafb;border:1.5px solid #dee2e6;border-left:none;color:#b0bac4;cursor:pointer;transition:color .2s;border-radius:0 8px 8px 0!important; }
        .eye-btn:hover { color:#6b7a8d;background:#f8fafb; }
        .btn-teal { background:linear-gradient(135deg,#00897b,#00acc1);color:#fff;border:none;box-shadow:0 4px 14px rgba(0,137,123,.3);transition:all .2s; }
        .btn-teal:hover:not(:disabled) { background:linear-gradient(135deg,#00796b,#0097a7);color:#fff;transform:translateY(-1px); }
        .btn-teal:disabled { opacity:.6;color:#fff; }
        .strength-seg { height:4px;border-radius:99px;background:#e2e8f0;flex:1;transition:background .3s; }
      `}</style>

      <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="card p-4 p-md-5 w-100" style={{ maxWidth: 420 }}>

          <div className="d-flex align-items-center gap-2 mb-4">
            <div className="logo-box"><span style={{ fontSize: 20 }}>🔐</span></div>
            <span className="fw-bold fs-6">AuthApp</span>
          </div>

          <div className="step-icon"><i className="bi bi-lock-fill" /></div>

          <h4 className="fw-bold mb-1">Set New Password</h4>
          <p className="text-secondary mb-4" style={{ fontSize: 14 }}>
            Create a strong password — at least 6 characters.
          </p>

          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 py-2 px-3 mb-3" style={{ fontSize: 13 }}>
              <i className="bi bi-exclamation-triangle-fill" /> {error}
            </div>
          )}

          <div className="mb-3">
            <label className="form-label fw-semibold text-uppercase mb-1"
              style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>
              New Password
            </label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-lock" /></span>
              <input
                type={showPw ? 'text' : 'password'}
                className="form-control"
                placeholder="Min. 6 characters"
                value={newPw}
                onChange={e => { setNewPw(e.target.value); setError('') }}
                autoFocus
              />
              <button className="eye-btn btn px-3" type="button" onClick={() => setShowPw(v => !v)}>
                <i className={`bi bi-${showPw ? 'eye-slash' : 'eye'}`} />
              </button>
            </div>
            {newPw && (
              <div className="mt-2">
                <div className="d-flex gap-1 mb-1">
                  {[1, 2, 3, 4].map(n => (
                    <div key={n} className="strength-seg"
                      style={{ background: strength >= n ? strColor[strength] : '#e2e8f0' }} />
                  ))}
                </div>
                <small className={`text-${strText[strength]} fw-semibold`}>{strLabel[strength]}</small>
              </div>
            )}
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold text-uppercase mb-1"
              style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>
              Confirm Password
            </label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-lock-fill" /></span>
              <input
                type={showCp ? 'text' : 'password'}
                className={`form-control${confirmPw && confirmPw !== newPw ? ' is-invalid' : ''}`}
                placeholder="Re-enter your password"
                value={confirmPw}
                onChange={e => { setConfirmPw(e.target.value); setError('') }}
                onKeyDown={e => e.key === 'Enter' && handleReset()}
              />
              <button className="eye-btn btn px-3" type="button" onClick={() => setShowCp(v => !v)}>
                <i className={`bi bi-${showCp ? 'eye-slash' : 'eye'}`} />
              </button>
            </div>
            {confirmPw && confirmPw !== newPw && (
              <div className="text-danger mt-1" style={{ fontSize: 12 }}>
                <i className="bi bi-exclamation-circle me-1" />Passwords do not match
              </div>
            )}
          </div>

          <button className="btn btn-teal w-100 fw-bold py-2"
            onClick={handleReset} disabled={loading || !newPw || !confirmPw}
            style={{ borderRadius: 10, fontSize: 15 }}>
            {loading
              ? <><span className="spinner-border spinner-border-sm me-2" />Updating...</>
              : <>Update Password <i className="bi bi-check-lg ms-1" /></>}
          </button>

        </div>
      </div>
    </>
  )
}