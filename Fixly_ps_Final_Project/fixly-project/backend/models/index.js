const { Sequelize } = require('sequelize');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const storage = process.env.DATABASE_STORAGE || path.join(__dirname, '..', 'fixly.sqlite');
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage,
  logging: false,
});

const User = require('./user')(sequelize);
const Technician = require('./technician')(sequelize);
const Service = require('./service')(sequelize);
const Booking = require('./booking')(sequelize);
const Review = require('./review')(sequelize);

User.hasMany(Booking, { foreignKey: 'userId', onDelete: 'CASCADE' });
Booking.belongsTo(User, { foreignKey: 'userId' });
Technician.hasMany(Service, { foreignKey: 'technicianId', onDelete: 'CASCADE' });
Service.belongsTo(Technician, { foreignKey: 'technicianId' });
Technician.hasMany(Booking, { foreignKey: 'technicianId', onDelete: 'CASCADE' });
Booking.belongsTo(Technician, { foreignKey: 'technicianId' });
Service.hasMany(Booking, { foreignKey: 'serviceId', onDelete: 'SET NULL' });
Booking.belongsTo(Service, { foreignKey: 'serviceId' });
Technician.hasMany(Review, { foreignKey: 'technicianId', onDelete: 'CASCADE' });
Review.belongsTo(Technician, { foreignKey: 'technicianId' });
User.hasMany(Review, { foreignKey: 'userId', onDelete: 'CASCADE' });
Review.belongsTo(User, { foreignKey: 'userId' });
Booking.hasOne(Review, { foreignKey: 'bookingId', onDelete: 'CASCADE' });
Review.belongsTo(Booking, { foreignKey: 'bookingId' });

module.exports = {
  sequelize,
  User,
  Technician,
  Service,
  Booking,
  Review,
};
