const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Cart = require('./models/Cart');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const productsByCategory = {
  Electronics: [
    { name: 'Samsung 55" LED TV', brand: 'Samsung', price: 899.99, image: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&w=800&q=80' },
    { name: 'iPhone 15 Pro Max', brand: 'Apple', price: 1199.99, image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=800&q=80' },
    { name: 'MacBook Pro 14" M3', brand: 'Apple', price: 1999.99, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80' },
    { name: 'Sony WH-1000XM5 Headphones', brand: 'Sony', price: 349.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' },
    { name: 'iPad Air 5th Generation', brand: 'Apple', price: 749.99, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80' },
    { name: 'Fitbit Charge 6', brand: 'Fitbit', price: 159.99, image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=800&q=80' },
    { name: 'Logitech MX Master 3S', brand: 'Logitech', price: 109.99, image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80' },
    { name: 'JBL Flip 6 Speaker', brand: 'JBL', price: 139.99, image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=800&q=80' },
    { name: 'Canon EOS M50 Camera', brand: 'Canon', price: 679.99, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80' },
    { name: 'Dell 27" 4K Monitor', brand: 'Dell', price: 429.99, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80' },
  ],
  Clothing: [
    { name: 'Nike Air Max 270', brand: 'Nike', price: 129.99, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80' },
    { name: "Levi's 501 Original Jeans", brand: "Levi's", price: 79.99, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80' },
    { name: 'The North Face Winter Jacket', brand: 'The North Face', price: 299.99, image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=80' },
    { name: 'Adidas Ultraboost 22', brand: 'Adidas', price: 179.99, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80' },
    { name: 'Puma Running Shorts', brand: 'Puma', price: 34.99, image: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=80' },
    { name: 'Casio Stainless Steel Watch', brand: 'Casio', price: 49.99, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80' },
    { name: 'Uniqlo Cotton T-Shirt', brand: 'Uniqlo', price: 19.99, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80' },
    { name: 'Columbia Hiking Pants', brand: 'Columbia', price: 64.99, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80' },
    { name: 'H&M Casual Hoodie', brand: 'H&M', price: 39.99, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80' },
    { name: 'Under Armour Sports Cap', brand: 'Under Armour', price: 24.99, image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80' },
  ],
  Books: [
    { name: 'Clean Code', brand: 'Prentice Hall', price: 39.99, image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Atomic Habits', brand: 'Avery', price: 24.99, image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80' },
    { name: 'Deep Work', brand: 'Grand Central', price: 21.99, image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80' },
    { name: 'The Pragmatic Programmer', brand: 'Addison-Wesley', price: 44.99, image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80' },
    { name: 'Rich Dad Poor Dad', brand: 'Plata Publishing', price: 18.99, image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80' },
    { name: 'The Psychology of Money', brand: 'Harriman House', price: 22.99, image: 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&w=800&q=80' },
    { name: 'Zero to One', brand: 'Currency', price: 19.49, image: 'https://images.unsplash.com/photo-1515098506762-79e1384e9d8e?auto=format&fit=crop&w=800&q=80' },
    { name: 'The Lean Startup', brand: 'Crown', price: 23.99, image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80' },
    { name: 'Sapiens', brand: 'Harper', price: 26.99, image: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?auto=format&fit=crop&w=800&q=80' },
    { name: 'Thinking, Fast and Slow', brand: 'Farrar', price: 25.99, image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80' },
  ],
  'Home & Kitchen': [
    { name: 'Nespresso Vertuo Coffee Machine', brand: 'Nespresso', price: 199.99, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80' },
    { name: 'Instant Pot Duo 7-in-1', brand: 'Instant Pot', price: 89.99, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80' },
    { name: 'Philips Air Fryer XL', brand: 'Philips', price: 229.99, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Dyson V11 Vacuum Cleaner', brand: 'Dyson', price: 599.99, image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=800&q=80' },
    { name: 'KitchenAid Stand Mixer', brand: 'KitchenAid', price: 449.99, image: 'https://images.unsplash.com/photo-1590794056486-3ea3f0f6f711?auto=format&fit=crop&w=800&q=80' },
    { name: 'IKEA Dining Chair Set', brand: 'IKEA', price: 159.99, image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80' },
    { name: 'Hamilton Beach Toaster', brand: 'Hamilton Beach', price: 49.99, image: 'https://images.unsplash.com/photo-1585515656515-1f8a35ab06dc?auto=format&fit=crop&w=800&q=80' },
    { name: 'T-fal Nonstick Cookware Set', brand: 'T-fal', price: 129.99, image: 'https://images.unsplash.com/photo-1584990347449-a1c1f5769f6f?auto=format&fit=crop&w=800&q=80' },
    { name: 'Panasonic Microwave Oven', brand: 'Panasonic', price: 179.99, image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=800&q=80' },
    { name: 'Sleepwell Queen Mattress', brand: 'Sleepwell', price: 389.99, image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80' },
  ],
  Sports: [
    { name: 'Wilson Basketball', brand: 'Wilson', price: 29.99, image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80' },
    { name: 'Yonex Badminton Racket', brand: 'Yonex', price: 69.99, image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80' },
    { name: 'Kettlebell 12kg', brand: 'Decathlon', price: 45.99, image: 'https://images.unsplash.com/photo-1517964603305-11c0f6f66012?auto=format&fit=crop&w=800&q=80' },
    { name: 'Adidas Football', brand: 'Adidas', price: 34.99, image: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?auto=format&fit=crop&w=800&q=80' },
    { name: 'Nike Training Mat', brand: 'Nike', price: 25.99, image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=800&q=80' },
    { name: 'Skipping Rope Pro', brand: 'Reebok', price: 16.99, image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80' },
    { name: 'Resistance Band Set', brand: 'Bodylastics', price: 32.99, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80' },
    { name: 'Camping Tent 4-Person', brand: 'Coleman', price: 149.99, image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=800&q=80' },
    { name: 'Cycling Helmet', brand: 'Giro', price: 54.99, image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80' },
    { name: 'Adjustable Dumbbell Set', brand: 'Bowflex', price: 299.99, image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80' },
  ],
  Beauty: [
    { name: 'Cerave Hydrating Cleanser', brand: 'Cerave', price: 15.99, image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?auto=format&fit=crop&w=800&q=80' },
    { name: 'The Ordinary Niacinamide Serum', brand: 'The Ordinary', price: 9.99, image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80' },
    { name: 'Maybelline Mascara', brand: 'Maybelline', price: 12.99, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80' },
    { name: 'Nivea Soft Moisturizer', brand: 'Nivea', price: 7.99, image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80' },
    { name: 'LOréal Hair Serum', brand: 'LOréal', price: 13.99, image: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=800&q=80' },
    { name: 'Sunscreen SPF 50', brand: 'Neutrogena', price: 11.49, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80' },
    { name: 'Perfume Gift Set', brand: 'Calvin Klein', price: 59.99, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80' },
    { name: 'Face Mask Pack', brand: 'Innisfree', price: 18.99, image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80' },
    { name: 'Lipstick Matte Collection', brand: 'MAC', price: 42.99, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80' },
    { name: 'Beard Grooming Kit', brand: 'Beardo', price: 29.99, image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=800&q=80' },
  ],
  Toys: [
    { name: 'LEGO Classic Box', brand: 'LEGO', price: 49.99, image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80' },
    { name: 'Remote Control Car', brand: 'Hot Wheels', price: 39.99, image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80' },
    { name: 'Barbie Dreamhouse Doll', brand: 'Mattel', price: 34.99, image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80' },
    { name: 'Rubiks Cube 3x3', brand: 'Rubiks', price: 12.99, image: 'https://images.unsplash.com/photo-1591994843349-f415893b3a6b?auto=format&fit=crop&w=800&q=80' },
    { name: 'Wooden Puzzle Set', brand: 'Melissa & Doug', price: 21.99, image: 'https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9b?auto=format&fit=crop&w=800&q=80' },
    { name: 'Nerf Blaster Elite', brand: 'Nerf', price: 27.99, image: 'https://images.unsplash.com/photo-1619380446840-4f6908f96f70?auto=format&fit=crop&w=800&q=80' },
    { name: 'Kids Building Blocks', brand: 'Mega Bloks', price: 19.99, image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=800&q=80' },
    { name: 'Toy Train Set', brand: 'Brio', price: 44.99, image: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&w=800&q=80' },
    { name: 'Action Figure Bundle', brand: 'Hasbro', price: 31.99, image: 'https://images.unsplash.com/photo-1608889825271-969628ebf6b4?auto=format&fit=crop&w=800&q=80' },
    { name: 'Mini Drone for Kids', brand: 'DJI', price: 89.99, image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80' },
  ],
  Automotive: [
    { name: 'Car Vacuum Cleaner', brand: 'Black+Decker', price: 59.99, image: 'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Portable Tire Inflator', brand: 'Xiaomi', price: 54.99, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80' },
    { name: 'Dash Cam Full HD', brand: '70mai', price: 109.99, image: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=800&q=80' },
    { name: 'Car Seat Cover Set', brand: 'AutoDrive', price: 79.99, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80' },
    { name: 'LED Headlight Bulbs', brand: 'Philips', price: 42.99, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80' },
    { name: 'Steering Wheel Cover', brand: 'Sparco', price: 24.99, image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80' },
    { name: 'Motor Oil 5W-30', brand: 'Castrol', price: 39.99, image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=800&q=80' },
    { name: 'Car Phone Mount', brand: 'Baseus', price: 18.99, image: 'https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&w=800&q=80' },
    { name: 'Jump Starter Power Bank', brand: 'NOCO', price: 99.99, image: 'https://images.unsplash.com/photo-1617814065893-bbe4db3d7b99?auto=format&fit=crop&w=800&q=80' },
    { name: 'All-Weather Floor Mats', brand: 'WeatherTech', price: 129.99, image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80' },
  ],
  Other: [
    { name: 'Samsonite 24" Travel Suitcase', brand: 'Samsonite', price: 189.99, image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=800&q=80' },
    { name: 'Office Desk Organizer', brand: 'Generic', price: 22.99, image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80' },
    { name: 'Noise Reduction Earplugs', brand: 'Loop', price: 19.99, image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80' },
    { name: 'Stainless Water Bottle', brand: 'Hydro Flask', price: 27.99, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80' },
    { name: 'Travel Backpack 30L', brand: 'Osprey', price: 99.99, image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80' },
    { name: 'Wireless Power Bank', brand: 'Anker', price: 49.99, image: 'https://images.unsplash.com/photo-1586953135312-e1d53b2f2d50?auto=format&fit=crop&w=800&q=80' },
    { name: 'Notebook Set Pack', brand: 'Moleskine', price: 17.99, image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80' },
    { name: 'Portable Folding Table', brand: 'Lifetime', price: 74.99, image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80' },
    { name: 'USB-C Hub Adapter', brand: 'UGREEN', price: 29.99, image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80' },
    { name: 'Smart LED Desk Lamp', brand: 'Xiaomi', price: 36.99, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80' },
  ],
};

const sampleProducts = Object.entries(productsByCategory).flatMap(([category, items]) =>
  items.map((item, index) => ({
    name: item.name,
    description: `${item.name} by ${item.brand}. Reliable quality and excellent value for everyday use.`,
    price: item.price,
    category,
    image: item.image,
    stock: 35 + index * 6,
    brand: item.brand,
    rating: Number((4.2 + (index % 4) * 0.2).toFixed(1)),
    numReviews: 90 + index * 23,
  }))
);

const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@shophub.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user123',
    role: 'user',
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'user123',
    role: 'user',
  },
];

const importData = async () => {
  try {
    await Order.deleteMany();
    await Cart.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.create(sampleUsers);
    await Product.create(sampleProducts);

    console.log('\n✅ Data Imported Successfully!\n');
    console.log('=================================');
    console.log('Admin Login:');
    console.log(`  Email:    ${sampleUsers[0].email}`);
    console.log(`  Password: ${sampleUsers[0].password}`);
    console.log('\nUser Login:');
    console.log(`  Email:    ${sampleUsers[1].email}`);
    console.log(`  Password: ${sampleUsers[1].password}`);
    console.log('=================================\n');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Cart.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    console.log('\n🗑️  Data Destroyed!\n');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
