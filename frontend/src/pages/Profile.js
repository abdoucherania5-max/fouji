import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { getInitials } from '../utils/helpers';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <Navbar />
      <div className="main-content">
        <div className="page-header">
          <h2>حسابي</h2>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '28px 16px' }}>
          <div
            className={`avatar ${user?.role === 'teacher' ? 'teacher' : ''}`}
            style={{ width: 72, height: 72, fontSize: 24, margin: '0 auto 14px' }}
          >
            {getInitials(user?.name)}
          </div>
          <h3 style={{ fontSize: 18, fontWeight: 700 }}>{user?.name}</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4 }}>
            {user?.role === 'teacher' ? '🖊️ أستاذ' : '📚 طالب'}
          </p>
          <p style={{ color: 'var(--text-hint)', fontSize: 13, marginTop: 6 }}>
            {user?.email}
          </p>
        </div>

        <div className="card">
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12, fontWeight: 600 }}>
            معلومات الحساب
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--gray-border)' }}>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>الاسم</span>
            <span style={{ fontSize: 14, fontWeight: 500 }}>{user?.name}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--gray-border)' }}>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>البريد الإلكتروني</span>
            <span style={{ fontSize: 14, fontWeight: 500 }}>{user?.email}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>نوع الحساب</span>
            <span style={{ fontSize: 14, fontWeight: 500 }}>
              {user?.role === 'teacher' ? 'أستاذ' : 'طالب'}
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            padding: 12,
            background: 'var(--red-light)',
            color: 'var(--red)',
            border: 'none',
            borderRadius: 'var(--radius)',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
            marginTop: 8
          }}
        >
          تسجيل الخروج
        </button>
      </div>

      <div className="bottom-nav">
        <button className="bnav-item" onClick={() => navigate(user?.role === 'teacher' ? '/teacher' : '/student')}>
          <span className="bnav-icon">🏠</span>
          الرئيسية
        </button>
        <button className="bnav-item" onClick={() => navigate(user?.role === 'teacher' ? '/teacher' : '/student')}>
          <span className="bnav-icon">📅</span>
          الجدول
        </button>
        <button className="bnav-item active">
          <span className="bnav-icon">👤</span>
          حسابي
        </button>
      </div>
    </>
  );
}
