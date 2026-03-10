import { useNavigate } from 'react-router-dom'

export default function PasswordUpdated() {
  const navigate = useNavigate()

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
      <style>{`
        body { background: linear-gradient(135deg,#e0f2f1,#e8eaf6); min-height:100vh; }
        .card { border-radius:20px;border:1px solid #e2e8f0;box-shadow:0 20px 60px rgba(0,0,0,.08);animation:rise .4s ease; }
        @keyframes rise { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .logo-box { width:42px;height:42px;background:linear-gradient(135deg,#00897b,#00acc1);border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,137,123,.3); }
        .success-circle { width:90px;height:90px;border-radius:50%;background:rgba(0,137,123,.1);border:2px solid rgba(0,137,123,.3);display:flex;align-items:center;justify-content:center;font-size:40px;color:#00897b;margin:0 auto 24px; }
        .btn-teal { background:linear-gradient(135deg,#00897b,#00acc1);color:#fff;border:none;box-shadow:0 4px 14px rgba(0,137,123,.3);transition:all .2s; }
        .btn-teal:hover { background:linear-gradient(135deg,#00796b,#0097a7);color:#fff;transform:translateY(-1px); }
      `}</style>

      <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="card p-4 p-md-5 w-100 text-center" style={{ maxWidth: 420 }}>

          <div className="d-flex align-items-center justify-content-center gap-2 mb-4">
            <div className="logo-box"><span style={{ fontSize: 20 }}>🔐</span></div>
            <span className="fw-bold fs-6">AuthApp</span>
          </div>

          <div className="success-circle">
            <i className="bi bi-check-lg" />
          </div>

          <h4 className="fw-bold mb-2" style={{ color: '#00897b' }}>
            Password Updated! 🎉
          </h4>
          <p className="text-secondary mb-4" style={{ fontSize: 14 }}>
            Your password has been successfully updated.<br />
            You can now sign in with your new password.
          </p>

          <div className="alert alert-success d-flex align-items-center gap-2 py-2 px-3 mb-4 text-start" style={{ fontSize: 13 }}>
            <i className="bi bi-shield-check-fill" />
            Your account is now secure ✅
          </div>

          <button className="btn btn-teal w-100 fw-bold py-2"
            onClick={() => navigate('/login')}
            style={{ borderRadius: 10, fontSize: 15 }}>
            Go to Login <i className="bi bi-arrow-right ms-1" />
          </button>

        </div>
      </div>
    </>
  )
}