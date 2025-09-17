import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import './styles.css';

const Navbar = ({ onPincodeChange, onSearch }) => {
  const [pincode, setPincode] = useState('');
  const [areaName, setAreaName] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handlePincodeChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
    setPincode(value);
    onPincodeChange(value);
    if (value.length === 6) {
      fetchAreaName(value);
    } else {
      setAreaName('');
    }
  };

  const fetchAreaName = async (pin) => {
    try {
      const response = await axios.get(`https://api.postalpincode.in/pincode/${pin}`);
      if (response.data[0].Status === 'Success') {
        setAreaName(response.data[0].PostOffice[0].Name);
      } else {
        setAreaName('');
      }
    } catch (err) {
      setAreaName('');
    }
  };

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await axios.get(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
            );
            const { postcode } = response.data;
            if (postcode) {
              setPincode(postcode);
              onPincodeChange(postcode);
              fetchAreaName(postcode);
            } else {
              toast.error('Unable to detect pincode');
            }
          } catch (err) {
            toast.error('Failed to fetch location data');
          }
        },
        (error) => {
          toast.error('Location access denied or unavailable');
        }
      );
    } else {
      toast.error('Geolocation is not supported by this browser');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const [searchQuery, setSearchQuery] = useState('');

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img
          src="https://via.placeholder.com/40"
          alt="Logo"
          className="navbar-logo"
        />
        <div className="address-section">
          <button
            type="button"
            onClick={detectLocation}
            className="location-button"
            title="Detect Current Location"
          >
            <svg className="address-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <div className="pincode-container">
            <input
              type="text"
              value={pincode}
              onChange={handlePincodeChange}
              placeholder="Enter Pincode"
              className="pincode-input"
            />
            {areaName && <p className="area-name">{areaName}</p>}
          </div>
        </div>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <div className="search-container">
          <svg className="search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="search-input"
          />
        </div>
      </form>

      <div className="profile-menu">
        <button
          className="profile-button"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <svg className="profile-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </button>
        {isDropdownOpen && (
          <div className="dropdown-menu">
            <button
              onClick={() => {
                navigate('/profile');
                setIsDropdownOpen(false);
              }}
              className="dropdown-item"
            >
              Profile
            </button>
            <button
              onClick={() => {
                navigate('/settings');
                setIsDropdownOpen(false);
              }}
              className="dropdown-item"
            >
              Settings
            </button>
            <button
              onClick={() => {
                logout();
                navigate('/login');
                setIsDropdownOpen(false);
              }}
              className="dropdown-item"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;