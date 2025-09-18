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
  const scrollRefs = {
    specialDeals: useRef(null),
    topDeals: useRef(null),
    topProducts: useRef(null),
    recentViews: useRef(null)
  };

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/products/Offers`);
        setOffers(res.data);
      } catch (err) {
        toast.error('Failed to fetch offers');
      }
    };

    const fetchSpecialDeals = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/products/Special Deals`);
        setSpecialDeals(res.data);
      } catch (err) {
        toast.error('Failed to fetch special deals');
      }
    };

    const fetchTopDeals = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/products/Top Deals`);
        setTopDeals(res.data);
      } catch (err) {
        toast.error('Failed to fetch top deals');
      }
    };

    const fetchTopProducts = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/products/Top Products`);
        setTopProducts(res.data);
      } catch (err) {
        toast.error('Failed to fetch top products');
      }
    };

    const fetchRecentViews = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/products/Recent Views`, {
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
      await axios.get(`${process.env.REACT_APP_API_URL}/search?q=${query}`, {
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

  const scrollSection = (section, direction) => {
    const ref = scrollRefs[section].current;
    if (ref) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      ref.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const renderCarousel = (sectionName, items, ref, dataKey) => (
    <div className="user-info-container">
      <div className="sl-sobe-carousel scrollable">
        <div className="sl-sobe-carousel-header">
          <h2>{sectionName}</h2>
        </div>
        <div className="sl-sobe-carousel-viewport-container">
          <div className="sl-sobe-carousel-nav">
            <button
              className="sl-sobe-carousel-goto-prevpage"
              onClick={() => scrollSection(dataKey, 'left')}
              aria-hidden="true"
              tabIndex="-1"
            >
              ❮
            </button>
            <button
              className="sl-sobe-carousel-goto-nextpage"
              onClick={() => scrollSection(dataKey, 'right')}
              aria-hidden="true"
              tabIndex="-1"
            >
              ❯
            </button>
          </div>
          <div className="sl-sobe-carousel-viewport" ref={ref}>
            <div className="sl-sobe-carousel-viewport-row">
              <ol className="sl-sobe-carousel-viewport-row-inner">
                {items.length > 0 ? (
                  items.map((item, index) => (
                    <li
                      key={`${dataKey}_${index}`}
                      className="sl-sobe-carousel-sub-card"
                    >
                      <a
                        href={item.link || `/product/${item._id}`}
                        className="sl-sobe-carousel-sub-card-link"
                        aria-label={item.productName}
                      >
                        <div className="sl-sobe-carousel-sub-card-image">
                          <div className="grid-container">
                            {(item.media && (item.media.includes('.mp4') || item.media.includes('.webm'))) ? (
                              <video
                                src={item.media}
                                className="a-dynamic-image sl-sobe-carousel-sub-card-img"
                                style={{ maxWidth: '100%', maxHeight: '100%' }}
                                muted
                                autoPlay
                                loop
                              />
                            ) : (
                              <img
                                src={item.media || 'https://via.placeholder.com/200'}
                                alt={item.productName}
                                className="a-dynamic-image sl-sobe-carousel-sub-card-img"
                                style={{ maxWidth: '100%', maxHeight: '100%' }}
                              />
                            )}
                          </div>
                        </div>
                        <h3 className="deal-title">{item.productName}</h3>
                        <p className="deal-price">₹{item.finalPrice}</p>
                      </a>
                    </li>
                  ))
                ) : (
                  <p className="no-data">No {sectionName.toLowerCase()} available</p>
                )}
              </ol>
            </div>
          </div>
        </div>
        <div className="sl-sobe-carousel-scrollbar">
          <div className="sl-sobe-carousel-scroller" style={{ left: '0px' }}></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onPincodeChange={setPincode} onSearch={handleSearch} />
      <div className="main-content">
        <div className="user-info-container">
          <div className="offer-scroller">
            <div className="offer-scroller-inner">
              {offers.length > 0 ? (
                offers.map((offer, index) => (
                  <div key={index} className="offer-image-container">
                    {(offer.media && (offer.media.includes('.mp4') || offer.media.includes('.webm'))) ? (
                      <video
                        src={offer.media}
                        className="offer-image"
                        muted
                        autoPlay
                        loop
                        onClick={() => navigate(`/offer/${offer._id}`)}
                      />
                    ) : (
                      <img
                        src={offer.media || 'https://via.placeholder.com/1200x400'}
                        alt={offer.productName || 'Offer'}
                        className="offer-image"
                        onClick={() => navigate(`/offer/${offer._id}`)}
                      />
                    )}
                  </div>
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

        {renderCarousel('Special Deals', specialDeals, scrollRefs.specialDeals, 'specialDeals')}
        {renderCarousel('Top Deals', topDeals, scrollRefs.topDeals, 'topDeals')}
        {renderCarousel('Top Products', topProducts, scrollRefs.topProducts, 'topProducts')}
        {renderCarousel('Recent Views', recentViews, scrollRefs.recentViews, 'recentViews')}
      </div>

      <Footer />
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </div>
  );
};

export default UserDashboard;