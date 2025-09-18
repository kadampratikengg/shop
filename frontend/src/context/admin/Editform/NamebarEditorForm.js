import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaTrash } from 'react-icons/fa';

const NamebarEditorForm = ({ onClose }) => {
  const [category, setCategory] = useState('');
  const [subcategories, setSubcategories] = useState(['']);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [useExistingCategory, setUseExistingCategory] = useState(false);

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
      const filteredSubcategories = subcategories.filter(sub => sub.trim() !== '');
      await axios.post(`${process.env.REACT_APP_API_URL}/categories`, {
        name: category,
        subcategories: filteredSubcategories
      });
      toast.success('Category/Subcategories added successfully');
      setCategory('');
      setSubcategories(['']);
      setUseExistingCategory(false);
      // Refresh categories
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/categories`);
      setCategories(response.data);
      onClose();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add category/subcategories');
      toast.error(error.response?.data?.message || 'Failed to add category/subcategories');
    }
  };

  const handleSubcategoryChange = (index, value) => {
    const updatedSubcategories = [...subcategories];
    updatedSubcategories[index] = value;
    setSubcategories(updatedSubcategories);
  };

  const addSubcategoryField = () => {
    setSubcategories([...subcategories, '']);
  };

  const removeSubcategoryField = (index) => {
    setSubcategories(subcategories.filter((_, i) => i !== index));
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content w-3/4 max-w-2xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">Edit Namebar Configuration</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Category</label>
            
            {useExistingCategory ? (
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 mt-2"
                required
              >
                <option value="" disabled>Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Enter category name"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500 mt-2"
                required
              />
            )}
          </div>
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Subcategories</label>
            {subcategories.map((sub, index) => (
              <div key={index} className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  value={sub}
                  onChange={(e) => handleSubcategoryChange(index, e.target.value)}
                  placeholder="Enter subcategory name"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                  disabled={!category}
                />
                {subcategories.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSubcategoryField(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrash size={14} />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addSubcategoryField}
              className="text-teal-500 hover:text-teal-700 text-sm"
              disabled={!category}
            >
              Add Another Subcategory
            </button>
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