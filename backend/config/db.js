const { Sequelize } = require('sequelize');
require('dotenv').config();

// Create a Sequelize instance using SQLite for easy testing
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './roxiler_db.sqlite',
  logging: false,
});

module.exports = sequelize;
