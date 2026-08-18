const sequelize = require('../config/db');
const User = require('./User');
const Store = require('./Store');
const Rating = require('./Rating');

// Relationships

// A Store belongs to a Store Owner (User)
Store.belongsTo(User, { foreignKey: 'ownerId', as: 'Owner' });
User.hasMany(Store, { foreignKey: 'ownerId', as: 'Stores' });

// A Rating belongs to a User and a Store
Rating.belongsTo(User, { foreignKey: 'userId', as: 'User' });
User.hasMany(Rating, { foreignKey: 'userId', as: 'Ratings' });

Rating.belongsTo(Store, { foreignKey: 'storeId', as: 'Store' });
Store.hasMany(Rating, { foreignKey: 'storeId', as: 'Ratings' });

module.exports = {
  sequelize,
  User,
  Store,
  Rating
};
