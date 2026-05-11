const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const technicianRoutes = require('./routes/technicians');
const bookingRoutes = require('./routes/bookings');
const adminRoutes = require('./routes/admin');

dotenv.config();
const app = express();
const port = process.env.PORT || 4000;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));
app.use('/api/auth', authRoutes);
app.use('/api/technicians', technicianRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/admin', adminRoutes);

sequelize.sync().then(() => {
  app.listen(port, () => {
    console.log(`Fixly backend is running on http://localhost:${port}`);
  });
}).catch(error => {
  console.error('Failed to start backend:', error);
  process.exit(1);
});
