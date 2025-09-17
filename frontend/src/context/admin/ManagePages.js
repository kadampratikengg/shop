import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import '../../context/admin/styles.css';
import PageEditorModal from './PageEditorModal';

const ManagePages = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isMinimized, setIsMinimized] = useState(false);
  const [sidebarTextColor, setSidebarTextColor] = useState(
    () => localStorage.getItem('sidebarTextColor') || 'teal-500'
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPage, setSelectedPage] = useState(null);

  useEffect(() => {
    const handleStorageChange = () => {
      setSidebarTextColor(
        localStorage.getItem('sidebarTextColor') || 'teal-500'
      );
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const navigation = [
    { name: 'Navbar', path: '/admin/pages/navbar' },
    { name: 'Footer', path: '/admin/pages/footer' },
  ];

  const specialSections = [
    { name: 'Special Deals', path: '/admin/pages/special-deals' },
    { name: 'Top Deals', path: '/admin/pages/top-deals' },
    { name: 'Top Products', path: '/admin/pages/top-products' },
    { name: 'Recent Views', path: '/admin/pages/recent-views' },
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

  const handleCardClick = (page) => {
    setSelectedPage(page);
    setIsModalOpen(true);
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
          ${
            isMinimized ? 'content-shift-collapsed' : 'content-shift-expanded'
          }`}
      >
        <div className='flex justify-between items-center mb-6'>
          <h1 className='text-2xl font-bold text-gray-700'>Manage Pages</h1>
          <button
            onClick={() => {
              setSelectedPage(null);
              setIsModalOpen(true);
            }}
            className={`bg-${sidebarTextColor} text-white p-3 rounded-md hover:bg-${
              sidebarTextColor.replace('-500', '-600') || 'gray-800'
            } focus:outline-none focus:ring-2 focus:ring-${sidebarTextColor} transition duration-200`}
          >
            Add Page
          </button>
        </div>

        <h2 className='text-xl font-semibold mb-4 text-gray-700'>Navigation</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {navigation.map((nav) => (
            <div
              key={nav.name}
              onClick={() => handleCardClick(nav)}
              className={`bg-white p-4 rounded-lg shadow-md hover:shadow-lg cursor-pointer transition duration-200 border-l-4 border-${sidebarTextColor}`}
            >
              <h3 className='text-lg font-semibold text-gray-800'>
                {nav.name}
              </h3>
              <p className='text-gray-600'>Edit {nav.name} configuration</p>
            </div>
          ))}
        </div>

        <h2 className='text-xl font-semibold mb-4 text-gray-700'>
          Special Sections
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-8'>
          {specialSections.map((section) => (
            <div
              key={section.name}
              onClick={() => handleCardClick(section)}
              className={`bg-white p-4 rounded-lg shadow-md hover:shadow-lg cursor-pointer transition duration-200 border-l-4 border-${sidebarTextColor}`}
            >
              <h3 className='text-lg font-semibold text-gray-800'>
                {section.name}
              </h3>
              <p className='text-gray-600'>Edit {section.name} section</p>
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
      </div>
    </div>
  );
};

export default ManagePages;
