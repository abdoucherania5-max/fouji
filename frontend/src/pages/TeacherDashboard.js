import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import SessionCard from '../components/SessionCard';
import { useAuth } from '../context/AuthContext';
import { getTodaySessions, getAllSessions, createSession, deleteSession } from '../utils/api';
import { getSessionStatus } from '../utils/helpers';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('today');
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ subject: '', group: '', date: '', startTime: '', duration: 90 });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  const fetchSessions = async () => {
    setLoading(true);
    try {
      const fn = tab === 'today' ? getTodaySessions : getAllSessions;
      const { data } = await fn();
      setSessions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSessions(); }, [tab]);

  useEffect(() => {
    const interval = setInterval(fetchSessions, 60000);
    return () => clearInterval(interval);
  }, [tab]);

  const openCount = sessions.filter(s => getSessionStatus(s) === 'open').length;

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');
    setFormLoading(true);
    try {
      await createSession(formData);
      setFormSuccess('✅ تم إضافة الحصة بنجاح!');
      setFormData({ subject: '', group: '', date: '', startTime: '', duration: 90 });
      setShowForm(false);
      fetchSessions();
    } catch (err) {
      setFormError(err.response?.data?.message || 'خطأ في إضافة الحصة');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('هل تريد حذف هذه الحصة؟')) return;
    try {
      await deleteSession(id);
      setSessions(prev => prev.filter(s => s._id !== id));
    } catch (err) {
      alert('خطأ في حذف الحصة');
    }
  };

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <>
      <Navbar />
      <div className="main-content">
        <div className="page-header">
          <h2>لوحة الأستاذ 🖊️</h2>
          <p>مرحبا {user?.name} — أدر حصصك بسهولة</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-num">{sessions.length}</div>
            <div className="stat-lbl">{tab === 'today' ? 'حصص اليوم' : 'حصص قادمة'}</div>
          </div>
          <div className="stat-card">
            <div className="stat-num" style={{ color: 'var(--green)' }}>{openCount}</div>
            <div className="stat-lbl">مفتوحة الآن</div>
          </div>
          <div className="stat-card">
            <div
              className="stat-num"
              style={{ color: 'var(--green)', cursor: 'pointer' }}
              onClick={() => setShowForm(true)}
            >+</div>
            <div className="stat-lbl">إضافة حصة</div>
          </div>
        </div>

        {/* Add session form */}
        {showForm && (
          <div className="card" style={{ borderColor: 'var(--green)', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700 }}>إضافة حصة جديدة</h3>
              <button
                onClick={() => { setShowForm(false); setFormError(''); }}
                style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: 'var(--text-hint)' }}
              >✕</button>
            </div>
            {formError && <div className="alert alert-error">{formError}</div>}
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label className="form-label">المادة</label>
                <input
                  className="form-input"
                  placeholder="مثال: رياضيات"
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">الفوج / المستوى</label>
                <input
                  className="form-input"
                  placeholder="مثال: 3AM"
                  value={formData.group}
                  onChange={e => setFormData({ ...formData, group: e.target.value })}
                  required
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="form-group">
                  <label className="form-label">التاريخ</label>
                  <input
                    className="form-input"
                    type="date"
                    min={todayStr}
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">الوقت</label>
                  <input
                    className="form-input"
                    type="time"
                    value={formData.startTime}
                    onChange={e => setFormData({ ...formData, startTime: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">المدة (بالدقائق)</label>
                <select
                  className="form-input"
                  value={formData.duration}
                  onChange={e => setFormData({ ...formData, duration: Number(e.target.value) })}
                >
                  <option value={45}>45 دقيقة</option>
                  <option value={60}>ساعة كاملة</option>
                  <option value={90}>ساعة ونصف</option>
                  <option value={120}>ساعتين</option>
                </select>
              </div>
              <button className="btn-primary" type="submit" disabled={formLoading}>
                {formLoading ? 'جاري الحفظ...' : 'حفظ الحصة'}
              </button>
            </form>
          </div>
        )}

        {formSuccess && <div className="alert alert-success">{formSuccess}</div>}

        <div className="tabs">
          <button className={`tab-btn ${tab === 'today' ? 'active' : ''}`} onClick={() => setTab('today')}>
            اليوم
          </button>
          <button className={`tab-btn ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')}>
            كل الحصص
          </button>
        </div>

        {!showForm && (
          <button
            className="btn-enter"
            style={{ width: '100%', justifyContent: 'center', marginBottom: 16, padding: 12 }}
            onClick={() => setShowForm(true)}
          >
            + إضافة حصة جديدة
          </button>
        )}

        {loading ? (
          <div className="loading">⏳ جاري التحميل...</div>
        ) : sessions.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📅</span>
            <p>{tab === 'today' ? 'ما كاينش حصص اليوم' : 'ما كاينش حصص مضافة'}</p>
            <button
              className="btn-enter"
              style={{ margin: '12px auto 0', display: 'flex' }}
              onClick={() => setShowForm(true)}
            >
              + أضف أول حصة
            </button>
          </div>
        ) : (
          sessions.map(session => (
            <SessionCard
              key={session._id}
              session={session}
              isTeacher={true}
              onDelete={handleDelete}
            />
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
