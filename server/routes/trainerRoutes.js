const express = require('express');
const {
  getTrainers,
  getTrainer,
  createTrainer,
  updateTrainer,
  deleteTrainer,
} = require('../controllers/trainerController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getTrainers)
  .post(protect, authorize('admin'), createTrainer);

router.route('/:id')
  .get(getTrainer)
  .put(protect, authorize('admin'), updateTrainer)
  .delete(protect, authorize('admin'), deleteTrainer);

module.exports = router;
