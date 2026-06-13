import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import SessionCard from '../components/SessionCard';
import { useAuth } from '../context/AuthContext';
import { getTodaySessions, getAllSessions } from '../utils/api';
import { formatDate, getSessionStatus } from '../utils/helpers';

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('today');
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [group, setGroup] = useState(localStorage.getItem('fouji_group') || '');
  const [groupInput, setGroupInput] = useState('');

  const today = new Date().toLocaleDateString('ar-DZ', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  const fetchSessions = async () => {
    setLoading(true);
    try {
      const fn = tab === 'today' ? getTodaySessions : getAllSessions;
      const { data } = await fn(group);
      setSessions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (group) fetchSessions(); }, [tab, group]);

  // Auto-refresh every minute to update session statuses
  useEffect(() => {
    const interval = setInterval(() => {
      if (group) fetchSessions();
    }, 60000);
    return () => clearInterval(interval);
  }, [tab, group]);

  const handleSetGroup = (e) => {
    e.preventDefault();
    if (!groupInput.trim()) return;
    localStorage.setItem('fouji_group', groupInput.trim());
    setGroup(groupInput.trim());
  };

  const openCount = sessions.filter(s => getSessionStatus(s) === 'open').length;
  const upcomingCount = sessions.filter(s => getSessionStatus(s) === 'upcoming').length;

  // If no group set, show group selector
  if (!group) {
    return (
      <>
        <Navbar />
        <div className="main-content">
          <div style={{ textAlign: 'center', padding: '40px 0 20px' }}>
            <span style={{ fontSize: 48 }}>📚</span>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginTop: 12 }}>مرحبا {user?.name}!</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 6 }}>
              أدخل اسم فوجك لتشوف حصصك
            </p>
          </div>
          <div className="card">
            <form onSubmit={handleSetGroup}>
              <div className="form-group">
                <label className="form-label">اسم الفوج أو المستوى</label>
                <input
                  className="form-input"
                  placeholder="مثال: 3AM أو 2SC"
                  value={groupInput}
                  onChange={e => setGroupInput(e.target.value)}
                  required
                />
              </div>
              <button className="btn-primary" type="submit">دخول</button>
            </form>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="main-content">
        <div className="page-header">
          <h2>مرحبا {user?.name} 👋</h2>
          <p>{today} — فوج: <strong>{group}</strong>
            <button
              onClick={() => { localStorage.removeItem('fouji_group'); setGroup(''); setGroupInput(''); }}
              style={{ background: 'none', border: 'none', color: 'var(--green)', fontSize: 12, cursor: 'pointer', marginRight: 6 }}
            >تغيير</button>
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-num">{sessions.length}</div>
            <div className="stat-lbl">حصص {tab === 'today' ? 'اليوم' : 'القادمة'}</div>
          </div>
          <div className="stat-card">
            <div className="stat-num" style={{ color: 'var(--green)' }}>{openCount}</div>
            <div className="stat-lbl">مفتوحة الآن</div>
          </div>
          <div className="stat-card">
            <div className="stat-num" style={{ color: 'var(--amber)' }}>{upcomingCount}</div>
            <div className="stat-lbl">قريبًا</div>
          </div>
        </div>

        <div className="tabs">
          <button className={`tab-btn ${tab === 'today' ? 'active' : ''}`} onClick={() => setTab('today')}>
            اليوم
          </button>
          <button className={`tab-btn ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')}>
            كل الحصص
          </button>
        </div>

        {loading ? (
          <div className="loading">⏳ جاري التحميل...</div>
        ) : sessions.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📅</span>
            <p>{tab === 'today' ? 'ما كاينش حصص اليوم' : 'ما كاينش حصص قادمة'}</p>
          </div>
        ) : (
          sessions.map(session => (
            <SessionCard key={session._id} session={session} isTeacher={false} />
          ))
        )}
      </div>

      <div className="bottom-nav">
        <button className={`bnav-item ${tab === 'today' ? 'active' : ''}`} onClick={() => setTab('today')}>
          <span className="bnav-icon">🏠</span>
          اليوم
        </button>
        <button className={`bnav-item ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')}>
          <span className="bnav-icon">📅</span>
          الجدول
        </button>
        <button className="bnav-item" onClick={() => navigate('/profile')}>
          <span className="bnav-icon">👤</span>
          حسابي
        </button>
      </div>
    </>
  );
}
