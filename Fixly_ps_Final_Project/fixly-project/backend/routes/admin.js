const express = require('express');
const { User, Booking, Technician } = require('../models');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate, requireAdmin);

router.get('/users', async (req, res) => {
  try {
    const users = await User.findAll({ attributes: ['id', 'fullName', 'email', 'phone', 'address', 'role', 'suspended', 'createdAt'] });
    return res.json({ data: users });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to load users' });
  }
});

router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.findAll({ include: [{ model: Technician }] });
    return res.json({ data: bookings });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to load bookings' });
  }
});

router.put('/users/:id/suspend', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    user.suspended = !user.suspended;
    await user.save();
    return res.json({ data: user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to update user status' });
  }
});

module.exports = router;
