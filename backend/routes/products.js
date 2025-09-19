const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// Schema for Products
const productSchema = new mongoose.Schema({
  section: { type: String, required: true },
  category: { type: String, required: true },
  subcategory: { type: String, default: '' },
  productName: { type: String, required: true },
  description: { type: String, required: true },
  mrp: { type: Number, required: true },
  gst: { type: Number, required: true },
  quantity: { type: Number, required: true },
  isPaidDelivery: { type: Boolean, default: false },
  deliveryCharge: { type: Number, default: 0 },
  discount: { type: Number, required: true },
  finalPrice: { type: Number, required: true },
  link: { type: String, required: true },
  media: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Model
const Product = mongoose.model('Product', productSchema);

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'Uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'), false);
    }
  },
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

// Create product
router.post('/', upload.single('media'), async (req, res) => {
  try {
    const {
      section, category, subcategory, productName, description,
      mrp, gst, quantity, isPaidDelivery, deliveryCharge, discount, finalPrice
    } = req.body;

    if (!section || !category || !productName || !description || !mrp || !gst || !quantity || !discount || !finalPrice) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    // Generate slug from product name
    const slug = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    // Generate product link with category and subcategory
    let productLink;
    if (category && subcategory) {
      const categorySlug = category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const subcategorySlug = subcategory.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      productLink = `${process.env.REACT_APP_API_URL}/category/${categorySlug}/${subcategorySlug}/${slug}-${Date.now()}`;
    } else {
      productLink = `${process.env.REACT_APP_API_URL}/product/${slug}-${Date.now()}`;
    }

    const productData = {
      section,
      category,
      subcategory: subcategory || '',
      productName,
      description,
      mrp: parseFloat(mrp),
      gst: parseFloat(gst),
      quantity: parseInt(quantity),
      isPaidDelivery: isPaidDelivery === 'true',
      deliveryCharge: parseFloat(deliveryCharge) || 0,
      discount: parseFloat(discount),
      finalPrice: parseFloat(finalPrice),
      link: productLink,
      media: req.file ? `/Uploads/${req.file.filename}` : undefined,
      updatedAt: Date.now()
    };

    const product = new Product(productData);
    await product.save();
    res.status(200).json(product);
  } catch (error) {
    console.error('Error saving product:', error);
    res.status(500).json({ error: 'Failed to save product' });
  }
});

// Read all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Update product
router.put('/:id', upload.single('media'), async (req, res) => {
  try {
    const {
      section, category, subcategory, productName, description,
      mrp, gst, quantity, isPaidDelivery, deliveryCharge, discount, finalPrice
    } = req.body;

    const existingProduct = await Product.findById(req.params.id);
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Generate new link if productName, category, or subcategory changes
    let productLink = existingProduct.link;
    if (productName !== existingProduct.productName || category !== existingProduct.category || subcategory !== existingProduct.subcategory) {
      const slug = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      if (category && subcategory) {
        const categorySlug = category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const subcategorySlug = subcategory.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        productLink = `${process.env.REACT_APP_API_URL}/category/${categorySlug}/${subcategorySlug}/${slug}-${Date.now()}`;
      } else {
        productLink = `${process.env.REACT_APP_API_URL}/product/${slug}-${Date.now()}`;
      }
    }

    const productData = {
      section,
      category,
      subcategory: subcategory || '',
      productName,
      description,
      mrp: parseFloat(mrp),
      gst: parseFloat(gst),
      quantity: parseInt(quantity),
      isPaidDelivery: isPaidDelivery === 'true',
      deliveryCharge: parseFloat(deliveryCharge) || 0,
      discount: parseFloat(discount),
      finalPrice: parseFloat(finalPrice),
      link: productLink,
      media: req.file ? `/Uploads/${req.file.filename}` : existingProduct.media,
      updatedAt: Date.now()
    };

    const product = await Product.findByIdAndUpdate(req.params.id, productData, { new: true });
    res.status(200).json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

module.exports = router;