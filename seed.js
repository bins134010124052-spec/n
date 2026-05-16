const Category = require('./src/models/Category');
const Product = require('./src/models/Product');
const User = require('./src/models/User');

async function seed() {
  try {
    // Seed categories
    const cat1 = await Category.create({ name: 'Điện thoại' });
    const cat2 = await Category.create({ name: 'Laptop' });
    console.log('Categories seeded');

    // Seed products
    await Product.create({ name: 'iPhone 15', price: 25000000, stock: 100, category: 'Điện thoại' });
    await Product.create({ name: 'Samsung Galaxy S23', price: 20000000, stock: 50, category: 'Điện thoại' });
    await Product.create({ name: 'MacBook Pro', price: 50000000, stock: 20, category: 'Laptop' });
    console.log('Products seeded');

    // Seed users
    await User.create({ name: 'Admin', email: 'admin@example.com', password: 'admin123', role: 'admin' });
    await User.create({ name: 'User', email: 'user@example.com', password: 'user123', role: 'user' });
    console.log('Users seeded');

    console.log('Seeding completed');
  } catch (error) {
    console.error('Seeding error:', error.message);
  }
}

seed();