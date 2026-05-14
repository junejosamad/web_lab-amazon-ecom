const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { MongoMemoryServer } = require('mongodb-memory-server');
const Product = require('./models/Product');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const fs = require('fs');

dotenv.config();

const dummyProducts = [
  {
    name: 'Wireless Noise Cancelling Headphones',
    description: 'Industry leading active noise cancellation. 30-hour battery life.',
    price: 349.99,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    stock: 25,
    rating: 4.8
  },
  {
    name: 'Smart Watch Series 7',
    description: 'Always-on Retina display, water resistant, advanced health features.',
    price: 399.00,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop',
    stock: 15,
    rating: 4.5
  },
  {
    name: 'Professional DSLR Camera',
    description: '24.1 Megapixel CMOS sensor, built-in Wi-Fi and Bluetooth technology.',
    price: 1200.00,
    category: 'Cameras',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop',
    stock: 8,
    rating: 4.9
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit keys, tactile switches, aircraft-grade aluminum alloy.',
    price: 129.99,
    category: 'Computers',
    imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop',
    stock: 50,
    rating: 4.6
  },
  {
    name: '4K Ultra HD Smart TV',
    description: '55-inch display, vibrant colors, built-in streaming apps.',
    price: 499.99,
    category: 'TVs',
    imageUrl: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=800&auto=format&fit=crop',
    stock: 10,
    rating: 4.4
  },
  {
    name: 'Bluetooth Portable Speaker',
    description: 'Waterproof, 20-hour playtime, deep bass.',
    price: 89.99,
    category: 'Audio',
    imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=800&auto=format&fit=crop',
    stock: 30,
    rating: 4.7
  },
  {
    name: 'Ergonomic Office Chair',
    description: 'Adjustable lumbar support, breathable mesh, smooth rolling casters.',
    price: 249.50,
    category: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=800&auto=format&fit=crop',
    stock: 20,
    rating: 4.3
  },
  {
    name: 'Electric Standing Desk',
    description: 'Dual motor, memory presets, spacious work surface.',
    price: 399.00,
    category: 'Furniture',
    imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800&auto=format&fit=crop',
    stock: 12,
    rating: 4.8
  },
  {
    name: 'Minimalist Laptop Backpack',
    description: 'Water-resistant, multiple compartments, fits 15-inch laptop.',
    price: 55.00,
    category: 'Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop',
    stock: 40,
    rating: 4.5
  },
  {
    name: 'Fitness Resistance Bands Set',
    description: 'Set of 5 bands with different resistance levels, door anchor, handles.',
    price: 25.99,
    category: 'Fitness',
    imageUrl: 'https://images.unsplash.com/photo-1598136490937-f77b0ce520fe?q=80&w=800&auto=format&fit=crop',
    stock: 100,
    rating: 4.2
  }
];

const seedData = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;
    let mongoServer;

    if (!mongoUri || mongoUri.includes('127.0.0.1')) {
      console.log('Starting in-memory MongoDB server...');
      mongoServer = await MongoMemoryServer.create();
      mongoUri = mongoServer.getUri();
      console.log(`In-memory MongoDB started at ${mongoUri}`);
      
      // Update .env file to persist this URI for the server
      const envPath = './.env';
      let envContent = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';
      envContent = envContent.replace(/MONGO_URI=.*/, `MONGO_URI=${mongoUri}`);
      fs.writeFileSync(envPath, envContent);
    }

    await mongoose.connect(mongoUri);

    await Product.deleteMany();
    await User.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedAdminPassword = await bcrypt.hash('admin123', salt);

    await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedAdminPassword,
      role: 'admin'
    });

    await Product.insertMany(dummyProducts);

    console.log('Data Imported!');
    
    // We cannot exit process if we want the memory server to stay alive for testing
    // But since this is a seed script, maybe we shouldn't use memory server here, OR we start it in server.js
    // If we use memory server, we should seed inside server.js on startup if it's empty!
    console.log('NOTE: Since you are using an in-memory database, seeding should happen at server startup.');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
