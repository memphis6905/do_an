// src/pages/LoginPage.jsx
// CODE SẠCH 100% - Đã kết nối AuthContext

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext'; // 1. IMPORT "BỘ NÃO" AUTH

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth(); // 2. LẤY HÀM login
  
  // State cho form
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // State để báo lỗi

  // 3. HÀM XỬ LÝ KHI BẤM "ĐĂNG NHẬP"
  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Xóa lỗi cũ

    // 4. GỌI HÀM login TỪ "BỘ NÃO"
    // (Chúng ta dùng SĐT để đăng nhập)
    const result = login(phone, password);
    
    if (result.success) {
      // Thành công -> Về trang chủ
      navigate('/'); 
    } else {
      // Thất bại -> Hiển thị lỗi (Tài khoản không tồn tại, Sai mật khẩu)
      setError(result.error);
    }
  };

  return (
    <div className="login-page-container">
      
      {/* CỘT PROMO (giữ nguyên) */}
      <div className="login-promo">
        <img src="/images/logo-ksport.png" alt="K-Sport Logo" className="login-logo" />
        <h2>Uy tín tạo nên thương hiệu</h2>
        <p>Yên tâm thể thao cùng K Sport</p>
      </div>

      <div className="login-form-container">
        {/* 5. GẮN HÀM handleSubmit VÀO FORM */}
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Đăng Nhập</h2>
          <p>Vui lòng đăng nhập để tiếp tục mua hàng</p>
          
          {/* Hiển thị lỗi (nếu có) */}
          {error && <p className="form-error-message">{error}</p>}

          <div className="form-group">
            <label htmlFor="username">Số điện thoại (Tên đăng nhập):</label>
            {/* 6. Kết nối state */}
            <input 
              type="text" 
              id="username" 
              placeholder="0909123456" 
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Mật khẩu:</label>
            {/* 6. Kết nối state */}
            <input 
              type="password" 
              id="password" 
              placeholder="••••••••" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" />
              Nhớ mật khẩu
            </label>
            <Link to="/forgot-password" className="forgot-password">Quên mật khẩu?</Link>
          </div>
          
          <button type="submit" className="login-button">Đăng nhập</button>
          
          <p className="signup-link">
            Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;