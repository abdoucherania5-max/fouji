export const getSessionStatus = (session) => {
  const now = new Date();
  const [hours, minutes] = session.startTime.split(':').map(Number);
  const sessionDate = new Date(session.date);
  const start = new Date(sessionDate);
  start.setHours(hours, minutes, 0, 0);
  const end = new Date(start.getTime() + (session.duration || 90) * 60 * 1000);

  if (now >= start && now <= end) return 'open';
  if (now < start) return 'upcoming';
  return 'ended';
};

export const formatTime = (timeStr) => {
  if (!timeStr) return '';
  const [h, m] = timeStr.split(':');
  return `${h}:${m}`;
};

export const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('ar-DZ', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const getInitials = (name) => {
  if (!name) return '؟';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) return parts[0][0] + parts[1][0];
  return parts[0].substring(0, 2);
};

export const getJitsiRoom = (roomId) => {
  return `https://meet.jit.si/${roomId}`;
};
