const express = require('express');
const { Booking, Technician, Service, Review } = require('../models');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

router.get('/mine', authenticate, async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.user.id },
      include: [
        { model: Technician },
        { model: Service },
        { model: Review },
      ],
      order: [['createdAt', 'DESC']],
    });
    return res.json({ data: bookings });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to load bookings' });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const { technicianId, serviceId, date, time, description } = req.body;
    if (!technicianId || !date || !time) {
      return res.status(400).json({ message: 'Technician, date, and time are required' });
    }
    const tech = await Technician.findByPk(technicianId);
    if (!tech) {
      return res.status(404).json({ message: 'Technician not found' });
    }
    let totalPrice = Number(tech.pricePerHour);
    if (serviceId) {
      const service = await Service.findOne({ where: { id: serviceId, technicianId } });
      if (service) totalPrice = Number(service.price);
    }
    const booking = await Booking.create({
      userId: req.user.id,
      technicianId,
      serviceId: serviceId || null,
      date,
      time,
      description: description || '',
      totalPrice,
      status: 'confirmed',
    });
    return res.status(201).json({ data: booking });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to create booking' });
  }
});

router.delete('/:id', authenticate, async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking || booking.userId !== req.user.id) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    booking.status = 'cancelled';
    await booking.save();
    return res.json({ message: 'Booking cancelled' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to cancel booking' });
  }
});

module.exports = router;
