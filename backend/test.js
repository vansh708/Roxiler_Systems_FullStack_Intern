const API_URL = 'http://localhost:5000/api';

const testFlow = async () => {
  try {
    console.log('--- STARTING TESTS AND SEEDING DATA ---');
    
    // Use the models to directly create the Admin
    const { User } = require('./models');
    
    console.log('1. Creating Admin User directly in DB...');
    await User.create({
      name: 'System Administrator',
      email: 'admin@roxiler.com',
      password: 'Password@123',
      address: 'Admin HQ, Tech Park',
      role: 'SYSTEM_ADMIN'
    }).catch(e => {
        if(e.name !== 'SequelizeUniqueConstraintError') throw e;
        console.log('Admin already exists, proceeding...');
    });
    
    // 2. Login as Admin
    console.log('2. Logging in as Admin...');
    const adminRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@roxiler.com',
        password: 'Password@123'
      })
    });
    const adminData = await adminRes.json();
    if (!adminRes.ok) throw new Error(adminData.message || 'Admin login failed');
    const adminToken = adminData.token;
    
    // 3. Admin creates a Store Owner
    console.log('3. Admin creating a Store Owner...');
    const ownerRes = await fetch(`${API_URL}/admin/users`, {
      method: 'POST',
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({
        name: 'John Store Owner Account for Testing',
        email: `owner_${Date.now()}@roxiler.com`,
        password: 'Password@123',
        address: '123 Business Street',
        role: 'STORE_OWNER'
      })
    });
    const ownerData = await ownerRes.json();
    if (!ownerRes.ok) throw new Error(ownerData.message || 'Owner creation failed');
    const ownerId = ownerData.id;
    
    // 4. Admin creates a Store for the Owner
    console.log('4. Admin creating a Store...');
    const storeRes = await fetch(`${API_URL}/admin/stores`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          name: 'Tech Haven Electronics',
          email: `contact_${Date.now()}@techhaven.com`,
          address: '456 Gadget Avenue, Silicon City',
          ownerId: ownerId
        })
    });
    const storeData = await storeRes.json();
    if (!storeRes.ok) throw new Error(storeData.message || 'Store creation failed');
    const storeId = storeData.id;

    // 4.1 Admin creates SECOND Store
    console.log('4.1. Admin creating a Second Store...');
    const storeRes2 = await fetch(`${API_URL}/admin/stores`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          name: 'Super Mart Electronics 2',
          email: `contact2_${Date.now()}@techhaven.com`,
          address: '789 Super Avenue, Silicon City',
          ownerId: ownerId
        })
    });
    const storeData2 = await storeRes2.json();
    if (!storeRes2.ok) throw new Error(storeData2.message || 'Store 2 creation failed');
    const storeId2 = storeData2.id;

    // 5. Register a Normal User
    console.log('5. Registering a Normal User...');
    const userRes = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Alice Normal User Account Testing',
          email: `alice_${Date.now()}@example.com`,
          password: 'Password@123',
          address: '789 Residential Area'
        })
    });
    const userData = await userRes.json();
    if (!userRes.ok) throw new Error(userData.message || 'User registration failed');
    const userToken = userData.token;

    // 6. Normal User rates the store 1
    console.log('6. Normal User rating the store 1...');
    const rateRes = await fetch(`${API_URL}/user/ratings`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${userToken}`
        },
        body: JSON.stringify({
          storeId: storeId,
          rating: 5
        })
    });
    const rateData = await rateRes.json();
    if (!rateRes.ok) throw new Error(rateData.message || 'Rating 1 failed');

    // 6.1 Normal User rates the store 2
    console.log('6.1 Normal User rating the store 2...');
    const rateRes2 = await fetch(`${API_URL}/user/ratings`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${userToken}`
        },
        body: JSON.stringify({
          storeId: storeId2,
          rating: 4
        })
    });
    const rateData2 = await rateRes2.json();
    if (!rateRes2.ok) throw new Error(rateData2.message || 'Rating 2 failed');

    // 7. Verify Admin Dashboard Stats
    console.log('7. Verifying Admin Dashboard Stats...');
    const statsRes = await fetch(`${API_URL}/admin/dashboard`, {
        headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const statsData = await statsRes.json();
    if (!statsRes.ok) throw new Error(statsData.message || 'Stats fetching failed');
    
    console.log('\n=======================================');
    console.log('Admin Dashboard Stats:');
    console.log(`Total Users: ${statsData.totalUsers}`);
    console.log(`Total Stores: ${statsData.totalStores}`);
    console.log(`Total Ratings: ${statsData.totalRatings}`);
    console.log('=======================================');

    console.log('\n--- ALL TESTS PASSED SUCCESSFULLY! ---');
    console.log('Database seeded. You can now login with:');
    console.log('Admin: admin@roxiler.com / Password@123');
  } catch (err) {
    console.error('TEST FAILED:', err.message);
  }
};

testFlow();
