const mongoose = require('mongoose');
require('dotenv').config();

const dropIndexes = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/beastmode');
    console.log('Connected to MongoDB...');
    
    // Check if reviews collection exists and drop indexes
    const collections = await mongoose.connection.db.listCollections({ name: 'reviews' }).toArray();
    if (collections.length > 0) {
      await mongoose.connection.db.collection('reviews').dropIndexes();
      console.log('Successfully dropped all indexes for Reviews collection.');
    }
    
    console.log('You can now restart your server to recreate optimized indexes.');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
};

dropIndexes();
