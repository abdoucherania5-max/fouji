const express = require('express');
const Session = require('../models/Session');
const { protect, teacherOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/sessions — طالب: يشوف حصصه اليوم / أستاذ: يشوف حصصه
router.get('/', protect, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    let sessions;

    if (req.user.role === 'teacher') {
      sessions = await Session.find({
        teacher: req.user._id,
        date: { $gte: today, $lt: tomorrow }
      }).populate('teacher', 'name');
    } else {
      // Student: get sessions by their group (we'll use a query param)
      const { group } = req.query;
      const query = { date: { $gte: today, $lt: tomorrow } };
      if (group) query.group = group;
      sessions = await Session.find(query).populate('teacher', 'name');
    }

    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: 'خطأ في الخادم', error: err.message });
  }
});

// GET /api/sessions/all — جميع الحصص القادمة
router.get('/all', protect, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let sessions;
    if (req.user.role === 'teacher') {
      sessions = await Session.find({
        teacher: req.user._id,
        date: { $gte: today }
      }).sort({ date: 1, startTime: 1 }).populate('teacher', 'name');
    } else {
      const { group } = req.query;
      const query = { date: { $gte: today } };
      if (group) query.group = group;
      sessions = await Session.find(query)
        .sort({ date: 1, startTime: 1 })
        .populate('teacher', 'name');
    }

    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: 'خطأ في الخادم', error: err.message });
  }
});

// POST /api/sessions — الأستاذ يضيف حصة
router.post('/', protect, teacherOnly, async (req, res) => {
  const { subject, group, date, startTime, duration } = req.body;

  if (!subject || !group || !date || !startTime) {
    return res.status(400).json({ message: 'كل الحقول مطلوبة' });
  }

  try {
    const session = await Session.create({
      subject,
      group,
      date: new Date(date),
      startTime,
      duration: duration || 90,
      teacher: req.user._id
    });

    await session.populate('teacher', 'name');
    res.status(201).json(session);
  } catch (err) {
    res.status(500).json({ message: 'خطأ في الخادم', error: err.message });
  }
});

// DELETE /api/sessions/:id — الأستاذ يحذف حصة
router.delete('/:id', protect, teacherOnly, async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ message: 'الحصة غير موجودة' });
    if (session.teacher.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'لا يمكنك حذف هذه الحصة' });
    }
    await session.deleteOne();
    res.json({ message: 'تم حذف الحصة' });
  } catch (err) {
    res.status(500).json({ message: 'خطأ في الخادم', error: err.message });
  }
});

module.exports = router;
