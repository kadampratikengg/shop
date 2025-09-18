const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

// Schema for Categories
const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  subcategories: [{ type: String }],
  updatedAt: { type: Date, default: Date.now }
});

// Model
const Category = mongoose.model('Category', categorySchema);

// Create or Update category
router.post('/', async (req, res) => {
  try {
    const { name, subcategories } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Category name is required' });
    }

    const existingCategory = await Category.findOne({ name });
    let updatedSubcategories = existingCategory ? [...existingCategory.subcategories] : [];
    if (subcategories && subcategories.length > 0) {
      updatedSubcategories = [...new Set([...updatedSubcategories, ...subcategories])]; // Append unique subcategories
    }

    const categoryData = {
      name,
      subcategories: updatedSubcategories,
      updatedAt: Date.now()
    };

    const category = await Category.findOneAndUpdate(
      { name },
      categoryData,
      { new: true, upsert: true }
    );

    res.status(200).json({ message: 'Category/Subcategory added successfully', category });
  } catch (error) {
    console.error('Error saving category:', error);
    res.status(500).json({ error: 'Failed to save category' });
  }
});

// Read all categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Read single category
router.get('/:name', async (req, res) => {
  try {
    const category = await Category.findOne({ name: req.params.name });
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }
    res.status(200).json(category);
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({ error: 'Failed to fetch category' });
  }
});

// Update category
router.put('/:name', async (req, res) => {
  try {
    const { name, subcategories } = req.body;
    const existingCategory = await Category.findOne({ name: req.params.name });
    if (!existingCategory) {
      return res.status(404).json({ error: 'Category not found' });
    }

    let updatedSubcategories = [...existingCategory.subcategories];
    if (subcategories && subcategories.length > 0) {
      updatedSubcategories = [...new Set([...updatedSubcategories, ...subcategories])]; // Append unique subcategories
    }

    const category = await Category.findOneAndUpdate(
      { name: req.params.name },
      { name, subcategories: updatedSubcategories, updatedAt: Date.now() },
      { new: true }
    );
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }
    res.status(200).json({ message: 'Category updated successfully', category });
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ error: 'Failed to update category' });
  }
});

// Delete category
router.delete('/:name', async (req, res) => {
  try {
    const category = await Category.findOneAndDelete({ name: req.params.name });
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }
    res.status(200).json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

module.exports = router;