const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    rating: {
      type: Number,
      required: [true, 'Please add a rating between 1 and 5'],
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: [true, 'Please add a comment'],
      maxlength: 500,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    // The review can belong to a Program OR a Trainer
    program: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Program',
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trainer',
    },
  },
  {
    timestamps: true,
  }
);

// Indexing for faster lookups
reviewSchema.index({ program: 1 });
reviewSchema.index({ trainer: 1 });
reviewSchema.index({ user: 1 });

// Static method to get average rating and update Program/Trainer
reviewSchema.statics.getAverageRating = async function(id, type) {
  const obj = await this.aggregate([
    {
      $match: { [type]: new mongoose.Types.ObjectId(id) }
    },
    {
      $group: {
        _id: `$${type}`,
        averageRating: { $avg: '$rating' },
        count: { $sum: 1 }
      }
    }
  ]);

  try {
    const Model = mongoose.model(type.charAt(0).toUpperCase() + type.slice(1));
    if (obj[0]) {
      await Model.findByIdAndUpdate(id, {
        rating: obj[0].averageRating.toFixed(1),
        totalReviews: obj[0].count
      });
    } else {
      await Model.findByIdAndUpdate(id, {
        rating: 0,
        totalReviews: 0
      });
    }
  } catch (err) {
    console.error(err);
  }
};

// Call getAverageRating after save
reviewSchema.post('save', function() {
  if (this.program) {
    this.constructor.getAverageRating(this.program, 'program');
  }
  if (this.trainer) {
    this.constructor.getAverageRating(this.trainer, 'trainer');
  }
});

// Call getAverageRating before deleteOne
reviewSchema.pre('deleteOne', { document: true, query: false }, function() {
  if (this.program) {
    this.constructor.getAverageRating(this.program, 'program');
  }
  if (this.trainer) {
    this.constructor.getAverageRating(this.trainer, 'trainer');
  }
});

module.exports = mongoose.model('Review', reviewSchema);
