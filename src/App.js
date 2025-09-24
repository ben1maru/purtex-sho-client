import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Імпортуємо основні компоненти-обгортки
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';

// Імпортуємо всі наші сторінки
import HomePage from './pages/HomePage/HomePage';
import ProductsPage from './pages/ProductsPage/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage/ProductDetailPage';
import CartPage from './pages/CartPage/CartPage';
import CheckoutPage from './pages/CheckoutPage/CheckoutPage';
import AboutPage from './pages/AboutPage/AboutPage';
import ContactPage from './pages/ContactPage/ContactPage';
import AdminOrders from './pages/Admin/AdminOrders';
import AdminProducts from './pages/Admin/AdminProducts';
import AdminMessages from './pages/Admin/AdminMessages';
import ProductForm from './pages/Admin/ProductForm';
// Глобальні стилі
import './App.css';

import LoginPage from './pages/Admin/LoginPage';
import AdminLayout from './components/Admin/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            {/* --- Публічні маршрути --- */}
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:productId" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
             <Route path="/login" element={<LoginPage />} />

            {/* --- Захищена адмін-зона --- */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              {/* Дочірні маршрути, які будуть рендеритися всередині AdminLayout */}
              <Route path="orders" element={<AdminOrders />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="products/new" element={<ProductForm />} />
              <Route path="products/edit/:id" element={<ProductForm />} />
              <Route path="messages" element={<AdminMessages />} />
            </Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;