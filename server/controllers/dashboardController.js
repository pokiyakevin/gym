const User = require('../models/User');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const Program = require('../models/Program');
const Trainer = require('../models/Trainer');

// @desc    Get user dashboard data
// @route   GET /api/dashboard/user
// @access  Private
exports.getUserDashboard = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    // Get user's bookings
    const bookings = await Booking.find({ user: req.user.id })
      .populate({
        path: 'schedule',
        populate: [
          { path: 'program', select: 'title category level' },
          { path: 'trainer', select: 'name specialization' },
        ],
      })
      .sort('-createdAt')
      .limit(5);

    // Get user's payments
    const payments = await Payment.find({ user: req.user.id })
      .sort('-createdAt')
      .limit(5);

    // Get stats
    const totalBookings = await Booking.countDocuments({ user: req.user.id });
    const activeBookings = await Booking.countDocuments({
      user: req.user.id,
      status: 'confirmed',
    });

    res.status(200).json({
      success: true,
      data: {
        user,
        bookings,
        payments,
        stats: {
          totalBookings,
          activeBookings,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get admin dashboard data
// @route   GET /api/dashboard/admin
// @access  Private/Admin
exports.getAdminDashboard = async (req, res, next) => {
  try {
    // Get counts
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalPrograms = await Program.countDocuments();
    const totalTrainers = await Trainer.countDocuments();
    const totalBookings = await Booking.countDocuments();

    // Get active memberships
    const activeMembers = await User.countDocuments({
      'membership.status': 'active',
    });

    // Get recent bookings
    const recentBookings = await Booking.find()
      .populate('user', 'name email')
      .populate({
        path: 'schedule',
        populate: [
          { path: 'program', select: 'title' },
          { path: 'trainer', select: 'name' },
        ],
      })
      .sort('-createdAt')
      .limit(10);

    // Get revenue (sum of completed payments)
    const revenueData = await Payment.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    const totalRevenue = revenueData.length > 0 ? revenueData[0].total : 0;

    res.status(200).json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalPrograms,
          totalTrainers,
          totalBookings,
          activeMembers,
          totalRevenue,
        },
        recentBookings,
      },
    });
  } catch (error) {
    next(error);
  }
};
