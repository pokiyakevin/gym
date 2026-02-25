const mongoose = require('mongoose');

const programSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide program title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide program description'],
    },
    level: {
      type: String,
      required: [true, 'Please provide difficulty level'],
      enum: ['Beginner', 'Intermediate', 'Advanced'],
    },
    duration: {
      type: Number,
      required: [true, 'Please provide duration in minutes'],
      min: 15,
    },
    calories: {
      type: Number,
      required: [true, 'Please provide estimated calories burned'],
      min: 0,
    },
    category: {
      type: String,
      required: [true, 'Please provide category'],
      enum: [
        'Strength',
        'Cardio',
        'Flexibility',
        'HIIT',
        'CrossFit',
        'Yoga',
        'Boxing',
        'Pilates',
        'Bodybuilding',
        'Weight Loss',
      ],
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trainer',
      required: [true, 'Please assign a trainer'],
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/400x300',
    },
    exercises: [
      {
        name: String,
        sets: Number,
        reps: String,
        duration: Number,
        description: String,
      },
    ],
    equipment: [String],
    benefits: [String],
    price: {
      type: Number,
      default: 0,
    },
    maxParticipants: {
      type: Number,
      default: 20,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Program', programSchema);
