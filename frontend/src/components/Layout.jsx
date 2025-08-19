import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/Layout.css'

function Layout({ children }) {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="layout-root">
      <header className="layout-header">
        <div className="container layout-header-inner">
          <Link to="/" className="brand">Tambi Todos</Link>
          <nav className="nav">
            {isAuthenticated ? (
              <>
                <Link className={`nav-link${location.pathname === '/tasks' ? ' active' : ''}`} to="/tasks">Tasks</Link>
                <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link className={`nav-link${location.pathname === '/login' ? ' active' : ''}`} to="/login">Login</Link>
                <Link className={`nav-link${location.pathname === '/register' ? ' active' : ''}`} to="/register">Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="container layout-main">
        {children}
      </main>
      <footer className="layout-footer">
        <div className="container">© {new Date().getFullYear()} Tambi</div>
      </footer>
    </div>
  )
}

export default Layout


