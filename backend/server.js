import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const NamebarEditorForm = ({ onClose }) => {
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Fetch existing categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/categories`);
        setCategories(response.data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        toast.error('Failed to load categories');
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/categories`, {
        name: category,
        subcategories: subcategory ? [subcategory] : []
      });
      toast.success('Category/Subcategory added successfully');
      // Refresh categories after adding
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/categories`);
      setCategories(response.data);
      setCategory('');
      setSubcategory('');
      onClose();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add category/subcategory');
      toast.error(error.response?.data?.message || 'Failed to add category/subcategory');
    }
  };

  const handleCategoryClick = (cat) => {
    setSelectedCategory(selectedCategory === cat.name ? null : cat.name);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content w-3/4 max-w-2xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">Edit Namebar Configuration</h2>

        {/* Display existing categories horizontally */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Existing Categories</h3>
          <div className="flex space-x-4 overflow-x-auto pb-2">
            {categories.length > 0 ? (
              categories.map((cat) => (
                <div key={cat.name} className="relative flex-shrink-0">
                  <button
                    onClick={() => handleCategoryClick(cat)}
                    className="bg-teal-500 text-white px-4 py-2 rounded-md hover:bg-teal-600 transition"
                  >
                    {cat.name}
                  </button>
                  {selectedCategory === cat.name && cat.subcategories.length > 0 && (
                    <div className="absolute z-10 mt-2 w-48 bg-white border border-gray-300 rounded-md shadow-lg">
                      {cat.subcategories.map((sub, index) => (
                        <div
                          key={index}
                          className="px-4 py-2 text-gray-700 hover:bg-gray-100"
                        >
                          {sub}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-600">No categories found.</p>
            )}
          </div>
        </div>

        {/* Form to add new category/subcategory */}
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Enter category name"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Subcategory</label>
            <input
              type="text"
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              placeholder="Enter subcategory name"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
              disabled={!category}
            />
          </div>
          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-teal-500 text-white px-4 py-2 rounded-md hover:bg-teal-600 transition"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NamebarEditorForm;