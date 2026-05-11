const { DataTypes } = require('sequelize');

module.exports = sequelize => {
  return sequelize.define('Technician', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    specialty: { type: DataTypes.STRING, allowNull: false },
    rating: { type: DataTypes.DECIMAL(2, 1), allowNull: false, defaultValue: 4.5 },
    reviewsCount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    pricePerHour: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    location: { type: DataTypes.STRING, allowNull: false },
    experience: { type: DataTypes.STRING, allowNull: false },
    available: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    bio: { type: DataTypes.TEXT, allowNull: false },
    languages: { type: DataTypes.STRING, allowNull: false },
  }, {
    tableName: 'technicians',
    timestamps: true,
  });
};
