import { Routes, Route, Navigate } from 'react-router-dom'
import Login           from './components/Login'
import Signup          from './components/Signup'
import Dashboard       from './components/Dashboard'
import EnterEmail from './components/Enteremail'
import VerifyOTP from './components/Verifyotp'
import ResetPassword from './components/Resetpassword'
import PasswordUpdated from './components/Passwordupdated'


// Protected route wrapper
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" />
}

function App() {
  return (
    <Routes>
      <Route path="/"                 element={<Navigate to="/login" />} />
      <Route path="/login"            element={<Login />} />
      <Route path="/signup"           element={<Signup />} />
      <Route path="/dashboard"        element={
        <PrivateRoute><Dashboard /></PrivateRoute>
      } />

      {/* Forgot Password Flow */}
      <Route path="/forgot-password"  element={<EnterEmail />} />
      <Route path="/verify-otp"       element={<VerifyOTP />} />
      <Route path="/reset-password"   element={<ResetPassword />} />
      <Route path="/password-updated" element={<PasswordUpdated />} />

      <Route path="*"                 element={<Navigate to="/login" />} />
    </Routes>
  )
}

export default App