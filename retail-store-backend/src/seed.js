const { PrismaClient } = require('../prisma/src/generated/prisma');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@example.com',
      password_hash: adminPassword,
      role: 'admin'
    }
  });

  // Create sample customers
  const customer1Password = await bcrypt.hash('password123', 10);
  const customer1 = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      name: 'Alice Smith',
      email: 'alice@example.com',
      password_hash: customer1Password,
      role: 'customer'
    }
  });

  const customer2Password = await bcrypt.hash('password123', 10);
  const customer2 = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      name: 'Bob Jones',
      email: 'bob@example.com',
      password_hash: customer2Password,
      role: 'customer'
    }
  });

  // Create sample products
  const products = [
    {
      name: 'Classic White T-Shirt',
      description: '100% cotton, comfortable fit, perfect for everyday wear',
      price: 19.99,
      stock: 50,
      category: 'Tops',
      size: 'M',
      color: 'White',
      image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'
    },
    {
      name: 'Blue Denim Jeans',
      description: 'Classic straight fit denim jeans, durable and stylish',
      price: 79.99,
      stock: 30,
      category: 'Bottoms',
      size: 'L',
      color: 'Blue',
      image_url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'
    },
    {
      name: 'Black Hoodie',
      description: 'Warm fleece hoodie with kangaroo pocket, perfect for casual wear',
      price: 59.99,
      stock: 25,
      category: 'Outerwear',
      size: 'L',
      color: 'Black',
      image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400'
    },
    {
      name: 'Summer Dress',
      description: 'Light and airy summer dress, perfect for warm weather',
      price: 89.99,
      stock: 20,
      category: 'Dresses',
      size: 'S',
      color: 'Floral',
      image_url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400'
    },
    {
      name: 'Running Sneakers',
      description: 'Comfortable running shoes with excellent cushioning',
      price: 129.99,
      stock: 40,
      category: 'Shoes',
      size: '10',
      color: 'White',
      image_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'
    },
    {
      name: 'Leather Jacket',
      description: 'Genuine leather jacket, classic style with modern fit',
      price: 199.99,
      stock: 15,
      category: 'Outerwear',
      size: 'M',
      color: 'Brown',
      image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400'
    },
    {
      name: 'Casual Blouse',
      description: 'Elegant blouse perfect for office or casual occasions',
      price: 49.99,
      stock: 35,
      category: 'Tops',
      size: 'S',
      color: 'Navy',
      image_url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400'
    },
    {
      name: 'Wide Leg Trousers',
      description: 'Comfortable wide leg trousers, perfect for any season',
      price: 69.99,
      stock: 28,
      category: 'Bottoms',
      size: 'M',
      color: 'Beige',
      image_url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400'
    }
  ];

for (const productData of products) {
  await prisma.product.create({
    data: productData
  });
}

  // Create sample orders
  const products_db = await prisma.product.findMany();
  
  // Create order for customer1
  const order1 = await prisma.order.create({
    data: {
      user_id: customer1.id,
      total: 99.98,
      status: 'completed'
    }
  });

  // Add items to order1
  await prisma.orderItem.create({
    data: {
      order_id: order1.id,
      product_id: products_db[0].id,
      quantity: 2,
      price: products_db[0].price
    }
  });

  await prisma.orderItem.create({
    data: {
      order_id: order1.id,
      product_id: products_db[1].id,
      quantity: 1,
      price: products_db[1].price
    }
  });

  // Create payment for order1
  await prisma.payment.create({
    data: {
      order_id: order1.id,
      amount: order1.total,
      payment_method: 'credit_card',
      transaction_id: 'TXN1001',
      status: 'success'
    }
  });

  // Create sample reviews
  await prisma.review.create({
    data: {
      user_id: customer1.id,
      product_id: products_db[0].id,
      rating: 5,
      comment: 'Great quality and fit! Very comfortable.'
    }
  });

  await prisma.review.create({
    data: {
      user_id: customer2.id,
      product_id: products_db[1].id,
      rating: 4,
      comment: 'Nice jeans, good quality but a bit pricey.'
    }
  });

  await prisma.review.create({
    data: {
      user_id: customer1.id,
      product_id: products_db[2].id,
      rating: 5,
      comment: 'Super cozy hoodie! Perfect for winter.'
    }
  });

  console.log('✅ Database seeded successfully!');
  console.log('👤 Admin user: admin@example.com / admin123');
  console.log('👤 Customer 1: alice@example.com / password123');
  console.log('👤 Customer 2: bob@example.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
