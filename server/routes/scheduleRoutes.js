const express = require('express');
const {
  getSchedules,
  getSchedule,
  createSchedule,
  updateSchedule,
  deleteSchedule,
} = require('../controllers/scheduleController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getSchedules)
  .post(protect, authorize('admin'), createSchedule);

router.route('/:id')
  .get(getSchedule)
  .put(protect, authorize('admin'), updateSchedule)
  .delete(protect, authorize('admin'), deleteSchedule);

module.exports = router;
