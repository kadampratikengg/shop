import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import FileUploader from '../../components/FileUploader';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './Navbar';
import Footer from './Footer';
import './styles.css';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [pincode, setPincode] = useState('');
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const apiUrl = process.env.REACT_APP_API_URL.endsWith('/')
          ? process.env.REACT_APP_API_URL.slice(0, -1)
          : process.env.REACT_APP_API_URL;
        const res = await axios.get(`${apiUrl}/profile`, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
        });
        setUser(res.data);
      } catch (err) {
        toast.error('Failed to fetch user data');
        logout();
        navigate('/login');
      }
    };

    fetchUser();
  }, [token, navigate, logout]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (pincode.length === 6) {
        handlePincodeCheck(pincode);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [pincode]);

  const handleUpload = (url) => {
    toast.success(`File uploaded: ${url}`);
  };

  const handleSearch = async (query) => {
    try {
      await axios.get(`https://api.example.com/search?q=${query}`, {
        headers: { 'Content-Type': 'application/json' }
      });
      toast.success(`Search results for: ${query}`);
    } catch (err) {
      toast.error('Search failed');
    }
  };

  const handlePincodeCheck = async (pin) => {
    if (pin.length !== 6) return;
    try {
      const response = await axios.get(`https://api.postalpincode.in/pincode/${pin}`);
      if (response.data[0].Status === 'Success') {
        toast.success(`Pincode valid: ${response.data[0].PostOffice[0].Name}`);
      } else {
        toast.error('Invalid pincode');
      }
    } catch (err) {
      toast.error('Failed to validate pincode');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onPincodeChange={setPincode} onSearch={handleSearch} />
      <div className="main-content">
        <div className="user-info-container">
          <h2 className="dashboard-title">User Dashboard</h2>
          {user ? (
            <div>
              <p className="user-info">Welcome, {user.username}!</p>
              <p className="user-info">Email: {user.email}</p>
              <p className="user-info">Role: {user.role}</p>
              <FileUploader onUpload={handleUpload} />
            </div>
          ) : (
            <p className="user-info">Loading...</p>
          )}
        </div>
      </div>
      <Footer />
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </div>
  );
};

export default Profile;