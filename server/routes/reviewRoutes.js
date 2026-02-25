const express = require('express');
const {
  addReview,
  getProgramReviews,
  getTrainerReviews,
  deleteReview,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, addReview);
router.delete('/:id', protect, deleteReview);
router.get('/program/:id', getProgramReviews);
router.get('/trainer/:id', getTrainerReviews);

module.exports = router;
