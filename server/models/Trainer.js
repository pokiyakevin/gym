const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide trainer name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide email'],
      unique: true,
      lowercase: true,
    },
    specialization: {
      type: [String],
      required: [true, 'Please provide specialization'],
      enum: [
        'Strength Training',
        'Cardio',
        'Yoga',
        'CrossFit',
        'Boxing',
        'Pilates',
        'HIIT',
        'Bodybuilding',
        'Weight Loss',
        'Nutrition',
        'Rehabilitation',
        'Sports Performance',
      ],
    },
    experience: {
      type: Number,
      required: [true, 'Please provide years of experience'],
      min: 0,
    },
    bio: {
      type: String,
      maxlength: 500,
    },
    certifications: [
      {
        name: String,
        issuedBy: String,
        year: Number,
      },
    ],
    image: {
      type: String,
      default: 'https://via.placeholder.com/300',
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
    availability: {
      type: [String],
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    },
    trainingStyle: {
      type: String,
      default: "I believe in a holistic approach to fitness. Training is not just about what you do in the gym, but it's about shifting your mindset and discipline. My programs focus on progressive overload, proper form, and intense motivation to ensure you reach your goals faster and safer."
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Trainer', trainerSchema);
