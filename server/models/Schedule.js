const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema(
  {
    program: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Program',
      required: [true, 'Please provide program'],
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trainer',
      required: [true, 'Please provide trainer'],
    },
    date: {
      type: Date,
      required: [true, 'Please provide date'],
    },
    startTime: {
      type: String,
      required: [true, 'Please provide start time'],
    },
    endTime: {
      type: String,
      required: [true, 'Please provide end time'],
    },
    capacity: {
      type: Number,
      required: [true, 'Please provide capacity'],
      min: 1,
    },
    enrolled: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['scheduled', 'ongoing', 'completed', 'cancelled'],
      default: 'scheduled',
    },
    room: {
      type: String,
      required: [true, 'Please provide room/location'],
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient querying
scheduleSchema.index({ date: 1, startTime: 1 });

module.exports = mongoose.model('Schedule', scheduleSchema);
