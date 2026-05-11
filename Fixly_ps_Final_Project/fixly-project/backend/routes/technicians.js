const express = require('express');
const { Op } = require('sequelize');
const { Technician, Service, Review, Booking, User } = require('../models');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const { search, category, minRating, location, maxPrice } = req.query;
    const where = {};
    if (category) where.specialty = category;
    if (location) where.location = location;
    if (minRating) where.rating = { [Op.gte]: Number(minRating) };
    if (maxPrice) where.pricePerHour = { [Op.lte]: Number(maxPrice) };
    if (search) {
      where[Op.or] = [
        { name: { [Op.substring]: search } },
        { specialty: { [Op.substring]: search } },
        { bio: { [Op.substring]: search } },
      ];
    }
    const technicians = await Technician.findAll({
      where,
      include: [{ model: Service }],
      order: [['rating', 'DESC']],
    });
    return res.json({ data: technicians });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to load technicians' });
  }
});

router.get('/:id', authenticate, async (req, res) => {
  try {
    const tech = await Technician.findByPk(req.params.id, {
      include: [
        { model: Service },
      ],
    });
    if (!tech) {
      return res.status(404).json({ message: 'Technician not found' });
    }
    const reviews = await Review.findAll({
      where: { technicianId: tech.id },
      include: [{ model: Booking }, { model: User, attributes: ['fullName'] }],
    });
    return res.json({ data: { ...tech.toJSON(), reviews } });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to load technician details' });
  }
});

module.exports = router;
