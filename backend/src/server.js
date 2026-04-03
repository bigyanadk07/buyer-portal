require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');
const Property = require('./models/property.model');
const seedProperties = require('./config/seed');

const PORT = process.env.PORT || 5000;

const seedIfEmpty = async () => {
  const count = await Property.countDocuments();
  if (count === 0) {
    await Property.insertMany(seedProperties);
    console.log(`Seeded ${seedProperties.length} properties into the database`);
  }
};

const start = async () => {
  await connectDB();
  await seedIfEmpty();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

start().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});