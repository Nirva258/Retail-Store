const { PrismaClient } = require('../prisma/src/generated/prisma');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  console.log('🧹 Clearing existing data...');
  await prisma.orderItem.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.user.deleteMany();
  console.log('✅ Existing data cleared');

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

  // Create sample products with variants
  const productsData = [
    {
      name: 'Classic White T-Shirt',
      description: '100% cotton, comfortable fit, perfect for everyday wear',
      price: 19.99,
      category: 'Tops',
      image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
      variants: [
        { size: 'S', color: 'White', stock: 20, price: 19.99 },
        { size: 'M', color: 'White', stock: 30, price: 19.99 },
        { size: 'L', color: 'White', stock: 25, price: 19.99 }
      ]
    },
    {
      name: 'Blue Denim Jeans',
      description: 'Classic straight fit denim jeans, durable and stylish',
      price: 79.99,
      category: 'Bottoms',
      image_url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
      variants: [
        { size: '30', color: 'Blue', stock: 15, price: 79.99 },
        { size: '32', color: 'Blue', stock: 20, price: 79.99 },
        { size: '34', color: 'Blue', stock: 18, price: 79.99 }
      ]
    },
    {
      name: 'Black Hoodie',
      description: 'Warm fleece hoodie with kangaroo pocket, perfect for casual wear',
      price: 59.99,
      category: 'Tops',
      image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400',
      variants: [
        { size: 'M', color: 'Black', stock: 15, price: 59.99 },
        { size: 'L', color: 'Black', stock: 20, price: 59.99 },
        { size: 'XL', color: 'Black', stock: 10, price: 59.99 }
      ]
    },
    {
      name: 'Summer Dress',
      description: 'Light and airy summer dress, perfect for warm weather',
      price: 89.99,
      category: 'Dresses',
      image_url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
      variants: [
        { size: 'S', color: 'Floral', stock: 10, price: 89.99 },
        { size: 'M', color: 'Floral', stock: 12, price: 89.99 },
        { size: 'L', color: 'Floral', stock: 8, price: 89.99 }
      ]
    },
    {
      name: 'Running Sneakers',
      description: 'Comfortable running shoes with excellent cushioning',
      price: 129.99,
      category: 'Shoes',
      image_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
      variants: [
        { size: '8', color: 'White', stock: 15, price: 129.99 },
        { size: '9', color: 'White', stock: 20, price: 129.99 },
        { size: '10', color: 'White', stock: 18, price: 129.99 },
        { size: '11', color: 'White', stock: 12, price: 129.99 }
      ]
    },
    {
      name: 'Leather Jacket',
      description: 'Genuine leather jacket, classic style with modern fit',
      price: 199.99,
      category: 'Outerwear',
      image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
      variants: [
        { size: 'M', color: 'Brown', stock: 8, price: 199.99 },
        { size: 'L', color: 'Brown', stock: 10, price: 199.99 },
        { size: 'XL', color: 'Brown', stock: 5, price: 199.99 }
      ]
    },
    {
      name: 'Casual Blouse',
      description: 'Elegant blouse perfect for office or casual occasions',
      price: 49.99,
      category: 'Tops',
      image_url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400',
      variants: [
        { size: 'S', color: 'Navy', stock: 12, price: 49.99 },
        { size: 'M', color: 'Navy', stock: 15, price: 49.99 },
        { size: 'L', color: 'Navy', stock: 10, price: 49.99 }
      ]
    },
    {
      name: 'Wide Leg Trousers',
      description: 'Comfortable wide leg trousers, perfect for any season',
      price: 69.99,
      category: 'Bottoms',
      image_url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400',
      variants: [
        { size: '28', color: 'Beige', stock: 10, price: 69.99 },
        { size: '30', color: 'Beige', stock: 12, price: 69.99 },
        { size: '32', color: 'Beige', stock: 8, price: 69.99 }
      ]
    },
    {
      name: 'Leather Belt',
      description: 'Genuine leather belt, classic and durable',
      price: 39.99,
      category: 'Accessories',
      image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
      variants: [
        { size: '32', color: 'Brown', stock: 15, price: 39.99 },
        { size: '34', color: 'Brown', stock: 18, price: 39.99 },
        { size: '36', color: 'Brown', stock: 12, price: 39.99 }
      ]
    },
    {
      name: 'Sunglasses',
      description: 'Stylish sunglasses with UV protection',
      price: 49.99,
      category: 'Accessories',
      image_url: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400',
      variants: [
        { size: 'One Size', color: 'Black', stock: 15, price: 49.99 },
        { size: 'One Size', color: 'Brown', stock: 12, price: 49.99 }
      ]
    }
  ];

  // Create products with variants
  const createdProducts = [];
  for (const productData of productsData) {
    const { variants, ...productInfo } = productData;
    const product = await prisma.product.create({
      data: {
        ...productInfo,
        variants: {
          create: variants.map(v => ({
            size: v.size,
            color: v.color,
            stock: v.stock,
            price: v.price,
            sku: `${productInfo.name.replace(/\s+/g, '-').toUpperCase()}-${v.size}-${v.color}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
          }))
        }
      },
      include: { variants: true }
    });
    createdProducts.push(product);
  }

  // Create sample orders
  const variant1 = createdProducts[0].variants[0];
  const variant2 = createdProducts[1].variants[0];
  
  const order1 = await prisma.order.create({
    data: {
      user_id: customer1.id,
      total: (variant1.price * 2) + variant2.price,
      status: 'completed',
      order_items: {
        create: [
          {
            variant_id: variant1.id,
            quantity: 2,
            price: variant1.price
          },
          {
            variant_id: variant2.id,
            quantity: 1,
            price: variant2.price
          }
        ]
      }
    }
  });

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
      product_id: createdProducts[0].id,
      rating: 5,
      comment: 'Great quality and fit! Very comfortable.'
    }
  });

  await prisma.review.create({
    data: {
      user_id: customer2.id,
      product_id: createdProducts[1].id,
      rating: 4,
      comment: 'Nice jeans, good quality but a bit pricey.'
    }
  });

  await prisma.review.create({
    data: {
      user_id: customer1.id,
      product_id: createdProducts[2].id,
      rating: 5,
      comment: 'Super cozy hoodie! Perfect for winter.'
    }
  });

  console.log('✅ Database seeded successfully!');
  console.log(`📦 Created ${createdProducts.length} products across all categories`);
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
