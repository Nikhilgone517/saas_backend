const { Sequelize } = require('sequelize');
require('dotenv').config();

// We pass the Neon connection URL to Sequelize
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false // Necessary for cloud databases like Neon
    }
  },
  logging: false, 
});

// A simple function to test if the connection works
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Connected to Neon PostgreSQL Database successfully!');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
  }
};

module.exports = { sequelize, connectDB };