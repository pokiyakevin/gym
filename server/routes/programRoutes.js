const express = require('express');
const {
  getPrograms,
  getProgram,
  createProgram,
  updateProgram,
  deleteProgram,
} = require('../controllers/programController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getPrograms)
  .post(protect, authorize('admin'), createProgram);

router.route('/:id')
  .get(getProgram)
  .put(protect, authorize('admin'), updateProgram)
  .delete(protect, authorize('admin'), deleteProgram);

module.exports = router;
