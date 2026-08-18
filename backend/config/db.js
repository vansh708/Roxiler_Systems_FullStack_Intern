const { Sequelize } = require('sequelize');
require('dotenv').config();

// Create a Sequelize instance using MySQL
const sequelize = new Sequelize(
  process.env.DB_NAME || 'roxiler_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false, // Set to true if you want to see SQL queries in the console
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

module.exports = sequelize;
