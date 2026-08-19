const { User, sequelize } = require('./models');

const seed = async () => {
  await sequelize.sync();
  
  // Create Admin
  await User.findOrCreate({
    where: { email: 'admin@roxiler.com' },
    defaults: {
      name: 'System Administrator of Roxiler',
      password: 'Password@123',
      address: 'Admin Office',
      role: 'SYSTEM_ADMIN'
    }
  });

  // Create Owner
  await User.findOrCreate({
    where: { email: 'owner@roxiler.com' },
    defaults: {
      name: 'Store Owner Account 12345',
      password: 'Password@123',
      address: 'Shop 123',
      role: 'STORE_OWNER'
    }
  });

  // Create Normal User
  await User.findOrCreate({
    where: { email: 'user@roxiler.com' },
    defaults: {
      name: 'Normal User Bhai Account',
      password: 'Password@123',
      address: 'Ghar ka address',
      role: 'NORMAL_USER'
    }
  });

  console.log('Dummy accounts created successfully!');
};

seed();
