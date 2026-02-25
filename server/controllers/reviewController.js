const Review = require('../models/Review');
const Program = require('../models/Program');
const Trainer = require('../models/Trainer');

// @desc    Add a review for a program or trainer
// @route   POST /api/reviews
// @access  Private
exports.addReview = async (req, res, next) => {
  try {
    const { rating, comment, program, trainer } = req.body;
    req.body.user = req.user.id;

    const review = await Review.create(req.body);

    res.status(201).json({
      success: true,
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get reviews for a program
// @route   GET /api/reviews/program/:id
// @access  Public
exports.getProgramReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ program: req.params.id })
      .populate('user', 'name')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get reviews for a trainer
// @route   GET /api/reviews/trainer/:id
// @access  Public
exports.getTrainerReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ trainer: req.params.id })
      .populate('user', 'name')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private (Owner or Admin)
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    // Make sure user is owner or admin
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this review',
      });
    }

    await review.deleteOne();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};
