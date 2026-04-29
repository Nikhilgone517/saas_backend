const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

// This is just like a Mongoose Schema, but for PostgreSQL
const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true, // This is the unique identifier (like MongoDB's _id)
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false, // Cannot be empty
    unique: true,     // No duplicate emails allowed
    validate: {
      isEmail: true,
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  }
});

module.exports = User;