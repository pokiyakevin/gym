const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Please provide user'],
    },
    amount: {
      type: Number,
      required: [true, 'Please provide amount'],
      min: 0,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending',
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
    transactionId: {
      type: String,
      required: [true, 'Please provide transaction ID'],
      unique: true,
    },
    paymentMethod: {
      type: String,
      enum: ['credit_card', 'debit_card', 'paypal', 'bank_transfer', 'cash'],
      required: [true, 'Please provide payment method'],
    },
    description: {
      type: String,
      required: [true, 'Please provide payment description'],
    },
    membershipPlan: {
      type: String,
      enum: ['basic', 'premium', 'elite'],
    },
    paymentDate: {
      type: Date,
      default: Date.now,
    },
    metadata: {
      type: Map,
      of: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Payment', paymentSchema);
