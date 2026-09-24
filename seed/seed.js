const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const Trip = require('../app_server/models/travlr');

const dbURI = 'mongodb://127.0.0.1/travlr';

const trips = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../data/trips.json'), 'utf8')
);

const seedDB = async () => {
    try {
        await mongoose.connect(dbURI);
        console.log('Connected to MongoDB');

        await Trip.deleteMany({});
        console.log('Existing trips removed');

        await Trip.insertMany(trips);
        console.log(`${trips.length} trips added to database`);

        await mongoose.connection.close();
        console.log('Database connection closed');
    } catch (err) {
        console.error('Error seeding database:', err);
        await mongoose.connection.close();
    }
};

seedDB();