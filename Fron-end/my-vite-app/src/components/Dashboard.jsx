import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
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
        .navbar-custom {
          background: #fff;
          border-bottom: 1px solid #e2e8f0;
          box-shadow: 0 2px 12px rgba(0,0,0,.05);
        }
        .logo-box {
          width: 34px; height: 34px;
          background: linear-gradient(135deg, #00897b, #00acc1);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px;
        }
        .btn-logout {
          border: 1.5px solid #e2e8f0;
          color: #6b7a8d;
          background: #fff;
          border-radius: 8px;
          font-size: 13px; font-weight: 600;
          transition: all .2s;
        }
        .btn-logout:hover {
          border-color: #dc3545;
          color: #dc3545;
          background: #fff5f5;
        }
        .welcome-card {
          background: linear-gradient(135deg, #00897b, #00acc1);
          border-radius: 16px;
          border: none;
          overflow: hidden;
          position: relative;
        }
        .welcome-card::before {
          content: '';
          position: absolute; top: -60px; right: -60px;
          width: 180px; height: 180px; border-radius: 50%;
          background: rgba(255,255,255,.08);
        }
        .welcome-card::after {
          content: '';
          position: absolute; bottom: -40px; left: 30%;
          width: 140px; height: 140px; border-radius: 50%;
          background: rgba(255,255,255,.05);
        }
        .stat-card {
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 2px 8px rgba(0,0,0,.04);
          transition: transform .2s, box-shadow .2s;
        }
        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0,0,0,.08);
        }
        .info-card {
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 2px 8px rgba(0,0,0,.04);
        }
        .info-row {
          padding: 12px 0;
          border-bottom: 1px solid #f0f4f8;
        }
        .info-row:last-child { border-bottom: none; }
        .info-key {
          font-size: 11px; font-weight: 700;
          text-transform: uppercase; letter-spacing: .08em;
          color: #9aa5b4; width: 80px;
        }
        .info-val {
          font-size: 14px; font-weight: 500; color: #2d3748;
        }
        .badge-teal {
          background: rgba(0,137,123,.1);
          color: #00897b;
          border-radius: 20px;
          font-size: 12px; font-weight: 600;
          padding: 4px 12px;
        }
      `}</style>

      {/* Navbar */}
      <nav className="navbar navbar-custom px-4 py-2 mb-4">
        <div className="container-lg">
          <div className="d-flex align-items-center gap-2">
            <div className="logo-box">🔐</div>
            <span className="fw-bold fs-6 text-dark">AuthApp</span>
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="text-secondary d-none d-md-block" style={{ fontSize: 14 }}>
              <i className="bi bi-person-circle me-1" />
              {user.name || 'User'}
            </span>
            <button className="btn btn-logout px-3 py-1" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right me-1" /> Sign out
            </button>
          </div>
        </div>
      </nav>

      <div className="container-lg px-4 pb-5">

        {/* Welcome banner */}
        <div className="welcome-card card p-4 p-md-5 mb-4 text-white">
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 className="fw-bold mb-1" style={{ fontSize: 28, letterSpacing: '-0.02em' }}>
              Welcome back, {user.name || 'User'} 👋
            </h2>
            <p className="mb-0 opacity-75" style={{ fontSize: 15 }}>
              You're successfully logged in. Your account is active and secure.
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="row g-3 mb-4">
          {[
            { icon: 'bi-shield-check',     label: 'Status',   value: 'Active',  color: '#00897b' },
            { icon: 'bi-lock-fill',         label: 'Security', value: 'Secure',  color: '#00acc1' },
            { icon: 'bi-lightning-charge',  label: 'Session',  value: 'Live',    color: '#7c4dff' },
          ].map((s, i) => (
            <div className="col-6 col-md-4" key={i}>
              <div className="stat-card card p-3 h-100">
                <i className={`bi ${s.icon} fs-4 mb-2`} style={{ color: s.color }} />
                <div className="text-uppercase fw-bold mb-1"
                  style={{ fontSize: 11, letterSpacing: '.08em', color: '#9aa5b4' }}>
                  {s.label}
                </div>
                <div className="fw-bold" style={{ fontSize: 20, color: '#1a2332' }}>
                  {s.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Account info */}
        <div className="info-card card p-4">
          <h6 className="fw-bold mb-3 text-dark">
            <i className="bi bi-person-badge me-2 text-secondary" />
            Account Details
          </h6>

          <div className="info-row d-flex align-items-center gap-3">
            <span className="info-key">Name</span>
            <span className="info-val">{user.name || '—'}</span>
          </div>
          <div className="info-row d-flex align-items-center gap-3">
            <span className="info-key">Email</span>
            <span className="info-val">{user.email || '—'}</span>
          </div>
          <div className="info-row d-flex align-items-center gap-3">
            <span className="info-key">Role</span>
            <span className="badge-teal">User</span>
          </div>
          <div className="info-row d-flex align-items-center gap-3">
            <span className="info-key">User ID</span>
            <span className="info-val text-secondary"
              style={{ fontFamily: 'monospace', fontSize: 12 }}>
              {user.id || '—'}
            </span>
          </div>
        </div>

      </div>
    </>
  )
}