import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function VerifyOTP() {
  const navigate              = useNavigate()
  const [otp, setOtp]         = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [timer, setTimer]     = useState(60)
  const [resending, setResending] = useState(false)
  const otpRefs               = useRef([])
  const timerRef              = useRef(null)
  const email                 = sessionStorage.getItem('reset_email') || ''

  useEffect(() => {
    startTimer()
    return () => clearInterval(timerRef.current)
  }, [])

  const startTimer = () => {
    clearInterval(timerRef.current)
    setTimer(60)
    timerRef.current = setInterval(() => {
      setTimer(t => {
        if (t <= 1) { clearInterval(timerRef.current); return 0 }
        return t - 1
      })
    }, 1000)
  }

  const handleChange = (i, val) => {
    if (!/^\d?$/.test(val)) return
    const next = [...otp]; next[i] = val; setOtp(next)
    setError('')
    if (val && i < 5) otpRefs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0)
      otpRefs.current[i - 1]?.focus()
    if (e.key === 'Enter') handleVerify()
  }

  const handlePaste = (e) => {
    const p = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (p.length === 6) {
      setOtp(p.split(''))
      otpRefs.current[5]?.focus()
    }
  }

  const handleVerify = async () => {
    const otpValue = otp.join('')
    if (otpValue.length < 6) return setError('Please enter the 6-digit OTP')
    setLoading(true); setError('')
    try {
      await axios.post('/api/forgot/verify-otp', { email, otp: otpValue })
      sessionStorage.setItem('reset_otp', otpValue)
      navigate('/reset-password')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP. Please try again.')
      setOtp(['', '', '', '', '', ''])
      otpRefs.current[0]?.focus()
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    if (timer > 0) return
    setResending(true); setError('')
    setOtp(['', '', '', '', '', ''])
    try {
      await axios.post('/api/forgot/forgot-password', { email })
      startTimer()
      setTimeout(() => otpRefs.current[0]?.focus(), 100)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP.')
    } finally {
      setResending(false)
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
        .otp-box { width:50px!important;height:56px;text-align:center;font-size:22px;font-weight:700;border-radius:10px!important;border:1.5px solid #e2e8f0;background:#f8fafb;color:#1a2332;outline:none;transition:all .2s;padding:0!important;border-left:1.5px solid #e2e8f0!important; }
        .otp-box:focus { border-color:#00897b!important;box-shadow:0 0 0 3px rgba(0,137,123,.12);background:#fff; }
        .otp-box.filled { border-color:#00897b!important;color:#00897b; }
        .otp-box.error { border-color:#dc3545!important;box-shadow:0 0 0 3px rgba(220,53,69,.12); }
        .btn-teal { background:linear-gradient(135deg,#00897b,#00acc1);color:#fff;border:none;box-shadow:0 4px 14px rgba(0,137,123,.3);transition:all .2s; }
        .btn-teal:hover:not(:disabled) { background:linear-gradient(135deg,#00796b,#0097a7);color:#fff;transform:translateY(-1px); }
        .btn-teal:disabled { opacity:.6;color:#fff; }
        .link-teal { color:#00897b;font-weight:600;text-decoration:none;cursor:pointer; }
        .link-teal:hover { text-decoration:underline; }
        .timer-badge { background:rgba(0,137,123,.1);color:#00897b;border-radius:20px;padding:2px 10px;font-size:13px;font-weight:600; }
      `}</style>

      <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="card p-4 p-md-5 w-100" style={{ maxWidth: 420 }}>

          <div className="d-flex align-items-center gap-2 mb-4">
            <div className="logo-box"><span style={{ fontSize: 20 }}>🔐</span></div>
            <span className="fw-bold fs-6">AuthApp</span>
          </div>

          <div className="step-icon"><i className="bi bi-shield-lock-fill" /></div>

          <h4 className="fw-bold mb-1">Verify OTP</h4>
          <p className="text-secondary mb-1" style={{ fontSize: 14 }}>
            We sent a 6-digit OTP to:
          </p>
          <p className="fw-semibold mb-4" style={{ fontSize: 14, color: '#00897b' }}>
            {email}
          </p>

          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 py-2 px-3 mb-3" style={{ fontSize: 13 }}>
              <i className="bi bi-exclamation-triangle-fill" /> {error}
            </div>
          )}

          <label className="form-label fw-semibold text-uppercase mb-2"
            style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>
            Enter OTP
          </label>
          <div className="d-flex justify-content-between gap-2 mb-4" onPaste={handlePaste}>
            {otp.map((val, i) => (
              <input
                key={i}
                ref={el => otpRefs.current[i] = el}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={val}
                className={`otp-box form-control${val ? ' filled' : ''}${error ? ' error' : ''}`}
                onChange={e => handleChange(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                autoFocus={i === 0}
              />
            ))}
          </div>

          <button className="btn btn-teal w-100 fw-bold py-2 mb-3"
            onClick={handleVerify} disabled={loading || otp.join('').length < 6}
            style={{ borderRadius: 10, fontSize: 15 }}>
            {loading
              ? <><span className="spinner-border spinner-border-sm me-2" />Verifying...</>
              : <>Verify OTP <i className="bi bi-check-lg ms-1" /></>}
          </button>

          <div className="text-center mb-3" style={{ fontSize: 14 }}>
            {timer > 0 ? (
              <span className="text-secondary">
                Resend OTP in <span className="timer-badge">{timer}s</span>
              </span>
            ) : (
              <span className="text-secondary">
                Didn't receive OTP?{' '}
                <span className="link-teal" onClick={handleResend}>
                  {resending ? 'Sending...' : 'Resend OTP'}
                </span>
              </span>
            )}
          </div>

          <button className="btn btn-outline-secondary w-100 py-2"
            onClick={() => navigate('/forgot-password')}
            style={{ borderRadius: 10, fontSize: 14 }}>
            <i className="bi bi-arrow-left me-1" /> Change Email
          </button>

        </div>
      </div>
    </>
  )
}