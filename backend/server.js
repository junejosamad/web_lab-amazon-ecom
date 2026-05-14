const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const { MongoMemoryServer } = require('mongodb-memory-server');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;

    // Use memory server if local mongodb is probably not available or requested
    if (!mongoUri || mongoUri.includes('127.0.0.1')) {
      console.log('Starting in-memory MongoDB server...');
      const mongoServer = await MongoMemoryServer.create();
      mongoUri = mongoServer.getUri();
      console.log(`In-memory MongoDB started at ${mongoUri}`);
    }

    await mongoose.connect(mongoUri);
    console.log('MongoDB Connected');

    // Auto-seed if empty
    const Product = require('./models/Product');
    const User = require('./models/User');
    const bcrypt = require('bcryptjs');
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log('Database empty, seeding dummy data...');
      const dummyProducts = [
        { name: 'Wireless Noise Cancelling Headphones', description: 'Industry leading active noise cancellation. 30-hour battery life.', price: 349.99, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop', stock: 25, rating: 4.8 },
        { name: 'Smart Watch Series 7', description: 'Always-on Retina display, water resistant, advanced health features.', price: 399.00, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop', stock: 15, rating: 4.5 },
        { name: 'Professional DSLR Camera', description: '24.1 Megapixel CMOS sensor, built-in Wi-Fi and Bluetooth technology.', price: 1200.00, category: 'Cameras', imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop', stock: 8, rating: 4.9 },
        { name: 'Mechanical Gaming Keyboard', description: 'RGB backlit keys, tactile switches, aircraft-grade aluminum alloy.', price: 129.99, category: 'Computers', imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop', stock: 50, rating: 4.6 },
        { name: '4K Ultra HD Smart TV', description: '55-inch display, vibrant colors, built-in streaming apps.', price: 499.99, category: 'TVs', imageUrl: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=800&auto=format&fit=crop', stock: 10, rating: 4.4 },
        { name: 'Bluetooth Portable Speaker', description: 'Waterproof, 20-hour playtime, deep bass.', price: 89.99, category: 'Audio', imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=800&auto=format&fit=crop', stock: 30, rating: 4.7 }
      ];
      const salt = await bcrypt.genSalt(10);
      const hashedAdminPassword = await bcrypt.hash('admin123', salt);
      await User.create({ name: 'Admin User', email: 'admin@example.com', password: hashedAdminPassword, role: 'admin' });
      await Product.insertMany(dummyProducts);
      console.log('Dummy data seeded!');
    }

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();
