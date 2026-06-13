const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true,
    trim: true
  },
  group: {
    type: String,
    required: true,
    trim: true
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  startTime: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: 90 // minutes
  },
  roomId: {
    type: String,
    unique: true
  },
  isActive: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

// Generate unique room ID before saving
sessionSchema.pre('save', function(next) {
  if (!this.roomId) {
    this.roomId = `fouji-${this.group.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
  }
  next();
});

// Virtual: check if session is open right now
sessionSchema.virtual('status').get(function() {
  const now = new Date();
  const [hours, minutes] = this.startTime.split(':').map(Number);
  const sessionStart = new Date(this.date);
  sessionStart.setHours(hours, minutes, 0, 0);
  const sessionEnd = new Date(sessionStart.getTime() + this.duration * 60 * 1000);

  if (now >= sessionStart && now <= sessionEnd) return 'open';
  if (now < sessionStart) return 'upcoming';
  return 'ended';
});

sessionSchema.set('toJSON', { virtuals: true });
sessionSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Session', sessionSchema);
