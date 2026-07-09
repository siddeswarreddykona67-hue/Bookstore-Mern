require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const connectDB = require('./config/connect');
const Admin = require('./models/Admin/Admin');
const Seller = require('./models/Seller/Seller');
const Book = require('./models/Seller/Book');
const User = require('./models/Users/User');
const MyOrder = require('./models/Users/MyOrders');

const seedDatabase = async () => {
  try {
    await connectDB();

    await Promise.all([
      Admin.deleteMany({}),
      Seller.deleteMany({}),
      User.deleteMany({}),
      Book.deleteMany({}),
      MyOrder.deleteMany({})
    ]);

    const hashedPassword = await bcrypt.hash('password123', 10);

    const admin = await Admin.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin'
    });

    const sellers = await Seller.create([
      {
        name: 'Alice Sharma',
        email: 'alice@example.com',
        password: hashedPassword,
        approved: true,
        role: 'seller'
      },
      {
        name: 'Bob Martin',
        email: 'bob@example.com',
        password: hashedPassword,
        approved: true,
        role: 'seller'
      }
    ]);

    const users = await User.create([
      {
        name: 'Mina Rao',
        email: 'mina@example.com',
        password: hashedPassword,
        role: 'user'
      },
      {
        name: 'Ravi Kumar',
        email: 'ravi@example.com',
        password: hashedPassword,
        role: 'user'
      }
    ]);

    const books = await Book.create([
      {
        title: 'The Silent Ocean',
        author: 'Asha Verma',
        genre: 'Fiction',
        price: 299,
        description: 'A compelling story about resilience and memory.',
        itemImage: '/uploads/sample-book-1.jpg',
        sellerId: sellers[0]._id,
        sellerName: sellers[0].name
      },
      {
        title: 'Code & Chaos',
        author: 'Nikhil Rao',
        genre: 'Technology',
        price: 499,
        description: 'A practical guide to modern web development.',
        itemImage: '/uploads/sample-book-2.jpg',
        sellerId: sellers[1]._id,
        sellerName: sellers[1].name
      },
      {
        title: 'Morning Light',
        author: 'Sana Ali',
        genre: 'Drama',
        price: 349,
        description: 'A heartfelt novel about hope and second chances.',
        itemImage: '/uploads/sample-book-3.jpg',
        sellerId: sellers[0]._id,
        sellerName: sellers[0].name
      }
    ]);

    const orders = await MyOrder.create([
      {
        flatno: '12A',
        pincode: '560001',
        city: 'Bengaluru',
        state: 'Karnataka',
        totalamount: '299',
        booktitle: books[0].title,
        bookauthor: books[0].author,
        bookgenre: books[0].genre,
        itemImage: books[0].itemImage,
        description: books[0].description,
        userId: users[0]._id,
        userName: users[0].name,
        sellerId: sellers[0]._id,
        sellerName: sellers[0].name,
        status: 'ontheway'
      }
    ]);

    console.log('✅ Database seeded successfully');
    console.log({
      admin: admin.email,
      sellers: sellers.length,
      users: users.length,
      books: books.length,
      orders: orders.length
    });
  } catch (error) {
    console.error('❌ Seeding failed');
    console.error(error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

seedDatabase();
