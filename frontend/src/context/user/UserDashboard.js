import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './Navbar';
import Footer from './Footer';
import './styles.css';

const UserDashboard = () => {
  const [pincode, setPincode] = useState('');
  const [offers, setOffers] = useState([]);
  const [specialDeals, setSpecialDeals] = useState([]);
  const [topDeals, setTopDeals] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [recentViews, setRecentViews] = useState([]);
  const { token } = useAuth();
  const navigate = useNavigate();
  const dealScrollRef = useRef(null);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const res = await axios.get('https://api.example.com/offers');
        setOffers(res.data);
      } catch (err) {
        toast.error('Failed to fetch offers');
      }
    };

    const fetchSpecialDeals = async () => {
      try {
        const res = await axios.get('https://api.example.com/special-deals');
        setSpecialDeals(res.data);
      } catch (err) {
        toast.error('Failed to fetch special deals');
      }
    };

    const fetchTopDeals = async () => {
      try {
        const res = await axios.get('https://api.example.com/top-deals');
        setTopDeals(res.data);
      } catch (err) {
        toast.error('Failed to fetch top deals');
      }
    };

    const fetchTopProducts = async () => {
      try {
        const res = await axios.get('https://api.example.com/top-products');
        setTopProducts(res.data);
      } catch (err) {
        toast.error('Failed to fetch top products');
      }
    };

    const fetchRecentViews = async () => {
      try {
        const res = await axios.get('https://api.example.com/recent-views', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRecentViews(res.data);
      } catch (err) {
        toast.error('Failed to fetch recent views');
      }
    };

    fetchOffers();
    fetchSpecialDeals();
    fetchTopDeals();
    fetchTopProducts();
    fetchRecentViews();
  }, [token]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (pincode.length === 6) {
        handlePincodeCheck(pincode);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [pincode]);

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

  const scrollDeals = (direction) => {
    if (dealScrollRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      dealScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onPincodeChange={setPincode} onSearch={handleSearch} />
      <div className="main-content">
        <div className="user-info-container">
          <div className="offer-scroller">
            <div className="offer-scroller-inner">
              {offers.length > 0 ? (
                offers.map((offer, index) => (
                  <img
                    key={index}
                    src={offer.image || 'https://via.placeholder.com/1200x400'}
                    alt={offer.title || 'Offer'}
                    className="offer-image"
                    onClick={() => navigate(`/offer/${offer.id}`)}
                  />
                ))
              ) : (
                <img
                  src="https://via.placeholder.com/1200x400"
                  alt="Placeholder Offer"
                  className="offer-image"
                />
              )}
            </div>
          </div>
        </div>

        <div className="user-info-container">
          <h2 className="section-title">Special Deals</h2>
          <div className="special-deals-container">
            <button className="scroll-button left" onClick={() => scrollDeals('left')}>
              &larr;
            </button>
            <div className="special-deals" ref={dealScrollRef}>
              {specialDeals.length > 0 ? (
                specialDeals.map((deal) => (
                  <div
                    key={deal.id}
                    className="deal-card"
                    onClick={() => navigate(`/deal/${deal.id}`)}
                  >
                    <img
                      src={deal.image || 'https://via.placeholder.com/200'}
                      alt={deal.title}
                      className="deal-image"
                    />
                    <h3 className="deal-title">{deal.title}</h3>
                    <p className="deal-price">₹{deal.price}</p>
                  </div>
                ))
              ) : (
                <p className="no-data">No special deals available</p>
              )}
            </div>
            <button className="scroll-button right" onClick={() => scrollDeals('right')}>
              &rarr;
            </button>
          </div>
        </div>

        <div className="user-info-container">
          <h2 className="section-title">Top Deals</h2>
          <div className="grid">
            {topDeals.length > 0 ? (
              topDeals.map((deal) => (
                <div
                  key={deal.id}
                  className="deal-card"
                  onClick={() => navigate(`/deal/${deal.id}`)}
                >
                  <img
                    src={deal.image || 'https://via.placeholder.com/200'}
                    alt={deal.title}
                    className="deal-image"
                  />
                  <h3 className="deal-title">{deal.title}</h3>
                  <p className="deal-price">₹{deal.price}</p>
                </div>
              ))
            ) : (
              <p className="no-data">No top deals available</p>
            )}
          </div>
        </div>

        <div className="user-info-container">
          <h2 className="section-title">Top Products</h2>
          <div className="grid">
            {topProducts.length > 0 ? (
              topProducts.map((product) => (
                <div
                  key={product.id}
                  className="product-card"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <img
                    src={product.image || 'https://via.placeholder.com/200'}
                    alt={product.title}
                    className="product-image"
                  />
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-price">₹{product.price}</p>
                </div>
              ))
            ) : (
              <p className="no-data">No top products available</p>
            )}
          </div>
        </div>

        <div className="user-info-container">
          <h2 className="section-title">Recent Views</h2>
          <div className="grid">
            {recentViews.length > 0 ? (
              recentViews.map((item) => (
                <div
                  key={item.id}
                  className="product-card"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  <img
                    src={item.image || 'https://via.placeholder.com/200'}
                    alt={item.title}
                    className="product-image"
                  />
                  <h3 className="product-title">{item.title}</h3>
                  <p className="product-price">₹{item.price}</p>
                </div>
              ))
            ) : (
              <p className="no-data">No recent views available</p>
            )}
          </div>
        </div>
      </div>

      <Footer />
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </div>
  );
};

export default UserDashboard;