const Booking = require('../models/Booking');
const Schedule = require('../models/Schedule');

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private
exports.getBookings = async (req, res, next) => {
  try {
    let query;

    // If user is not admin, only show their bookings
    if (req.user.role !== 'admin') {
      query = { user: req.user.id };
    } else {
      query = {};
    }

    const bookings = await Booking.find(query)
      .populate({
        path: 'schedule',
        populate: [
          { path: 'program', select: 'title category level' },
          { path: 'trainer', select: 'name specialization' },
        ],
      })
      .populate('user', 'name email')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate({
        path: 'schedule',
        populate: [
          { path: 'program' },
          { path: 'trainer' },
        ],
      })
      .populate('user', 'name email');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Make sure user is booking owner or admin
    if (booking.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this booking',
      });
    }

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res, next) => {
  try {
    const { schedule, notes } = req.body;

    // Check if schedule exists
    const scheduleExists = await Schedule.findById(schedule);
    if (!scheduleExists) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found',
      });
    }

    // Check if schedule is full
    if (scheduleExists.enrolled >= scheduleExists.capacity) {
      return res.status(400).json({
        success: false,
        message: 'This class is fully booked',
      });
    }

    // Check if user already booked this schedule
    const existingBooking = await Booking.findOne({
      user: req.user.id,
      schedule,
      status: { $ne: 'cancelled' },
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'You have already booked this class',
      });
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      schedule,
      notes,
    });

    // Update schedule enrolled count
    scheduleExists.enrolled += 1;
    await scheduleExists.save();

    res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking
// @route   PUT /api/bookings/:id
// @access  Private
exports.updateBooking = async (req, res, next) => {
  try {
    let booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Make sure user is booking owner or admin
    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this booking',
      });
    }

    booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel booking
// @route   DELETE /api/bookings/:id
// @access  Private
exports.cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Make sure user is booking owner or admin
    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this booking',
      });
    }

    // Update booking status
    booking.status = 'cancelled';
    await booking.save();

    // Decrease schedule enrolled count
    const schedule = await Schedule.findById(booking.schedule);
    if (schedule && schedule.enrolled > 0) {
      schedule.enrolled -= 1;
      await schedule.save();
    }

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};
