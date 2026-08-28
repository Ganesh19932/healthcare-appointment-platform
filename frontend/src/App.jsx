import { Routes, Route, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import DoctorsPage from './pages/DoctorsPage';
import DoctorDetailPage from './pages/DoctorDetailPage';
import DoctorAvailabilityPage from './pages/DoctorAvailabilityPage';
import DoctorPanelPage from './pages/DoctorPanelPage';
import AppointmentsPage from './pages/AppointmentsPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import ProtectedRoute from './components/ProtectedRoute';
import NotificationBanner from './components/NotificationBanner';

function App() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">Healthcare Platform</div>
        <nav>
          {user ? (
            <>
              <Link to="/">Dashboard</Link>
              <Link to="/doctors">Doctors</Link>
              <Link to="/appointments">Appointments</Link>
              {user.role === 'doctor' && <Link to="/availability">Availability</Link>}
              {user.role === 'doctor' && <Link to="/panel">Doctor Panel</Link>}
              <button className="link-button" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </header>

      <main className="app-main">
        <NotificationBanner />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify/:token" element={<VerifyEmailPage />} />
          <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/doctors" element={<ProtectedRoute><DoctorsPage /></ProtectedRoute>} />
          <Route path="/doctors/:id" element={<ProtectedRoute><DoctorDetailPage /></ProtectedRoute>} />
          <Route path="/appointments" element={<ProtectedRoute><AppointmentsPage /></ProtectedRoute>} />
          <Route path="/availability" element={<ProtectedRoute><DoctorAvailabilityPage /></ProtectedRoute>} />
          <Route path="/panel" element={<ProtectedRoute><DoctorPanelPage /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
