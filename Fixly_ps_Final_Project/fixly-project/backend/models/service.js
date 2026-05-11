const { DataTypes } = require('sequelize');

module.exports = sequelize => {
  return sequelize.define('Service', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    technicianId: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: true },
    price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  }, {
    tableName: 'services',
    timestamps: true,
  });
};
