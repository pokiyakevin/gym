const express = require('express');
const {
  getPayments,
  getPayment,
  createPayment,
  updatePayment,
} = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, getPayments)
  .post(protect, createPayment);

router.route('/:id')
  .get(protect, getPayment)
  .put(protect, authorize('admin'), updatePayment);

module.exports = router;
