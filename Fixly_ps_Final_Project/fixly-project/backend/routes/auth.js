const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const { User } = require('../models');
const { authenticate } = require('../middleware/auth');

dotenv.config();
const router = express.Router();
const secret = process.env.JWT_SECRET || 'secret';

const validateEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

router.post('/register', async (req, res) => {
  try {
    const { fullName, email, password, phone, address } = req.body;
    if (!fullName || !email || !password || !phone || !address) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (!validateEmail(email)) {
      return res.status(400).json({ message: 'Provide a valid email address' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'Email is already registered' });
    }
    const passwordHash = bcrypt.hashSync(password, 10);
    const user = await User.create({ fullName, email, passwordHash, phone, address, role: 'customer' });
    const token = jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '12h' });
    return res.status(201).json({ user: { id: user.id, fullName: user.fullName, email: user.email, phone: user.phone, address: user.address, role: user.role }, token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to register user' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const user = await User.scope('withPassword').findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const valid = bcrypt.compareSync(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    if (user.suspended) {
      return res.status(403).json({ message: 'This account is suspended' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '12h' });
    return res.json({ user: { id: user.id, fullName: user.fullName, email: user.email, phone: user.phone, address: user.address, role: user.role }, token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Login failed' });
  }
});

router.get('/me', authenticate, (req, res) => {
  const { id, fullName, email, phone, address, role, suspended } = req.user;
  res.json({ user: { id, fullName, email, phone, address, role, suspended } });
});

module.exports = router;
