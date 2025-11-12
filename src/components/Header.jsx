// src/components/Header.jsx
// CODE SẠCH 100% - Đã thêm logic Auth

import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext'; // 1. IMPORT "BỘ NÃO" AUTH

// (Tôi sẽ dùng emoji 👤 📞 🛒 📦 🔍 🚪 để tránh lỗi biên dịch)

const Header = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // 2. LẤY DỮ LIỆU TỪ 2 "BỘ NÃO"
  const { cartItems } = useCart();
  const { currentUser, logout } = useAuth(); // Lấy user và hàm logout

  // Tính số lượng giỏ hàng
  const cartCount = cartItems.reduce((sum, it) => sum + (it.quantity || 0), 0);
  
  // Logic tìm kiếm (giữ nguyên)
  const urlSearchTerm = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(urlSearchTerm);
  useEffect(() => {
    setSearchTerm(searchParams.get('search') || '');
  }, [searchParams]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${searchTerm}`);
    } else {
      navigate('/products');
    }
  };

  // Hàm active NavLink (giữ nguyên)
  const getNavLinkClass = ({ isActive }) => {
    return isActive ? 'active' : '';
  };

  // 3. HÀM ĐĂNG XUẤT
  const handleLogout = () => {
    logout();
    navigate('/'); // Về trang chủ sau khi logout
  };

  return (
    <header className="site-header">
      
      {/* 1. THANH TRÊN CÙNG (MÀU ĐỎ) */}
      <div className="top-bar">
        <div className="container">
          <Link to="/">
            {/* Sửa lại tên logo cho đúng (không dấu cách) */}
            <img src="/images/Logo K Sport.jpg" alt="K-Sport Logo" className="logo" />
          </Link>
          
          <div className="top-bar-links">
            
            {/* === 4. LOGIC HIỂN THỊ MỚI === */}
            {currentUser ? (
              // NẾU ĐÃ ĐĂNG NHẬP (Giống ảnh image_be2b5f.png)
              <>
                <div className="user-info-dropdown">
                  <span role="img" aria-label="user">👤</span>
                  {/* Lấy tên từ "fullName" khi đăng ký */}
                  <span className="user-name">Xin chào, {currentUser.fullName}</span>
                </div>
                <button onClick={handleLogout} className="top-bar-link-item logout-btn">
                  <span role="img" aria-label="logout">🚪</span>
                  <span>Đăng xuất</span>
                </button>
              </>
            ) : (
              // NẾU CHƯA ĐĂNG NHẬP (Như cũ)
              <Link to="/login" className="top-bar-link-item">
                <span role="img" aria-label="user">👤</span>
                <span>Đăng nhập / Đăng ký</span>
              </Link>
            )}
            {/* ============================== */}

            <a href="#" className="top-bar-link-item">
              <span role="img" aria-label="phone">📞</span>
              <span>Liên hệ</span>
            </a>
            <NavLink to="/productCart" className="top-bar-link-item">
              <span role="img" aria-label="cart">🛒</span>
              <span>Giỏ hàng</span>
              {cartCount > 0 && (
                // Dùng style của bạn bạn (CSS nội tuyến)
                <span style={{
                  marginLeft: '6px',
                  backgroundColor: '#fff',
                  color: '#D90000',
                  borderRadius: '999px',
                  padding: '0 6px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>{cartCount}</span>
              )}
            </NavLink>
            <a href="/orderPage" className="top-bar-link-item">
              <span role="img" aria-label="order">📦</span>
              <span>Đơn hàng</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. THANH ĐIỀU HƯỚNG CHÍNH (giữ nguyên) */}
      <nav className="main-nav">
        <div className="container">
          <ul className="nav-links">
            <li><NavLink to="/" className={getNavLinkClass}>Trang chủ</NavLink></li>
            <li><NavLink to="/products" className={getNavLinkClass}>Tất cả sản phẩm</NavLink></li>
            <li><NavLink to="/accessories" className={getNavLinkClass}>Phụ kiện</NavLink></li>
          </ul>

          <form className="search-bar" onSubmit={handleSearchSubmit}>
            <span className="search-icon" role="img" aria-label="search">🔍</span>
            <input 
              type="text" 
              placeholder="Tìm kiếm sản phẩm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" style={{ display: 'none' }}></button>
          </form>

        </div>
      </nav>
    </header>
  );
};

export default Header;