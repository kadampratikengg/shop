import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from './components/user/Login';
import AdminLogin from './components/admin/AdminLogin';
import Register from './components/user/Register';
import AdminRegister from './components/admin/AdminRegister';
import UserDashboard from './context/user/UserDashboard';
import AdminDashboard from './context/admin/AdminDashboard';
import ManagePages from './context/admin/ManagePages';
import AddProduct from './context/admin/AddProduct';
import Purchase from './context/admin/Purchase';
import Billing from './context/admin/Billing';
import Delivery from './context/admin/Delivery';
import Settings from './context/admin/Settings';
import Profile from './context/admin/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <ToastContainer
        position='top-right'
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
      />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/admin' element={<AdminLogin />} />
        <Route path='/register' element={<Register />} />
        <Route path='/admin/register' element={<AdminRegister />} />
        <Route
          path='/user-dashboard'
          element={
            <ProtectedRoute role='user'>
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path='/admin-dashboard'
          element={
            <ProtectedRoute role='admin'>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path='/admin/manage-pages'
          element={
            <ProtectedRoute role='admin'>
              <ManagePages />
            </ProtectedRoute>
          }
        />
        <Route
          path='/admin/add-product'
          element={
            <ProtectedRoute role='admin'>
              <AddProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path='/admin/purchase'
          element={
            <ProtectedRoute role='admin'>
              <Purchase />
            </ProtectedRoute>
          }
        />
        <Route
          path='/admin/billing'
          element={
            <ProtectedRoute role='admin'>
              <Billing />
            </ProtectedRoute>
          }
        />
        <Route
          path='/admin/delivery'
          element={
            <ProtectedRoute role='admin'>
              <Delivery />
            </ProtectedRoute>
          }
        />
        <Route
          path='/admin/settings'
          element={
            <ProtectedRoute role='admin'>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path='/admin/profile'
          element={
            <ProtectedRoute role='admin'>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path='/' element={<Navigate to='/login' />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;