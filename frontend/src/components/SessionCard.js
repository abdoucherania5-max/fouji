import { getSessionStatus, formatTime, getJitsiRoom } from '../utils/helpers';

export default function SessionCard({ session, onDelete, isTeacher }) {
  const status = getSessionStatus(session);

  const statusLabel = {
    open: 'مفتوحة الآن',
    upcoming: 'قريبًا',
    ended: 'انتهت'
  };

  const statusClass = {
    open: 'badge-open',
    upcoming: 'badge-soon',
    ended: 'badge-ended'
  };

  const handleEnter = () => {
    window.open(getJitsiRoom(session.roomId), '_blank');
  };

  return (
    <div className="card">
      <div className="session-card">
        <div className="session-time-block">
          <div className="hour">{formatTime(session.startTime)}</div>
          <div className="ampm">ساعة</div>
        </div>
        <div className="session-info">
          <div className="session-subject">{session.subject}</div>
          {isTeacher ? (
            <div className="session-teacher">الفوج: {session.group}</div>
          ) : (
            <div className="session-teacher">
              أ. {session.teacher?.name || 'غير محدد'}
            </div>
          )}
          <div className="session-group">المدة: {session.duration || 90} دقيقة</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
          <span className={`badge ${statusClass[status]}`}>
            {statusLabel[status]}
          </span>
          <button
            className="btn-enter"
            onClick={handleEnter}
            disabled={status === 'ended'}
          >
            {status === 'open' ? '▶ ادخل' : status === 'upcoming' ? '⏳ انتظر' : '✓ انتهت'}
          </button>
          {isTeacher && onDelete && (
            <button
              className="btn-danger"
              onClick={() => onDelete(session._id)}
              style={{ fontSize: 12, padding: '5px 10px' }}
            >
              حذف
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
