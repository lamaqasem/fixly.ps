const { DataTypes } = require('sequelize');

module.exports = sequelize => {
  return sequelize.define('Booking', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    technicianId: { type: DataTypes.INTEGER, allowNull: false },
    serviceId: { type: DataTypes.INTEGER, allowNull: true },
    date: { type: DataTypes.STRING, allowNull: false },
    time: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled'), allowNull: false, defaultValue: 'pending' },
    description: { type: DataTypes.TEXT, allowNull: true },
    totalPrice: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  }, {
    tableName: 'bookings',
    timestamps: true,
  });
};
