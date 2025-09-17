// Sidebar.js
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import '../admin/styles.css';

const Sidebar = ({ isMinimized, setIsMinimized, sidebarTextColor }) => {
  const [companyLogo, setCompanyLogo] = useState(null);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsMinimized(!isMinimized);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCompanyLogo(URL.createObjectURL(file));
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  return (
    <div className="relative">
      <button
        onClick={toggleSidebar}
        className={`fixed ${isMinimized ? 'left-16' : 'left-64'}  bg-gray-800 text-${sidebarTextColor} duration-300`}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMinimized ? 'M13 5l7 7-7 7M5 5l7 7-7 7' : 'M4 6h16M4 12h16M4 18h16'} />
        </svg>
      </button>
      <div className={`fixed top-0 left-0 h-full bg-gray-800 text-${sidebarTextColor} ${isMinimized ? 'w-16 p-1' : 'w-64 p-4'} transition-width duration-300 z-10 flex flex-col`}>
        <div className="flex items-center mb-4">
          {companyLogo ? (
            <img src={companyLogo} alt="Company Logo" className={`w-8 h-8 rounded-full ${!isMinimized && 'mr-2'}`} />
          ) : (
            !isMinimized && (
              <label htmlFor="logo-upload" className="cursor-pointer">
                <span className={`text-xl font-bold text-${sidebarTextColor}`}>Company Name</span>
                <input id="logo-upload" type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
              </label>
            )
          )}
        </div>
        <nav className="grow">
          <ul className="space-y-2 list-none" style={{ paddingLeft: '0px' }}>
            {[
              {
                to: '/admin-dashboard',
                icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
                label: 'Dashboard',
              },
              {
                to: '/admin/manage-pages',
                icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
                label: 'Manage Pages',
              },
              {
                to: '/admin/add-product',
                icon: 'M12 4v16m8-8H4',
                label: 'Add Product',
              },
              {
                to: '/admin/purchase',
                icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z',
                label: 'Purchase',
              },
              {
                to: '/admin/billing',
                icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
                label: 'Billing',
              },
              {
                to: '/admin/delivery',
                icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01m-.01 4h.01',
                label: 'Delivery',
              },
              {
                to: '/admin/settings',
                icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37 1 .608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
                label: 'Settings',
              },
              {
                to: '/admin/profile',
                icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
                label: 'Profile',
              },
              {
                to: '#',
                icon: 'M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1',
                label: 'Logout',
                isLogout: true,
              },
            ].map(({ to, icon, label, isLogout }) => (
              <li key={label}>
                <NavLink
                  to={to}
                  onClick={(e) => {
                    if (isLogout) {
                      e.preventDefault();
                      handleLogout();
                    }
                  }}
                  className={({ isActive }) =>
                    `flex ${isMinimized ? 'justify-center' : 'items-center'} 
                     p-2 rounded-md text-${sidebarTextColor} 
                     ${isActive && !isLogout ? '' : 'hover:bg-gray-700'}`
                  }
                >
                  <svg
                    className={`w-6 h-6 ${!isMinimized && 'mr-2'}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d={icon}
                    />
                  </svg>
                  {!isMinimized && <span>{label}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;