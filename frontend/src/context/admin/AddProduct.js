import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import * as XLSX from 'xlsx';
import 'react-toastify/dist/ReactToastify.css';
import '../../context/admin/styles.css';

const AddProduct = () => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [sidebarTextColor, setSidebarTextColor] = useState(() => localStorage.getItem('sidebarTextColor') || 'teal-500');
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [mrp, setMrp] = useState('');
  const [gst, setGst] = useState('');
  const [quantity, setQuantity] = useState('');
  const [isPaidDelivery, setIsPaidDelivery] = useState(false);
  const [deliveryCharge, setDeliveryCharge] = useState('');
  const [discount, setDiscount] = useState('');
  const [finalPrice, setFinalPrice] = useState(0);
  const [media, setMedia] = useState(null);
  const [mediaPreview, setMediaPreview] = useState(null);
  const [link, setLink] = useState('');
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [uploadedImages, setUploadedImages] = useState([]);

  useEffect(() => {
    const handleStorageChange = () => {
      setSidebarTextColor(localStorage.getItem('sidebarTextColor') || 'teal-500');
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/categories`);
        setCategories(response.data);
      } catch (error) {
        setError('Failed to fetch categories');
        toast.error('Failed to fetch categories');
      }
    };
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/products`);
        setProducts(response.data);
        const images = response.data
          .filter(item => item.media && item.media.startsWith('https://'))
          .map(item => ({ id: item._id, url: item.media }));
        setUploadedImages(images);
      } catch (error) {
        toast.error('Failed to fetch products');
      }
    };
    fetchCategories();
    fetchProducts();
  }, []);

  useEffect(() => {
    if (mrp && gst && discount) {
      const mrpNum = parseFloat(mrp) || 0;
      const gstNum = parseFloat(gst) || 0;
      const discountNum = parseFloat(discount) || 0;
      const basePrice = mrpNum - (mrpNum * discountNum) / 100;
      const gstAmount = (basePrice * gstNum) / 100;
      const totalPrice = basePrice + gstAmount + (isPaidDelivery ? parseFloat(deliveryCharge) || 0 : 0);
      if (totalPrice <= mrpNum) {
        setFinalPrice(totalPrice.toFixed(2));
      } else {
        setError('Final price cannot be greater than MRP');
        setFinalPrice(0);
      }
    } else {
      setFinalPrice(0);
    }
  }, [mrp, gst, discount, isPaidDelivery, deliveryCharge]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm'];
      if (allowedTypes.includes(file.type)) {
        setMedia(file);
        setMediaPreview(URL.createObjectURL(file));
      } else {
        toast.error('Please upload a valid image (JPEG, PNG, WebP) or video (MP4, WebM) file.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (parseFloat(finalPrice) > parseFloat(mrp)) {
      setError('Final price cannot be greater than MRP');
      toast.error('Final price cannot be greater than MRP');
      return;
    }

    const formData = new FormData();
    formData.append('section', 'Offers');
    formData.append('category', category);
    formData.append('subcategory', subcategory);
    formData.append('productName', productName);
    formData.append('description', description);
    formData.append('mrp', mrp);
    formData.append('gst', gst);
    formData.append('quantity', quantity);
    formData.append('isPaidDelivery', isPaidDelivery);
    formData.append('deliveryCharge', isPaidDelivery ? deliveryCharge : 0);
    formData.append('discount', discount);
    formData.append('finalPrice', finalPrice);
    formData.append('link', link);
    if (media) formData.append('media', media);

    try {
      if (editingProduct) {
        await axios.put(`${process.env.REACT_APP_API_URL}/products/${editingProduct._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Product updated successfully');
      } else {
        const response = await axios.post(`${process.env.REACT_APP_API_URL}/products`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setProducts([...products, response.data]);
        if (response.data.media) {
          setUploadedImages([...uploadedImages, { id: response.data._id, url: response.data.media }]);
        }
      }
      resetForm();
      setIsFormOpen(false);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to save product');
      toast.error(error.response?.data?.message || 'Failed to save product');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setCategory(product.category);
    setSubcategory(product.subcategory);
    setProductName(product.productName);
    setDescription(product.description);
    setMrp(product.mrp);
    setGst(product.gst);
    setQuantity(product.quantity);
    setIsPaidDelivery(product.isPaidDelivery);
    setDeliveryCharge(product.deliveryCharge);
    setDiscount(product.discount);
    setFinalPrice(product.finalPrice);
    setLink(product.link);
    setMedia(null);
    setMediaPreview(product.media);
    setIsFormOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`${process.env.REACT_APP_API_URL}/products/${id}`);
        setProducts(products.filter(product => product._id !== id));
        setUploadedImages(uploadedImages.filter(image => image.id !== id));
        toast.success('Product deleted successfully');
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const resetForm = () => {
    setCategory('');
    setSubcategory('');
    setProductName('');
    setDescription('');
    setMrp('');
    setGst('');
    setQuantity('');
    setIsPaidDelivery(false);
    setDeliveryCharge('');
    setDiscount('');
    setFinalPrice(0);
    setMedia(null);
    setMediaPreview(null);
    setLink('');
    setError(null);
    setEditingProduct(null);
  };

  const handleDownloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(products.map(product => ({
      'Product Name': product.productName,
      Category: product.category,
      Subcategory: product.subcategory,
      MRP: product.mrp,
      GST: product.gst,
      Quantity: product.quantity,
      'Final Price': product.finalPrice,
      'Delivery Charge': product.isPaidDelivery ? product.deliveryCharge : 0,
      Discount: product.discount,
      Link: product.link
    })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Products');
    XLSX.writeFile(workbook, 'products.xlsx');
  };

  const filteredProducts = products.filter(product =>
    product.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.subcategory.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar
        isMinimized={isMinimized}
        setIsMinimized={setIsMinimized}
        sidebarTextColor={sidebarTextColor}
  />
      <div
        className={`flex-grow p-6 transition-all duration-300 w-full 
          ${isMinimized ? 'content-shift-collapsed' : 'content-shift-expanded'}`}
      >
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-700">Add Product</h1>
          <button
            onClick={() => setIsFormOpen(true)}
            className={`bg-${sidebarTextColor} text-white p-3 rounded-md hover:bg-${
              sidebarTextColor.replace('-500', '-600') || 'gray-800'
            } focus:outline-none focus:ring-2 focus:ring-${sidebarTextColor} transition duration-200`}
          >
            Add Product
          </button>
        </div>

        {isFormOpen && (
          <div className="modal-overlay">
            <div className="modal-content w-3/4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-semibold mb-6 text-gray-700">
                {editingProduct ? 'Edit Product' : 'Add Product'}
              </h2>
              {error && <p className="text-red-500 mb-4">{error}</p>}
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-700">Product Details</h3>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Category</label>
                    <select
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value);
                        setSubcategory('');
                      }}
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat.name} value={cat.name}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Subcategory</label>
                    <select
                      value={subcategory}
                      onChange={(e) => setSubcategory(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      required
                      disabled={!category}
                    >
                      <option value="">Select Subcategory</option>
                      {category &&
                        categories.find((cat) => cat.name === category)?.subcategories.map((sub) => (
                          <option key={sub} value={sub}>{sub}</option>
                        ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Product Name</label>
                    <input
                      type="text"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="Enter product name"
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Description</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Enter product description"
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      rows="4"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Product Link</label>
                    <input
                      type="url"
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                      placeholder="Enter product link"
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-700">Pricing & Media</h3>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Product MRP (₹)</label>
                    <input
                      type="number"
                      value={mrp}
                      onChange={(e) => setMrp(e.target.value)}
                      placeholder="Enter MRP"
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">GST (%)</label>
                    <input
                      type="number"
                      value={gst}
                      onChange={(e) => setGst(e.target.value)}
                      placeholder="Enter GST percentage"
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Quantity</label>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Enter quantity"
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      min="0"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Paid Delivery</label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={isPaidDelivery}
                        onChange={(e) => setIsPaidDelivery(e.target.checked)}
                        className="mr-2 h-5 w-5 text-teal-500 focus:ring-teal-500"
                      />
                      <span>Enable paid delivery</span>
                    </div>
                  </div>
                  {isPaidDelivery && (
                    <div>
                      <label className="block text-gray-700 mb-2 font-medium">Delivery Charge (₹)</label>
                      <input
                        type="number"
                        value={deliveryCharge}
                        onChange={(e) => setDeliveryCharge(e.target.value)}
                        placeholder="Enter delivery charge"
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Discount on MRP (%)</label>
                    <input
                      type="number"
                      value={discount}
                      onChange={(e) => setDiscount(e.target.value)}
                      placeholder="Enter discount percentage"
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      min="0"
                      max="100"
                      step="0.01"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Final Price (₹)</label>
                    <input
                      type="text"
                      value={finalPrice}
                      readOnly
                      className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Product Media (Image/Video)</label>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                      onChange={handleFileChange}
                      className="w-full p-2 border border-gray-300 rounded-md"
                    />
                    <p className="text-gray-600 text-sm mt-1">
                      Recommended: Images (200x150px, JPEG/PNG/WebP), Videos (1280x720px, MP4/WebM, max 50MB)
                    </p>
                    {mediaPreview && (
                      media?.type.startsWith('image') ? (
                        <img src={mediaPreview} alt="Media Preview" className="preview-image mt-2" />
                      ) : (
                        <video src={mediaPreview} controls className="preview-video mt-2" />
                      )
                    )}
                  </div>
                  <div>
                    <h4 className="text-md font-semibold text-gray-700 mb-2">Uploaded Images</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {uploadedImages.map(image => (
                        <img
                          key={image.id}
                          src={image.url}
                          alt="Uploaded"
                          className="preview-image"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 flex justify-end gap-4 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setIsFormOpen(false);
                    }}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-teal-500 text-white px-4 py-2 rounded-md hover:bg-teal-600 transition"
                  >
                    {editingProduct ? 'Update' : 'Save'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="search-container">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="search-input"
          />
          <button
            onClick={handleDownloadExcel}
            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition ml-2"
          >
            Download Excel
          </button>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Subcategory</th>
                <th>MRP (₹)</th>
                <th>GST (%)</th>
                <th>Quantity</th>
                <th>Final Price (₹)</th>
                <th>Delivery Charge (₹)</th>
                <th>Discount (%)</th>
                <th>Link</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product._id}>
                  <td>{product.productName}</td>
                  <td>{product.category}</td>
                  <td>{product.subcategory}</td>
                  <td>{product.mrp}</td>
                  <td>{product.gst}</td>
                  <td>{product.quantity}</td>
                  <td>{product.finalPrice}</td>
                  <td>{product.isPaidDelivery ? product.deliveryCharge : 0}</td>
                  <td>{product.discount}</td>
                  <td><a href={product.link} target="_blank" rel="noopener noreferrer">Link</a></td>
                  <td>
                    <button
                      onClick={() => handleEdit(product)}
                      className="table-action-btn bg-blue-600 text-white mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="table-action-btn bg-red-600 text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      </div>
    </div>
  );
};

export default AddProduct;