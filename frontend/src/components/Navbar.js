import { useAuth } from '../context/AuthContext';
import { getInitials } from '../utils/helpers';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">🎓</span>
        فوجي
      </div>
      <div className="navbar-user">
        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
          {user?.name}
        </span>
        <div className={`avatar ${user?.role === 'teacher' ? 'teacher' : ''}`}>
          {getInitials(user?.name)}
        </div>
        <button
          onClick={logout}
          style={{
            background: 'none',
            border: 'none',
            fontSize: 13,
            color: 'var(--text-hint)',
            cursor: 'pointer',
            padding: '4px 8px'
          }}
        >
          خروج
        </button>
      </div>
    </nav>
  );
}
