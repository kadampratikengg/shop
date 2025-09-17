import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import '../../context/admin/styles.css';

const AddProduct = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isMinimized, setIsMinimized] = useState(false);
  const [sidebarTextColor, setSidebarTextColor] = useState(() => localStorage.getItem('sidebarTextColor') || 'teal-500');

  useEffect(() => {
    const handleStorageChange = () => {
      setSidebarTextColor(localStorage.getItem('sidebarTextColor') || 'teal-500');
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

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
        <h1 className="text-2xl font-bold mb-4 text-gray-700">Add Product</h1>
        <button
          onClick={() => {
            logout();
            navigate('/admin');
          }}
          className="bg-teal-500 text-white p-3 rounded-md hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-200 mb-6"
        >
          Logout
        </button>
        <p className="text-gray-700">Add a new product to the shop here.</p>
      </div>
    </div>
  );
};

export default AddProduct;