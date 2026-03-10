import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

// Steps: 0 = enter email, 1 = verify OTP, 2 = new password, 3 = success

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [step, setStep]         = useState(0)
  const [email, setEmail]       = useState('')
  const [otp, setOtp]           = useState(['', '', '', '', '', ''])
  const [newPw, setNewPw]       = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [showCp, setShowCp]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [timer, setTimer]       = useState(0)
  const otpRefs                 = useRef([])
  const timerRef                = useRef(null)

  // ── Timer for resend ──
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

  // ── OTP input handlers ──
  const handleOtpChange = (i, val) => {
    if (!/^\d?$/.test(val)) return
    const next = [...otp]; next[i] = val; setOtp(next)
    setError('')
    if (val && i < 5) otpRefs.current[i + 1]?.focus()
  }

  const handleOtpKey = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0)
      otpRefs.current[i - 1]?.focus()
    if (e.key === 'Enter') handleVerifyOtp()
  }

  const handleOtpPaste = (e) => {
    const p = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (p.length === 6) {
      setOtp(p.split(''))
      otpRefs.current[5]?.focus()
    }
  }

  // ── Step 1: Send OTP ──
  const handleSendOtp = async () => {
    if (!email) return setError('Please enter your email address')
    if (!/\S+@\S+\.\S+/.test(email)) return setError('Enter a valid email')
    setLoading(true); setError('')
    try {
      await axios.post('/api/forgot/forgot-password', { email })
      setStep(1)
      startTimer()
      setTimeout(() => otpRefs.current[0]?.focus(), 100)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP. Try again.')
    } finally {
      setLoading(false)
    }
  }

  // ── Resend OTP ──
  const handleResend = async () => {
    if (timer > 0) return
    setLoading(true); setError('')
    setOtp(['', '', '', '', '', ''])
    try {
      await axios.post('/api/forgot/forgot-password', { email })
      startTimer()
      setTimeout(() => otpRefs.current[0]?.focus(), 100)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP.')
    } finally {
      setLoading(false)
    }
  }

  // ── Step 2: Verify OTP ──
  const handleVerifyOtp = async () => {
    const otpValue = otp.join('')
    if (otpValue.length < 6) return setError('Please enter the full 6-digit code')
    setLoading(true); setError('')
    try {
      await axios.post('/api/forgot/verify-otp', { email, otp: otpValue })
      setStep(2)
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // ── Step 3: Reset Password ──
  const handleResetPassword = async () => {
    if (!newPw)             return setError('Please enter a new password')
    if (newPw.length < 6)   return setError('Password must be at least 6 characters')
    if (newPw !== confirmPw) return setError('Passwords do not match')
    setLoading(true); setError('')
    try {
      await axios.post('/api/forgot/reset-password', {
        email,
        otp: otp.join(''),
        newPassword: newPw
      })
      setStep(3)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password. Try again.')
    } finally {
      setLoading(false)
    }
  }

  // ── Password strength ──
  const pwStrength = (pw) => {
    let s = 0
    if (pw.length >= 6)           s++
    if (/[A-Z]/.test(pw))        s++
    if (/[0-9]/.test(pw))        s++
    if (/[^A-Za-z0-9]/.test(pw)) s++
    return s
  }
  const strength      = pwStrength(newPw)
  const strLabel      = ['', 'Weak', 'Fair', 'Good', 'Strong']
  const strColor      = ['', 'danger', 'warning', 'info', 'success']
  const strBgColor    = ['', '#dc3545', '#fd7e14', '#0dcaf0', '#00897b']

  const stepTitles = [
    'Forgot Password',
    'Verify OTP',
    'New Password',
    'All Done!'
  ]

  const stepIcons = ['bi-envelope-fill', 'bi-shield-lock-fill', 'bi-lock-fill', 'bi-check-circle-fill']

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />

      <style>{`
        body {
          background: linear-gradient(135deg, #e0f2f1 0%, #e8eaf6 100%);
          min-height: 100vh;
        }
        .auth-card {
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 2px 8px rgba(0,0,0,.05), 0 20px 60px rgba(0,0,0,.08);
          animation: rise .4s cubic-bezier(.22,1,.36,1);
        }
        @keyframes rise {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .logo-box {
          width: 42px; height: 42px;
          background: linear-gradient(135deg, #00897b, #00acc1);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 12px rgba(0,137,123,.3);
        }
        .step-icon {
          width: 56px; height: 56px; border-radius: 16px;
          background: rgba(0,137,123,.1);
          border: 1px solid rgba(0,137,123,.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 24px; color: #00897b;
          margin-bottom: 16px;
        }
        .step-icon.success {
          background: rgba(0,137,123,.15);
          border-color: rgba(0,137,123,.3);
          color: #00897b;
        }

        /* Step indicator */
        .steps-row {
          display: flex; align-items: center;
          margin-bottom: 28px;
        }
        .step-dot {
          width: 28px; height: 28px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 700;
          flex-shrink: 0; transition: all .3s;
        }
        .step-dot.done    { background: #00897b; color: #fff; }
        .step-dot.active  { background: #1a2332; color: #fff; }
        .step-dot.pending { background: #e2e8f0; color: #9aa5b4; }
        .step-line {
          flex: 1; height: 2px; transition: background .3s;
        }
        .step-line.done    { background: #00897b; }
        .step-line.pending { background: #e2e8f0; }

        /* Inputs */
        .input-group-text {
          background: #f8fafb; border-right: none; color: #b0bac4;
        }
        .form-control {
          border-left: none; background: #f8fafb;
        }
        .form-control:focus {
          border-color: #00897b;
          box-shadow: 0 0 0 3px rgba(0,137,123,.12);
          border-left: none; background: #fff;
        }
        .input-group:focus-within .input-group-text,
        .input-group:focus-within .form-control {
          border-color: #00897b;
        }
        .eye-btn {
          background: #f8fafb; border: 1.5px solid #dee2e6;
          border-left: none; color: #b0bac4; cursor: pointer;
          transition: color .2s;
          border-radius: 0 8px 8px 0 !important;
        }
        .eye-btn:hover { color: #6b7a8d; background: #f8fafb; }

        /* OTP boxes */
        .otp-input {
          width: 48px !important; height: 54px;
          text-align: center; font-size: 20px; font-weight: 700;
          border-radius: 10px !important;
          border: 1.5px solid #e2e8f0;
          background: #f8fafb; color: #1a2332;
          outline: none; transition: all .2s;
          padding: 0 !important;
          border-left: 1.5px solid #e2e8f0 !important;
        }
        .otp-input:focus {
          border-color: #00897b !important;
          box-shadow: 0 0 0 3px rgba(0,137,123,.12);
          background: #fff;
        }
        .otp-input.filled {
          border-color: #00897b !important;
          color: #00897b;
        }

        /* Button */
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

        .link-teal { color: #00897b; font-weight: 600; text-decoration: none; }
        .link-teal:hover { color: #00696b; text-decoration: underline; }

        .strength-seg {
          height: 4px; border-radius: 99px;
          background: #e2e8f0; flex: 1; transition: background .3s;
        }

        .success-circle {
          width: 80px; height: 80px; border-radius: 50%;
          background: rgba(0,137,123,.1);
          border: 2px solid rgba(0,137,123,.3);
          display: flex; align-items: center; justify-content: center;
          font-size: 36px; color: #00897b;
          margin: 0 auto 20px;
        }
      `}</style>

      <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="card auth-card p-4 p-md-5 w-100" style={{ maxWidth: 420 }} key={step}>

          {/* Logo */}
          <div className="d-flex align-items-center gap-2 mb-4">
            <div className="logo-box">
              <span style={{ fontSize: 20 }}>🔐</span>
            </div>
            <span className="fw-bold fs-6 text-dark">AuthApp</span>
          </div>

          {/* Step indicators (only steps 0-2) */}
          {step < 3 && (
            <div className="steps-row mb-4">
              {[0, 1, 2].map((s, i) => (
                <>
                  <div key={`dot-${s}`} className={`step-dot ${s < step ? 'done' : s === step ? 'active' : 'pending'}`}>
                    {s < step ? <i className="bi bi-check" /> : s + 1}
                  </div>
                  {i < 2 && (
                    <div key={`line-${s}`} className={`step-line ${s < step ? 'done' : 'pending'}`} />
                  )}
                </>
              ))}
            </div>
          )}

          {/* Error alert */}
          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 py-2 px-3 mb-3" style={{ fontSize: 13 }}>
              <i className="bi bi-exclamation-triangle-fill" /> {error}
            </div>
          )}

          {/* ══ STEP 0: Enter Email ══ */}
          {step === 0 && (
            <>
              <div className="step-icon">
                <i className="bi bi-envelope-fill" />
              </div>
              <h1 className="fw-bold mb-1" style={{ fontSize: 24, letterSpacing: '-0.03em' }}>
                Forgot Password?
              </h1>
              <p className="text-secondary mb-4" style={{ fontSize: 14 }}>
                Enter your email and we'll send you a 6-digit OTP to reset your password.
              </p>

              <div className="mb-3">
                <label className="form-label fw-semibold text-uppercase mb-1"
                  style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>
                  Email Address
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-envelope" />
                  </span>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError('') }}
                    onKeyDown={e => e.key === 'Enter' && handleSendOtp()}
                    autoFocus
                  />
                </div>
              </div>

              <button
                className="btn btn-teal w-100 fw-bold py-2 mb-3"
                onClick={handleSendOtp}
                disabled={loading}
                style={{ borderRadius: 10, fontSize: 15 }}
              >
                {loading
                  ? <><span className="spinner-border spinner-border-sm me-2" />Sending OTP...</>
                  : <>Send OTP <i className="bi bi-arrow-right ms-1" /></>
                }
              </button>

              <p className="text-center text-secondary mb-0" style={{ fontSize: 14 }}>
                Remember your password?{' '}
                <Link to="/login" className="link-teal">Sign in</Link>
              </p>
            </>
          )}

          {/* ══ STEP 1: Verify OTP ══ */}
          {step === 1 && (
            <>
              <div className="step-icon">
                <i className="bi bi-shield-lock-fill" />
              </div>
              <h1 className="fw-bold mb-1" style={{ fontSize: 24, letterSpacing: '-0.03em' }}>
                Enter OTP
              </h1>
              <p className="text-secondary mb-4" style={{ fontSize: 14 }}>
                We sent a 6-digit code to <strong className="text-dark">{email}</strong>. It expires in 10 minutes.
              </p>

              {/* OTP boxes */}
              <div className="d-flex justify-content-between mb-3 gap-1" onPaste={handleOtpPaste}>
                {otp.map((val, i) => (
                  <input
                    key={i}
                    ref={el => otpRefs.current[i] = el}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={val}
                    className={`otp-input form-control${val ? ' filled' : ''}`}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => handleOtpKey(i, e)}
                  />
                ))}
              </div>

              <button
                className="btn btn-teal w-100 fw-bold py-2 mb-3"
                onClick={handleVerifyOtp}
                disabled={loading || otp.join('').length < 6}
                style={{ borderRadius: 10, fontSize: 15 }}
              >
                {loading
                  ? <><span className="spinner-border spinner-border-sm me-2" />Verifying...</>
                  : <>Verify OTP <i className="bi bi-arrow-right ms-1" /></>
                }
              </button>

              {/* Resend */}
              <p className="text-center text-secondary mb-3" style={{ fontSize: 14 }}>
                Didn't receive the code?{' '}
                {timer > 0
                  ? <span className="text-muted">Resend in <strong>{timer}s</strong></span>
                  : <button
                      className="btn btn-link p-0 link-teal"
                      style={{ fontSize: 14 }}
                      onClick={handleResend}
                      disabled={loading}
                    >
                      Resend OTP
                    </button>
                }
              </p>

              <button
                className="btn btn-outline-secondary w-100 py-2"
                onClick={() => { setStep(0); setOtp(['','','','','','']); setError('') }}
                style={{ borderRadius: 10, fontSize: 14 }}
              >
                <i className="bi bi-arrow-left me-1" /> Change Email
              </button>
            </>
          )}

          {/* ══ STEP 2: New Password ══ */}
          {step === 2 && (
            <>
              <div className="step-icon">
                <i className="bi bi-lock-fill" />
              </div>
              <h1 className="fw-bold mb-1" style={{ fontSize: 24, letterSpacing: '-0.03em' }}>
                New Password
              </h1>
              <p className="text-secondary mb-4" style={{ fontSize: 14 }}>
                Choose a strong password for your account.
              </p>

              {/* New password */}
              <div className="mb-3">
                <label className="form-label fw-semibold text-uppercase mb-1"
                  style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>
                  New Password
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-lock" />
                  </span>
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

                {/* Strength bar */}
                {newPw && (
                  <div className="mt-2">
                    <div className="d-flex gap-1 mb-1">
                      {[1, 2, 3, 4].map(n => (
                        <div key={n} className="strength-seg"
                          style={{ background: strength >= n ? strBgColor[strength] : '#e2e8f0' }} />
                      ))}
                    </div>
                    <small className={`text-${strColor[strength]} fw-semibold`}>
                      {strLabel[strength]}
                    </small>
                  </div>
                )}
              </div>

              {/* Confirm password */}
              <div className="mb-4">
                <label className="form-label fw-semibold text-uppercase mb-1"
                  style={{ fontSize: 11, letterSpacing: '.08em', color: '#4a5568' }}>
                  Confirm Password
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-lock-fill" />
                  </span>
                  <input
                    type={showCp ? 'text' : 'password'}
                    className={`form-control${confirmPw && confirmPw !== newPw ? ' is-invalid' : ''}`}
                    placeholder="Re-enter password"
                    value={confirmPw}
                    onChange={e => { setConfirmPw(e.target.value); setError('') }}
                    onKeyDown={e => e.key === 'Enter' && handleResetPassword()}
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

              <button
                className="btn btn-teal w-100 fw-bold py-2"
                onClick={handleResetPassword}
                disabled={loading || !newPw || !confirmPw}
                style={{ borderRadius: 10, fontSize: 15 }}
              >
                {loading
                  ? <><span className="spinner-border spinner-border-sm me-2" />Updating...</>
                  : <>Update Password <i className="bi bi-check-lg ms-1" /></>
                }
              </button>
            </>
          )}

          {/* ══ STEP 3: Success ══ */}
          {step === 3 && (
            <div className="text-center py-2">
              <div className="success-circle">
                <i className="bi bi-check-lg" />
              </div>
              <h1 className="fw-bold mb-2" style={{ fontSize: 24, color: '#00897b' }}>
                Password Updated!
              </h1>
              <p className="text-secondary mb-4" style={{ fontSize: 14 }}>
                Your password has been successfully reset. You can now sign in with your new password.
              </p>
              <button
                className="btn btn-teal w-100 fw-bold py-2"
                onClick={() => navigate('/login')}
                style={{ borderRadius: 10, fontSize: 15 }}
              >
                Go to Login <i className="bi bi-arrow-right ms-1" />
              </button>
            </div>
          )}

        </div>
      </div>
    </>
  )
}