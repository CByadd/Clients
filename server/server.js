const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb+srv://srinnivassh:srinida2@product.pdeu7.mongodb.net/?retryWrites=true&w=majority&appName=product')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Define product schema and model
const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    images: [String],
    inventory: Number,
    category: String,
    sku: String,
    barcode: String,
    status: String,
    attributes: Object,
    tags: [String],
    dimensions: Object,
    stock_tracking_enabled: Boolean,
    fulfillment_type: String,
    createdAt: Date,
    updatedAt: Date,
  });

const Product = mongoose.model('Product', productSchema);

// Define order schema and model
// const orderSchema = new mongoose.Schema({
//   order_id: String,
//   subtotal: Number,
//   total_amount: Number,
//   products: [String],
//   shipping_address: Object,
//   // Add other fields as per your order data
// });

// const Order = mongoose.model('Order', orderSchema);

// API routes to get product and order data
app.get('/api/products', async (req, res) => {
    try {
      const products = await Product.find();
      console.log('Fetched Products:', products);  // Log the products data
      res.json(products);
    } catch (err) {
      console.error('Error fetching products:', err);
      res.status(500).send(err);
    }
  });

// app.get('/api/orders', async (req, res) => {
//   try {
//     const orders = await Order.find();
//     res.json(orders);
//   } catch (err) {
//     res.status(500).send(err);
//   }
// });

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
