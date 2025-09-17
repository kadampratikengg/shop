import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import '../admin/styles.css';

const AdminDashboard = () => {
  const [files, setFiles] = useState([]);
  const [isMinimized, setIsMinimized] = useState(false);
  const [sidebarTextColor, setSidebarTextColor] = useState(() => localStorage.getItem('sidebarTextColor') || 'teal-500');

  useEffect(() => {
    const handleStorageChange = () => {
      setSidebarTextColor(localStorage.getItem('sidebarTextColor') || 'teal-500');
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleFileUpload = (e) => {
    e.preventDefault();
    const file = e.target.elements.file.files[0];
    if (file) {
      setFiles([...files, URL.createObjectURL(file)]);
    }
  };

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
        <h1 className="text-2xl font-bold mb-4 text-gray-700">Admin Dashboard</h1>
        <form onSubmit={handleFileUpload} className="mb-4">
          <label htmlFor="file" className="block text-gray-700">Upload File</label>
          <input
            id="file"
            name="file"
            type="file"
            className="w-full p-2 border border-gray-300 rounded-md"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition duration-200 mt-2"
          >
            Upload
          </button>
        </form>
        <ul>
          {files.map((file, idx) => (
            <li key={idx} className="text-gray-700">{file}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;