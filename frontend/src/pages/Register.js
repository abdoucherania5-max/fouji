import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register as registerAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      return setError('كلمة السر يجب أن تكون 6 أحرف على الأقل');
    }
    setLoading(true);
    try {
      const { data } = await registerAPI(form);
      login(data);
      navigate(data.role === 'teacher' ? '/teacher' : '/student');
    } catch (err) {
      setError(err.response?.data?.message || 'خطأ في إنشاء الحساب');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="icon">🎓</span>
          <h1>إنشاء حساب</h1>
          <p>اختار نوع حسابك</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="role-selector">
          <div
            className={`role-option ${form.role === 'student' ? 'selected' : ''}`}
            onClick={() => setForm({ ...form, role: 'student' })}
          >
            <span className="role-icon">📚</span>
            <span>طالب</span>
          </div>
          <div
            className={`role-option ${form.role === 'teacher' ? 'selected' : ''}`}
            onClick={() => setForm({ ...form, role: 'teacher' })}
          >
            <span className="role-icon">🖊️</span>
            <span>أستاذ</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">الاسم الكامل</label>
            <input
              className="form-input"
              type="text"
              placeholder="أحمد بوزيد"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">البريد الإلكتروني</label>
            <input
              className="form-input"
              type="email"
              placeholder="exemple@gmail.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">كلمة السر</label>
            <input
              className="form-input"
              type="password"
              placeholder="6 أحرف على الأقل"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? 'جاري الإنشاء...' : 'إنشاء الحساب'}
          </button>
        </form>

        <div className="divider">أو</div>

        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            عندك حساب؟{' '}
          </span>
          <Link to="/login" className="link-btn">سجل دخولك</Link>
        </div>
      </div>
    </div>
  );
}
