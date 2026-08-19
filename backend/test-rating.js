const fetch = require('node-fetch'); // wait, native fetch

const run = async () => {
    try {
        console.log('Seeding...');
        require('./seed.js'); // just to ensure users exist, wait it's async
    } catch (e) { }
};

run();
