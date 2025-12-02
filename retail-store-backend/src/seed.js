const { PrismaClient } = require('../prisma/src/generated/prisma');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Clear existing data
  console.log('Clearing existing data...');
  await prisma.orderItem.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.user.deleteMany();
  console.log('Existing data cleared');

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

  // Create sample products with variants - fetched from DummyJSON API
  const productsData = [
    {
      name: "Blue & Black Check Shirt",
      description: "The Blue & Black Check Shirt is a stylish and comfortable men's shirt featuring a classic check pattern. Made from high-quality fabric, it's suitable for both casual and semi-formal occasions.",
      price: 29.99,
      category: "Tops",
      image_url: "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/1.webp",
      variants: [
    {
        size: "S",
        color: "Black",
        stock: 15,
      price: 29.99
    },
    {
        size: "M",
        color: "Black",
        stock: 12,
      price: 29.99
    },
    {
        size: "L",
        color: "Black",
        stock: 15,
      price: 29.99
    },
    {
        size: "XL",
        color: "Black",
        stock: 13,
      price: 29.99
    }
      ]
    },
    {
      name: "Gigabyte Aorus Men Tshirt",
      description: "The Gigabyte Aorus Men Tshirt is a cool and casual shirt for gaming enthusiasts. With the Aorus logo and sleek design, it's perfect for expressing your gaming style.",
      price: 24.99,
      category: "Casual",
      image_url: "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 14,
      price: 24.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 13,
      price: 24.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 28,
      price: 24.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 20,
      price: 24.99
    }
      ]
    },
    {
      name: "Man Plaid Shirt",
      description: "The Man Plaid Shirt is a timeless and versatile men's shirt with a classic plaid pattern. Its comfortable fit and casual style make it a wardrobe essential for various occasions.",
      price: 34.99,
      category: "Casual",
      image_url: "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 20,
      price: 34.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 17,
      price: 34.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 10,
      price: 34.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 18,
      price: 34.99
    }
      ]
    },
    {
      name: "Man Short Sleeve Shirt",
      description: "The Man Short Sleeve Shirt is a breezy and stylish option for warm days. With a comfortable fit and short sleeves, it's perfect for a laid-back yet polished look.",
      price: 19.99,
      category: "Tops",
      image_url: "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 12,
      price: 19.99
    },
    {
        size: "M",
        color: "Navy",
      stock: 28,
      price: 19.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 10,
      price: 19.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 26,
      price: 19.99
    }
      ]
    },
    {
      name: "Men Check Shirt",
      description: "The Men Check Shirt is a classic and versatile shirt featuring a stylish check pattern. Suitable for various occasions, it adds a smart and polished touch to your wardrobe.",
      price: 27.99,
      category: "Tops",
      image_url: "https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 19,
      price: 27.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 14,
      price: 27.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 11,
      price: 27.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 21,
      price: 27.99
    }
      ]
    },
    {
      name: "Nike Air Jordan 1 Red And Black",
      description: "The Nike Air Jordan 1 in Red and Black is an iconic basketball sneaker known for its stylish design and high-performance features, making it a favorite among sneaker enthusiasts and athletes.",
      price: 149.99,
      category: "Shoes",
      image_url: "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp",
      variants: [
    {
        size: "S",
        color: "Black",
        stock: 26,
      price: 149.99
    },
    {
        size: "M",
        color: "Black",
        stock: 18,
      price: 149.99
    },
    {
        size: "L",
        color: "Black",
        stock: 16,
      price: 149.99
    },
    {
        size: "XL",
        color: "Black",
        stock: 11,
      price: 149.99
    }
      ]
    },
    {
      name: "Nike Baseball Cleats",
      description: "Nike Baseball Cleats are designed for maximum traction and performance on the baseball field. They provide stability and support for players during games and practices.",
      price: 79.99,
      category: "Shoes",
      image_url: "https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 24,
      price: 79.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 27,
      price: 79.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 10,
      price: 79.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 13,
      price: 79.99
    }
      ]
    },
    {
      name: "Puma Future Rider Trainers",
      description: "The Puma Future Rider Trainers offer a blend of retro style and modern comfort. Perfect for casual wear, these trainers provide a fashionable and comfortable option for everyday use.",
      price: 89.99,
      category: "Shoes",
      image_url: "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
      stock: 28,
      price: 89.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 26,
      price: 89.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 14,
      price: 89.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 25,
      price: 89.99
    }
      ]
    },
    {
      name: "Sports Sneakers Off White & Red",
      description: "The Sports Sneakers in Off White and Red combine style and functionality, making them a fashionable choice for sports enthusiasts. The red and off-white color combination adds a bold and energetic touch.",
      price: 119.99,
      category: "Shoes",
      image_url: "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp",
      variants: [
    {
        size: "8",
        color: "White",
        stock: 13,
      price: 119.99
    },
    {
        size: "9",
        color: "White",
        stock: 11,
      price: 119.99
    },
    {
        size: "10",
        color: "White",
        stock: 25,
      price: 119.99
    },
    {
        size: "11",
        color: "White",
        stock: 24,
      price: 119.99
    }
      ]
    },
    {
      name: "Sports Sneakers Off White Red",
      description: "Another variant of the Sports Sneakers in Off White Red, featuring a unique design. These sneakers offer style and comfort for casual occasions.",
      price: 109.99,
      category: "Shoes",
      image_url: "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/1.webp",
      variants: [
    {
        size: "8",
        color: "White",
      stock: 10,
      price: 109.99
    },
    {
        size: "9",
        color: "White",
        stock: 20,
      price: 109.99
    },
    {
        size: "10",
        color: "White",
        stock: 18,
      price: 109.99
    },
    {
        size: "11",
        color: "White",
      stock: 12,
      price: 109.99
    }
      ]
    },
    {
      name: "Brown Leather Belt Watch",
      description: "The Brown Leather Belt Watch is a stylish timepiece with a classic design. Featuring a genuine leather strap and a sleek dial, it adds a touch of sophistication to your look.",
      price: 89.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp",
      variants: [
    {
        size: "One Size",
        color: "Brown",
        stock: 21,
      price: 89.99
    }
      ]
    },
    {
      name: "Longines Master Collection",
      description: "The Longines Master Collection is an elegant and refined watch known for its precision and craftsmanship. With a timeless design, it's a symbol of luxury and sophistication.",
      price: 1499.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 15,
      price: 1499.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 28,
      price: 1499.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 29,
      price: 1499.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 22,
      price: 1499.99
    }
      ]
    },
    {
      name: "Rolex Cellini Date Black Dial",
      description: "The Rolex Cellini Date with Black Dial is a classic and prestigious watch. With a black dial and date complication, it exudes sophistication and is a symbol of Rolex's heritage.",
      price: 8999.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/1.webp",
      variants: [
    {
        size: "S",
        color: "Black",
        stock: 11,
      price: 8999.99
    },
    {
        size: "M",
        color: "Black",
        stock: 13,
      price: 8999.99
    },
    {
        size: "L",
        color: "Black",
        stock: 11,
      price: 8999.99
    },
    {
        size: "XL",
        color: "Black",
        stock: 21,
      price: 8999.99
    }
      ]
    },
    {
      name: "Rolex Cellini Moonphase",
      description: "The Rolex Cellini Moonphase is a masterpiece of horology, featuring a moon phase complication and exquisite design. It reflects Rolex's commitment to precision and elegance.",
      price: 12999.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 21,
      price: 12999.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 18,
      price: 12999.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 17,
      price: 12999.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 21,
      price: 12999.99
    }
      ]
    },
    {
      name: "Rolex Datejust",
      description: "The Rolex Datejust is an iconic and versatile timepiece with a date window. Known for its timeless design and reliability, it's a symbol of Rolex's watchmaking excellence.",
      price: 10999.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 21,
      price: 10999.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 11,
      price: 10999.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 21,
      price: 10999.99
    },
    {
        size: "XL",
        color: "Navy",
      stock: 18,
      price: 10999.99
    }
      ]
    },
    {
      name: "Rolex Submariner Watch",
      description: "The Rolex Submariner is a legendary dive watch with a rich history. Known for its durability and water resistance, it's a symbol of adventure and exploration.",
      price: 13999.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/1.webp",
      variants: [
    {
        size: "One Size",
        color: "Navy",
        stock: 29,
      price: 13999.99
    }
      ]
    },
    {
      name: "Black Sun Glasses",
      description: "The Black Sun Glasses are a classic and stylish choice, featuring a sleek black frame and tinted lenses. They provide both UV protection and a fashionable look.",
      price: 29.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp",
      variants: [
    {
        size: "S",
        color: "Black",
        stock: 16,
      price: 29.99
    },
    {
        size: "M",
        color: "Black",
        stock: 14,
      price: 29.99
    },
    {
        size: "L",
        color: "Black",
        stock: 13,
      price: 29.99
    },
    {
        size: "XL",
        color: "Black",
        stock: 22,
      price: 29.99
    }
      ]
    },
    {
      name: "Classic Sun Glasses",
      description: "The Classic Sun Glasses offer a timeless design with a neutral frame and UV-protected lenses. These sunglasses are versatile and suitable for various occasions.",
      price: 24.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
      stock: 15,
      price: 24.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 11,
      price: 24.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 21,
      price: 24.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 11,
      price: 24.99
    }
      ]
    },
    {
      name: "Green and Black Glasses",
      description: "The Green and Black Glasses feature a bold combination of green and black colors, adding a touch of vibrancy to your eyewear collection. They are both stylish and eye-catching.",
      price: 34.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/1.webp",
      variants: [
    {
        size: "S",
        color: "Black",
        stock: 21,
      price: 34.99
    },
    {
        size: "M",
        color: "Black",
        stock: 15,
      price: 34.99
    },
    {
        size: "L",
        color: "Black",
        stock: 17,
      price: 34.99
    },
    {
        size: "XL",
        color: "Black",
        stock: 14,
      price: 34.99
    }
      ]
    },
    {
      name: "Party Glasses",
      description: "The Party Glasses are designed to add flair to your party outfit. With unique shapes or colorful frames, they're perfect for adding a playful touch to your look during celebrations.",
      price: 19.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 11,
      price: 19.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 23,
      price: 19.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 20,
      price: 19.99
    },
    {
        size: "XL",
        color: "Navy",
      stock: 28,
      price: 19.99
    }
      ]
    },
    {
      name: "Sunglasses",
      description: "The Sunglasses offer a classic and simple design with a focus on functionality. These sunglasses provide essential UV protection while maintaining a timeless look.",
      price: 22.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/1.webp",
      variants: [
    {
        size: "One Size",
        color: "Navy",
        stock: 28,
      price: 22.99
    }
      ]
    },
    {
      name: "Blue Frock",
      description: "The Blue Frock is a charming and stylish dress for various occasions. With a vibrant blue color and a comfortable design, it adds a touch of elegance to your wardrobe.",
      price: 29.99,
      category: "Tops",
      image_url: "https://cdn.dummyjson.com/product-images/tops/blue-frock/1.webp",
      variants: [
    {
        size: "S",
        color: "Blue",
        stock: 13,
      price: 29.99
    },
    {
        size: "M",
        color: "Blue",
        stock: 27,
      price: 29.99
    },
    {
        size: "L",
        color: "Blue",
        stock: 24,
      price: 29.99
    },
    {
        size: "XL",
        color: "Blue",
        stock: 24,
      price: 29.99
    }
      ]
    },
    {
      name: "Girl Summer Dress",
      description: "The Girl Summer Dress is a cute and breezy dress designed for warm weather. With playful patterns and lightweight fabric, it's perfect for keeping cool and stylish during the summer.",
      price: 19.99,
      category: "Tops",
      image_url: "https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
      stock: 15,
      price: 19.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 18,
      price: 19.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 10,
      price: 19.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 16,
      price: 19.99
    }
      ]
    },
    {
      name: "Gray Dress",
      description: "The Gray Dress is a versatile and chic option for various occasions. With a neutral gray color, it can be dressed up or down, making it a wardrobe staple for any fashion-forward individual.",
      price: 34.99,
      category: "Tops",
      image_url: "https://cdn.dummyjson.com/product-images/tops/gray-dress/1.webp",
      variants: [
    {
        size: "S",
        color: "Gray",
        stock: 21,
      price: 34.99
    },
    {
        size: "M",
        color: "Gray",
        stock: 22,
      price: 34.99
    },
    {
        size: "L",
        color: "Gray",
        stock: 16,
      price: 34.99
    },
    {
        size: "XL",
        color: "Gray",
      stock: 18,
      price: 34.99
    }
      ]
    },
    {
      name: "Short Frock",
      description: "The Short Frock is a playful and trendy dress with a shorter length. Ideal for casual outings or special occasions, it combines style and comfort for a fashionable look.",
      price: 24.99,
      category: "Tops",
      image_url: "https://cdn.dummyjson.com/product-images/tops/short-frock/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 15,
      price: 24.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 22,
      price: 24.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 24,
      price: 24.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 29,
      price: 24.99
    }
      ]
    },
    {
      name: "Tartan Dress",
      description: "The Tartan Dress features a classic tartan pattern, bringing a timeless and sophisticated touch to your wardrobe. Perfect for fall and winter, it adds a hint of traditional charm.",
      price: 39.99,
      category: "Tops",
      image_url: "https://cdn.dummyjson.com/product-images/tops/tartan-dress/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 19,
      price: 39.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 10,
      price: 39.99
    },
    {
        size: "L",
        color: "Navy",
      stock: 15,
      price: 39.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 11,
      price: 39.99
    }
      ]
    },
    {
      name: "Blue Women's Handbag",
      description: "The Blue Women's Handbag is a stylish and spacious accessory for everyday use. With a vibrant blue color and multiple compartments, it combines fashion and functionality.",
      price: 49.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-bags/blue-women's-handbag/1.webp",
      variants: [
    {
        size: "One Size",
        color: "Blue",
        stock: 18,
      price: 49.99
    }
      ]
    },
    {
      name: "Heshe Women's Leather Bag",
      description: "The Heshe Women's Leather Bag is a luxurious and high-quality leather bag for the sophisticated woman. With a timeless design and durable craftsmanship, it's a versatile accessory.",
      price: 129.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/1.webp",
      variants: [
    {
        size: "One Size",
        color: "Navy",
        stock: 16,
      price: 129.99
    }
      ]
    },
    {
      name: "Prada Women Bag",
      description: "The Prada Women Bag is an iconic designer bag that exudes elegance and luxury. Crafted with precision and featuring the Prada logo, it's a statement piece for fashion enthusiasts.",
      price: 599.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/1.webp",
      variants: [
    {
        size: "One Size",
        color: "Navy",
        stock: 18,
      price: 599.99
    }
      ]
    },
    {
      name: "White Faux Leather Backpack",
      description: "The White Faux Leather Backpack is a trendy and practical backpack for the modern woman. With a sleek white design and ample storage space, it's perfect for both casual and on-the-go styles.",
      price: 39.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/1.webp",
      variants: [
    {
        size: "S",
        color: "White",
        stock: 11,
      price: 39.99
    },
    {
        size: "M",
        color: "White",
        stock: 28,
      price: 39.99
    },
    {
        size: "L",
        color: "White",
        stock: 12,
      price: 39.99
    },
    {
        size: "XL",
        color: "White",
        stock: 11,
      price: 39.99
    }
      ]
    },
    {
      name: "Women Handbag Black",
      description: "The Women Handbag in Black is a classic and versatile accessory that complements various outfits. With a timeless black color and functional design, it's a must-have in every woman's wardrobe.",
      price: 59.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/1.webp",
      variants: [
    {
        size: "One Size",
        color: "Black",
        stock: 15,
      price: 59.99
    }
      ]
    },
    {
      name: "Black Women's Gown",
      description: "The Black Women's Gown is an elegant and timeless evening gown. With a sleek black design, it's perfect for formal events and special occasions, exuding sophistication and style.",
      price: 129.99,
      category: "Formal-Wear",
      image_url: "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/1.webp",
      variants: [
    {
        size: "S",
        color: "Black",
        stock: 27,
      price: 129.99
    },
    {
        size: "M",
        color: "Black",
        stock: 14,
      price: 129.99
    },
    {
        size: "L",
        color: "Black",
        stock: 26,
      price: 129.99
    },
    {
        size: "XL",
        color: "Black",
        stock: 20,
      price: 129.99
    }
      ]
    },
    {
      name: "Corset Leather With Skirt",
      description: "The Corset Leather With Skirt is a bold and edgy ensemble that combines a stylish corset with a matching skirt. Ideal for fashion-forward individuals, it makes a statement at any event.",
      price: 89.99,
      category: "Dresses",
      image_url: "https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 29,
      price: 89.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 26,
      price: 89.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 29,
      price: 89.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 18,
      price: 89.99
    }
      ]
    },
    {
      name: "Corset With Black Skirt",
      description: "The Corset With Black Skirt is a chic and versatile outfit that pairs a fashionable corset with a classic black skirt. It offers a trendy and coordinated look for various occasions.",
      price: 79.99,
      category: "Dresses",
      image_url: "https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/1.webp",
      variants: [
    {
        size: "S",
        color: "Black",
        stock: 10,
      price: 79.99
    },
    {
        size: "M",
        color: "Black",
        stock: 29,
      price: 79.99
    },
    {
        size: "L",
        color: "Black",
        stock: 26,
      price: 79.99
    },
    {
        size: "XL",
        color: "Black",
        stock: 10,
      price: 79.99
    }
      ]
    },
    {
      name: "Dress Pea",
      description: "The Dress Pea is a stylish and comfortable dress with a pea pattern. Perfect for casual outings, it adds a playful and fun element to your wardrobe, making it a great choice for day-to-day wear.",
      price: 49.99,
      category: "Dresses",
      image_url: "https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 11,
      price: 49.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 17,
      price: 49.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 29,
      price: 49.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 24,
      price: 49.99
    }
      ]
    },
    {
      name: "Marni Red & Black Suit",
      description: "The Marni Red & Black Suit is a sophisticated and fashion-forward suit ensemble. With a combination of red and black tones, it showcases a modern design for a bold and confident look.",
      price: 179.99,
      category: "Formal-Wear",
      image_url: "https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/1.webp",
      variants: [
    {
        size: "S",
        color: "Black",
        stock: 28,
      price: 179.99
    },
    {
        size: "M",
        color: "Black",
      stock: 22,
      price: 179.99
    },
    {
        size: "L",
        color: "Black",
        stock: 23,
      price: 179.99
    },
    {
        size: "XL",
        color: "Black",
        stock: 24,
      price: 179.99
    }
      ]
    },
    {
      name: "Green Crystal Earring",
      description: "The Green Crystal Earring is a dazzling accessory that features a vibrant green crystal. With a classic design, it adds a touch of elegance to your ensemble, perfect for formal or special occasions.",
      price: 29.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-jewellery/green-crystal-earring/1.webp",
      variants: [
    {
        size: "S",
        color: "Green",
        stock: 27,
      price: 29.99
    },
    {
        size: "M",
        color: "Green",
        stock: 10,
      price: 29.99
    },
    {
        size: "L",
        color: "Green",
        stock: 11,
      price: 29.99
    },
    {
        size: "XL",
        color: "Green",
        stock: 29,
      price: 29.99
    }
      ]
    },
    {
      name: "Green Oval Earring",
      description: "The Green Oval Earring is a stylish and versatile accessory with a unique oval shape. Whether for casual or dressy occasions, its green hue and contemporary design make it a standout piece.",
      price: 24.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-jewellery/green-oval-earring/1.webp",
      variants: [
    {
        size: "S",
        color: "Green",
      stock: 20,
      price: 24.99
    },
    {
        size: "M",
        color: "Green",
        stock: 24,
      price: 24.99
    },
    {
        size: "L",
        color: "Green",
        stock: 19,
      price: 24.99
    },
    {
        size: "XL",
        color: "Green",
      stock: 15,
      price: 24.99
    }
      ]
    },
    {
      name: "Tropical Earring",
      description: "The Tropical Earring is a fun and playful accessory inspired by tropical elements. Featuring vibrant colors and a lively design, it's perfect for adding a touch of summer to your look.",
      price: 19.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-jewellery/tropical-earring/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 10,
      price: 19.99
    },
    {
        size: "M",
        color: "Navy",
      stock: 22,
      price: 19.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 23,
      price: 19.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 21,
      price: 19.99
    }
      ]
    },
    {
      name: "Black & Brown Slipper",
      description: "The Black & Brown Slipper is a comfortable and stylish choice for casual wear. Featuring a blend of black and brown colors, it adds a touch of sophistication to your relaxation.",
      price: 19.99,
      category: "Shoes",
      image_url: "https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/1.webp",
      variants: [
    {
        size: "S",
        color: "Black",
        stock: 18,
      price: 19.99
    },
    {
        size: "M",
        color: "Black",
        stock: 18,
      price: 19.99
    },
    {
        size: "L",
        color: "Black",
      stock: 14,
      price: 19.99
    },
    {
        size: "XL",
        color: "Black",
        stock: 15,
      price: 19.99
    }
      ]
    },
    {
      name: "Calvin Klein Heel Shoes",
      description: "Calvin Klein Heel Shoes are elegant and sophisticated, designed for formal occasions. With a classic design and high-quality materials, they complement your stylish ensemble.",
      price: 79.99,
      category: "Shoes",
      image_url: "https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/1.webp",
      variants: [
    {
        size: "8",
        color: "Navy",
        stock: 24,
      price: 79.99
    },
    {
        size: "9",
        color: "Navy",
        stock: 27,
      price: 79.99
    },
    {
        size: "10",
        color: "Navy",
        stock: 20,
      price: 79.99
    },
    {
        size: "11",
        color: "Navy",
        stock: 16,
      price: 79.99
    }
      ]
    },
    {
      name: "Golden Shoes Woman",
      description: "The Golden Shoes for Women are a glamorous choice for special occasions. Featuring a golden hue and stylish design, they add a touch of luxury to your outfit.",
      price: 49.99,
      category: "Shoes",
      image_url: "https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/1.webp",
      variants: [
    {
        size: "8",
        color: "Navy",
        stock: 19,
      price: 49.99
    },
    {
        size: "9",
        color: "Navy",
      stock: 25,
      price: 49.99
    },
    {
        size: "10",
        color: "Navy",
        stock: 23,
      price: 49.99
    },
    {
        size: "11",
        color: "Navy",
        stock: 20,
      price: 49.99
    }
      ]
    },
    {
      name: "Pampi Shoes",
      description: "Pampi Shoes offer a blend of comfort and style for everyday use. With a versatile design, they are suitable for various casual occasions, providing a trendy and relaxed look.",
      price: 29.99,
      category: "Shoes",
      image_url: "https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/1.webp",
      variants: [
    {
        size: "8",
        color: "Navy",
        stock: 28,
      price: 29.99
    },
    {
        size: "9",
        color: "Navy",
        stock: 26,
      price: 29.99
    },
    {
        size: "10",
        color: "Navy",
        stock: 20,
      price: 29.99
    },
    {
        size: "11",
        color: "Navy",
        stock: 23,
      price: 29.99
    }
      ]
    },
    {
      name: "Red Shoes",
      description: "The Red Shoes make a bold statement with their vibrant red color. Whether for a party or a casual outing, these shoes add a pop of color and style to your wardrobe.",
      price: 34.99,
      category: "Shoes",
      image_url: "https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/1.webp",
      variants: [
    {
        size: "8",
        color: "Red",
        stock: 16,
      price: 34.99
    },
    {
        size: "9",
        color: "Red",
        stock: 10,
      price: 34.99
    },
    {
        size: "10",
        color: "Red",
        stock: 13,
      price: 34.99
    },
    {
        size: "11",
        color: "Red",
        stock: 27,
      price: 34.99
    }
      ]
    },
    {
      name: "IWC Ingenieur Automatic Steel",
      description: "The IWC Ingenieur Automatic Steel watch is a durable and sophisticated timepiece. With a stainless steel case and automatic movement, it combines precision and style for watch enthusiasts.",
      price: 4999.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-watches/iwc-ingenieur-automatic-steel/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 26,
      price: 4999.99
    },
    {
        size: "M",
        color: "Navy",
        stock: 12,
      price: 4999.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 27,
      price: 4999.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 18,
      price: 4999.99
    }
      ]
    },
    {
      name: "Rolex Datejust Women",
      description: "The Rolex Datejust Women's watch is an iconic timepiece designed for women. With a timeless design and a date complication, it offers both elegance and functionality.",
      price: 10999.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-watches/rolex-datejust-women/1.webp",
      variants: [
    {
        size: "S",
        color: "Navy",
        stock: 24,
      price: 10999.99
    },
    {
        size: "M",
        color: "Navy",
      stock: 28,
      price: 10999.99
    },
    {
        size: "L",
        color: "Navy",
        stock: 14,
      price: 10999.99
    },
    {
        size: "XL",
        color: "Navy",
        stock: 12,
      price: 10999.99
    }
      ]
    },
    {
      name: "Watch Gold for Women",
      description: "The Gold Women's Watch is a stunning accessory that combines luxury and style. Featuring a gold-plated case and a chic design, it adds a touch of glamour to any outfit.",
      price: 799.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-watches/watch-gold-for-women/1.webp",
      variants: [
    {
        size: "One Size",
        color: "Navy",
        stock: 15,
      price: 799.99
    }
      ]
    },
    {
      name: "Women's Wrist Watch",
      description: "The Women's Wrist Watch is a versatile and fashionable timepiece for everyday wear. With a comfortable strap and a simple yet elegant design, it complements various styles.",
      price: 129.99,
      category: "Accessories",
      image_url: "https://cdn.dummyjson.com/product-images/womens-watches/women's-wrist-watch/1.webp",
      variants: [
    {
        size: "One Size",
        color: "Navy",
        stock: 21,
      price: 129.99
    }
      ]
    },
    // Additional products: Sweatshirts, T-shirts, Pants, Sportswear
    {
      name: "Classic Gray Sweatshirt",
      description: "Comfortable cotton-blend sweatshirt, perfect for casual wear and lounging",
      price: 39.99,
      category: "Casual",
      image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
      variants: [
        { size: "S", color: "Gray", stock: 20, price: 39.99 },
        { size: "M", color: "Gray", stock: 25, price: 39.99 },
        { size: "L", color: "Gray", stock: 18, price: 39.99 },
        { size: "XL", color: "Gray", stock: 15, price: 39.99 }
      ]
    },
    {
      name: "White Basic T-Shirt",
      description: "Classic white cotton t-shirt, essential wardrobe staple",
      price: 19.99,
      category: "Casual",
      image_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
      variants: [
        { size: "S", color: "White", stock: 30, price: 19.99 },
        { size: "M", color: "White", stock: 35, price: 19.99 },
        { size: "L", color: "White", stock: 28, price: 19.99 },
        { size: "XL", color: "White", stock: 25, price: 19.99 }
      ]
    },
    {
      name: "Classic Blue Jeans",
      description: "Timeless blue denim jeans with straight fit, durable and comfortable",
      price: 69.99,
      category: "Casual",
      image_url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop",
      variants: [
        { size: "28", color: "Blue", stock: 15, price: 69.99 },
        { size: "30", color: "Blue", stock: 20, price: 69.99 },
        { size: "32", color: "Blue", stock: 18, price: 69.99 },
        { size: "34", color: "Blue", stock: 16, price: 69.99 }
      ]
    },
    {
      name: "Sports Jacket",
      description: "Lightweight sports jacket with breathable fabric, perfect for running and training",
      price: 79.99,
      category: "Outerwear",
      image_url: "https://img01.aws.kooomo-cloud.com/upload/umbro-italia/images/RAP00689_WHN_01_medium.webp?v=1715696190?v=401",
      variants: [
        { size: "S", color: "Black", stock: 10, price: 79.99 },
        { size: "M", color: "Black", stock: 12, price: 79.99 },
        { size: "L", color: "Black", stock: 11, price: 79.99 },
        { size: "XL", color: "Black", stock: 9, price: 79.99 }
      ]
    },
    {
      name: "Classic White T-Shirt",
      description: "100% cotton, comfortable fit, perfect for everyday wear",
      price: 19.99,
      category: "Casual",
      image_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
      variants: [
        { size: "S", color: "White", stock: 20, price: 19.99 },
        { size: "M", color: "White", stock: 30, price: 19.99 },
        { size: "L", color: "White", stock: 25, price: 19.99 }
      ]
    },
    {
      name: "Blue Denim Jeans",
      description: "Classic straight fit denim jeans, durable and stylish",
      price: 79.99,
      category: "Casual",
      image_url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop",
      variants: [
        { size: "30", color: "Blue", stock: 15, price: 79.99 },
        { size: "32", color: "Blue", stock: 20, price: 79.99 },
        { size: "34", color: "Blue", stock: 18, price: 79.99 }
      ]
    },
    {
      name: "Black Hoodie",
      description: "Warm fleece hoodie with kangaroo pocket, perfect for casual wear",
      price: 59.99,
      category: "Casual",
      image_url: "https://www.shutterstock.com/image-photo/template-black-oversized-hoodie-unfolded-600nw-2489688971.jpg",
      variants: [
        { size: "M", color: "Black", stock: 15, price: 59.99 },
        { size: "L", color: "Black", stock: 20, price: 59.99 },
        { size: "XL", color: "Black", stock: 10, price: 59.99 }
      ]
    },
    {
      name: "Summer Dress",
      description: "Light and airy summer dress, perfect for warm weather",
      price: 89.99,
      category: "Dresses",
      image_url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
      variants: [
        { size: "S", color: "Floral", stock: 10, price: 89.99 },
        { size: "M", color: "Floral", stock: 12, price: 89.99 },
        { size: "L", color: "Floral", stock: 8, price: 89.99 }
      ]
    },
    {
      name: "Running Sneakers",
      description: "Comfortable running shoes with excellent cushioning",
      price: 129.99,
      category: "Shoes",
      image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop",
      variants: [
        { size: "8", color: "White", stock: 15, price: 129.99 },
        { size: "9", color: "White", stock: 20, price: 129.99 },
        { size: "10", color: "White", stock: 18, price: 129.99 },
        { size: "11", color: "White", stock: 12, price: 129.99 }
      ]
    },
    {
      name: "Leather Jacket",
      description: "Genuine leather jacket, classic style with modern fit",
      price: 199.99,
      category: "Outerwear",
      image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
      variants: [
        { size: "M", color: "Brown", stock: 8, price: 199.99 },
        { size: "L", color: "Brown", stock: 10, price: 199.99 },
        { size: "XL", color: "Brown", stock: 5, price: 199.99 }
      ]
    },
    {
      name: "Casual Blouse",
      description: "Elegant blouse perfect for office or casual occasions",
      price: 49.99,
      category: "Tops",
      image_url: "https://imagescdn.simons.ca/images/15258-222238-33-A1_3/flowy-tunic-blouse.jpg?__=8",
      variants: [
        { size: "S", color: "Navy", stock: 12, price: 49.99 },
        { size: "M", color: "Navy", stock: 15, price: 49.99 },
        { size: "L", color: "Navy", stock: 10, price: 49.99 }
      ]
    },
    {
      name: "Wide Leg Trousers",
      description: "Comfortable wide leg trousers, perfect for any season",
      price: 69.99,
      category: "Bottoms",
      image_url: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
      variants: [
        { size: "28", color: "Beige", stock: 10, price: 69.99 },
        { size: "30", color: "Beige", stock: 12, price: 69.99 },
        { size: "32", color: "Beige", stock: 8, price: 69.99 }
      ]
    },
    {
      name: "Leather Belt",
      description: "Genuine leather belt, classic and durable",
      price: 39.99,
      category: "Accessories",
      image_url: "https://i.pinimg.com/originals/39/44/18/39441815722f96351f04e784a1dbe80d.jpg",
      variants: [
        { size: "32", color: "Brown", stock: 15, price: 39.99 },
        { size: "34", color: "Brown", stock: 18, price: 39.99 },
        { size: "36", color: "Brown", stock: 12, price: 39.99 }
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

  console.log('Database seeded successfully!');
  console.log(`Created ${createdProducts.length} products across all categories`);
  console.log('Admin user: admin@example.com / admin123');
  console.log('Customer 1: alice@example.com / password123');
  console.log('Customer 2: bob@example.com / password123');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });