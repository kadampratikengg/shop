import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import '../../context/admin/styles.css';
import PageEditorModal from './PageEditorModal';
import NavbarEditorForm from './Editform/NavbarEditorForm';
import FooterEditorForm from './Editform/FooterEditorForm';
import NamebarEditorForm from './Editform/NamebarEditorForm.js';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaEdit, FaTrash } from 'react-icons/fa';

const ManagePages = () => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [sidebarTextColor, setSidebarTextColor] = useState(
    () => localStorage.getItem('sidebarTextColor') || 'teal-500'
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNavbarFormOpen, setIsNavbarFormOpen] = useState(false);
  const [isFooterFormOpen, setIsFooterFormOpen] = useState(false);
  const [isNamebarFormOpen, setIsNamebarFormOpen] = useState(false);
  const [isLinkFormOpen, setIsLinkFormOpen] = useState(false);
  const [isEditCategoryModalOpen, setIsEditCategoryModalOpen] = useState(false);
  const [selectedPage, setSelectedPage] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [editCategoryName, setEditCategoryName] = useState('');
  const [editSubcategories, setEditSubcategories] = useState([]);
  const [link, setLink] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState(null);
  const [sectionLinks, setSectionLinks] = useState({
    'Special Deals': [],
    'Top Deals': [],
    'Top Products': [],
  });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const handleStorageChange = () => {
      setSidebarTextColor(
        localStorage.getItem('sidebarTextColor') || 'teal-500'
      );
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    const fetchLinks = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/links`);
        const links = response.data.reduce((acc, link) => {
          acc[link.section] = acc[link.section] || [];
          acc[link.section].push(link);
          return acc;
        }, {
          'Special Deals': [],
          'Top Deals': [],
          'Top Products': [],
        });
        setSectionLinks(links);
      } catch (error) {
        console.error('Failed to fetch links:', error);
      }
    };
    fetchLinks();
  }, []);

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

  const navigation = [
    { name: 'Navbar', path: '/admin/pages/navbar' },
    { name: 'Footer', path: '/admin/pages/footer' },
    { name: 'Namebar', path: '/admin/pages/namebar' },
  ];

  const specialSections = [
    { name: 'Special Deals', path: '/admin/pages/special-deals' },
    { name: 'Top Deals', path: '/admin/pages/top-deals' },
    { name: 'Top Products', path: '/admin/pages/top-products' },
  ];

  const pages = [
    { name: 'About Us', path: '/admin/pages/about' },
    { name: 'Contact', path: '/admin/pages/contact' },
    { name: 'Careers', path: '/admin/pages/careers' },
    { name: 'Terms & Conditions', path: '/admin/pages/terms' },
    { name: 'Customer Service', path: '/admin/pages/customer-service' },
    { name: 'FAQ', path: '/admin/pages/faq' },
    { name: 'Returns', path: '/admin/pages/returns' },
    { name: 'Shipping', path: '/admin/pages/shipping' },
    { name: 'Support', path: '/admin/pages/support' },
  ];

  const handleCardClick = (item) => {
    if (item.name === 'Navbar') {
      setIsNavbarFormOpen(true);
    } else if (item.name === 'Footer') {
      setIsFooterFormOpen(true);
    } else if (item.name === 'Namebar') {
      setIsNamebarFormOpen(true);
    } else if (specialSections.some(section => section.name === item.name)) {
      setSelectedSection(item);
      setIsLinkFormOpen(true);
    } else {
      setSelectedPage(item);
      setIsModalOpen(true);
    }
  };

  const handleLinkSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/links`, {
        section: selectedSection.name,
        link,
        startDate,
        endDate
      });
      toast.success('Link added successfully');
      setSectionLinks(prev => ({
        ...prev,
        [selectedSection.name]: [...(prev[selectedSection.name] || []), response.data]
      }));
      setIsLinkFormOpen(false);
      setLink('');
      setStartDate('');
      setEndDate('');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add link');
      toast.error(error.response?.data?.message || 'Failed to add link');
    }
  };

  const handleCategoryClick = (cat) => {
    setSelectedCategory(selectedCategory === cat.name ? null : cat.name);
  };

  const handleEditCategory = (cat) => {
    setSelectedCategory(cat.name);
    setEditCategoryName(cat.name);
    setEditSubcategories([...cat.subcategories]);
    setIsEditCategoryModalOpen(true);
  };

  const handleDeleteCategory = async (catName) => {
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/categories/${catName}`);
      toast.success('Category deleted successfully');
      setCategories(categories.filter(cat => cat.name !== catName));
      setSelectedCategory(null);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete category');
    }
  };

  const handleDeleteSubcategory = async (catName, subIndex) => {
    try {
      const category = categories.find(cat => cat.name === catName);
      const updatedSubcategories = category.subcategories.filter((_, index) => index !== subIndex);
      await axios.put(`${process.env.REACT_APP_API_URL}/categories/${catName}`, {
        name: catName,
        subcategories: updatedSubcategories
      });
      toast.success('Subcategory deleted successfully');
      setCategories(categories.map(cat => cat.name === catName ? { ...cat, subcategories: updatedSubcategories } : cat));
    } catch (error) {
      toast.error('Failed to delete subcategory');
    }
  };

  const handleEditCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`${process.env.REACT_APP_API_URL}/categories/${selectedCategory}`, {
        name: editCategoryName,
        subcategories: editSubcategories
      });
      toast.success('Category updated successfully');
      setCategories(categories.map(cat => cat.name === selectedCategory ? response.data.category : cat));
      setIsEditCategoryModalOpen(false);
      setSelectedCategory(null);
      setEditCategoryName('');
      setEditSubcategories([]);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update category');
    }
  };

  return (
    <div className='flex min-h-screen bg-gray-100'>
      <Sidebar
        isMinimized={isMinimized}
        setIsMinimized={setIsMinimized}
        sidebarTextColor={sidebarTextColor}
      />
      <div
        className={`flex-grow p-6 transition-all duration-300 w-full 
          ${isMinimized ? 'content-shift-collapsed' : 'content-shift-expanded'}`}
      >
        <h1 className='text-2xl font-bold text-gray-700 mb-6'>Manage Pages</h1>

        <h2 className='text-xl font-semibold mb-4 text-gray-700'>Navigation</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-4'>
          {navigation.map((nav) => (
            <div
              key={nav.name}
              className={`bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-200 border-l-4 border-${sidebarTextColor}`}
            >
              <div onClick={() => handleCardClick(nav)}>
                <h3 className='text-lg font-semibold text-gray-800'>
                  {nav.name}
                </h3>
                <p className='text-gray-600'>Edit {nav.name} configuration</p>
              </div>
              {nav.name === 'Namebar' && (
                <div className="mt-4">
                  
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
                          {selectedCategory === cat.name && (
                            <div className="absolute z-10 mt-2 w-48 bg-white border border-gray-300 rounded-md shadow-lg">
                              {cat.subcategories.length > 0 ? (
                                cat.subcategories.map((sub, index) => (
                                  <div
                                    key={index}
                                    className="px-4 py-2 text-gray-700 hover:bg-gray-100 flex justify-between items-center"
                                  >
                                    <span>{sub}</span>
                                    <button
                                      onClick={() => handleDeleteSubcategory(cat.name, index)}
                                      className="text-red-500 hover:text-red-700"
                                    >
                                      <FaTrash size={14} />
                                    </button>
                                  </div>
                                ))
                              ) : (
                                <div className="px-4 py-2 text-gray-600">No subcategories</div>
                              )}
                              <div className="px-4 py-2 border-t border-gray-200 flex justify-between">
                                <button
                                  onClick={() => handleEditCategory(cat)}
                                  className="text-blue-500 hover:text-blue-700"
                                >
                                  <FaEdit size={14} />
                                </button>
                                <button
                                  onClick={() => handleDeleteCategory(cat.name)}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <FaTrash size={14} />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-600">No categories found.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <h2 className='text-xl font-semibold mb-4 text-gray-700'>Special Sections</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-8'>
          {specialSections.map((section) => (
            <div
              key={section.name}
              className={`bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition duration-200 border-l-4 border-${sidebarTextColor} relative`}
            >
              <div onClick={() => handleCardClick(section)}>
                <div className='flex justify-between items-center mb-2'>
                  <h3 className='text-lg font-semibold text-gray-800'>
                    {section.name}
                  </h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSection(section);
                      setIsLinkFormOpen(true);
                    }}
                    className={`bg-${sidebarTextColor} text-white px-4 py-2 rounded-md hover:bg-${
                      sidebarTextColor.replace('-500', '-600') || 'gray-800'
                    } text-sm`}
                  >
                    Add Link
                  </button>
                </div>
                <p className='text-gray-600'>Edit {section.name} section</p>
              </div>
              <div className='mt-4 overflow-x-auto flex space-x-4 pb-2'>
                {sectionLinks[section.name]?.map((linkItem, index) => (
                  <div
                    key={index}
                    className='bg-gray-100 p-3 rounded-md min-w-[200px] flex-shrink-0'
                  >
                    <a
                      href={linkItem.link}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-blue-500 hover:underline'
                    >
                      {linkItem.link.length > 30 ? `${linkItem.link.substring(0, 30)}...` : linkItem.link}
                    </a>
                    <p className='text-sm text-gray-500 mt-1'>
                      {new Date(linkItem.startDate).toLocaleDateString()} - 
                      {new Date(linkItem.endDate).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h2 className='text-xl font-semibold mb-4 text-gray-700'>Main Pages</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-8'>
          {pages.map((page) => (
            <div
              key={page.name}
              onClick={() => handleCardClick(page)}
              className={`bg-white p-4 rounded-lg shadow-md hover:shadow-lg cursor-pointer transition duration-200 border-l-4 border-${sidebarTextColor}`}
            >
              <h3 className='text-lg font-semibold text-gray-800'>
                {page.name}
              </h3>
              <p className='text-gray-600'>
                {page.restricted
                  ? 'Edit User Dashboard (Restricted after order)'
                  : `Edit ${page.name} page content`}
              </p>
            </div>
          ))}
        </div>

        {isModalOpen && (
          <PageEditorModal
            page={selectedPage}
            onClose={() => setIsModalOpen(false)}
          />
        )}
        {isNavbarFormOpen && (
          <NavbarEditorForm
            onClose={() => setIsNavbarFormOpen(false)}
          />
        )}
        {isFooterFormOpen && (
          <FooterEditorForm
            onClose={() => setIsFooterFormOpen(false)}
          />
        )}
        {isNamebarFormOpen && (
          <NamebarEditorForm
            onClose={() => setIsNamebarFormOpen(false)}
          />
        )}
        {isLinkFormOpen && (
          <div className="modal-overlay">
            <div className="modal-content w-3/4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add Link to {selectedSection.name}</h2>
              {error && <p className="text-red-500 mb-4">{error}</p>}
              <form onSubmit={handleLinkSubmit} className="grid grid-cols-1 gap-6">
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
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                    required
                  />
                </div>
                <div className="flex justify-end gap-4 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsLinkFormOpen(false)}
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
        )}
        {isEditCategoryModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content w-3/4 max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold mb-6 text-gray-700">Edit Category</h2>
              <form onSubmit={handleEditCategorySubmit} className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Category Name</label>
                  <input
                    type="text"
                    value={editCategoryName}
                    onChange={(e) => setEditCategoryName(e.target.value)}
                    placeholder="Enter category name"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Subcategories</label>
                  {editSubcategories.map((sub, index) => (
                    <div key={index} className="flex items-center gap-2 mb-2">
                      <input
                        type="text"
                        value={sub}
                        onChange={(e) => {
                          const updated = [...editSubcategories];
                          updated[index] = e.target.value;
                          setEditSubcategories(updated);
                        }}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      />
                      <button
                        type="button"
                        onClick={() => setEditSubcategories(editSubcategories.filter((_, i) => i !== index))}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaTrash size={14} />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => setEditSubcategories([...editSubcategories, ''])}
                    className="text-teal-500 hover:text-teal-700 text-sm"
                  >
                    Add Subcategory
                  </button>
                </div>
                <div className="flex justify-end gap-4 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsEditCategoryModalOpen(false)}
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
        )}
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      </div>
    </div>
  );
};

export default ManagePages;