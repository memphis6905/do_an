// src/pages/RegisterPage.jsx
// CODE SẠCH 100% - Đã đổi 3 <select> thành 3 <input>

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext'; 

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth(); 
  
  // State vẫn giữ nguyên (vì chúng ta vẫn cần 3 giá trị)
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    password: '',
    confirmPassword: '',
    address: '',
    gender: 'male',
    dobDay: '',
    dobMonth: '',
    dobYear: '',
  });
  const [error, setError] = useState('');

  // Hàm handleChange vẫn hoạt động bình thường
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Hàm handleSubmit vẫn hoạt động bình thường
  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); 

    if (formData.password !== formData.confirmPassword) {
      setError("Mật khẩu xác nhận không khớp!");
      return;
    }
    
    const newUser = {
      id: Date.now(),
      fullName: formData.fullName,
      phone: formData.phone, 
      password: formData.password,
      address: formData.address,
      gender: formData.gender,
      dob: `${formData.dobDay}/${formData.dobMonth}/${formData.dobYear}`
    };

    const result = register(newUser);
    
    if (result.success) {
      alert("Đăng ký thành công! Vui lòng đăng nhập.");
      navigate('/login');
    } else {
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

      {/* CỘT BÊN PHẢI (FORM ĐĂNG KÝ MỚI) */}
      <div className="login-form-container">
        <form className="login-form register-form" onSubmit={handleSubmit}> 
          
          <h2>Tạo tài khoản mới</h2>
          
          {error && <p className="form-error-message">{error}</p>}
          
          {/* (Các trường Họ tên, SĐT, Mật khẩu... giữ nguyên) */}
          <div className="form-group">
            <label htmlFor="fullName">Họ và tên:</label>
            <input type="text" id="fullName" name="fullName" placeholder="Nguyễn Văn A" required onChange={handleChange} value={formData.fullName} />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Số điện thoại (dùng để đăng nhập):</label>
            <input type="tel" id="phone" name="phone" placeholder="0909123456" required onChange={handleChange} value={formData.phone} />
          </div>
          <div className="form-group">
            <label htmlFor="password">Mật khẩu:</label>
            <input type="password" id="password" name="password" placeholder="••••••••" required onChange={handleChange} value={formData.password} />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Xác nhận mật khẩu:</label>
            <input type="password" id="confirmPassword" name="confirmPassword" placeholder="••••••••" required onChange={handleChange} value={formData.confirmPassword} />
          </div>

          
          {/* === BẮT ĐẦU SỬA LỖI NGÀY SINH === */}
          <div className="form-group">
            <label>Ngày tháng năm sinh:</label>
            <div className="dob-group">
              {/* Thay <select> bằng <input> */}
              <input
                type="text"
                name="dobDay"
                placeholder="Ngày"
                required
                maxLength="2"
                inputMode="numeric"
                onChange={handleChange}
                value={formData.dobDay}
              />
              <input
                type="text"
                name="dobMonth"
                placeholder="Tháng"
                required
                maxLength="2"
                inputMode="numeric"
                onChange={handleChange}
                value={formData.dobMonth}
              />
              <input
                type="text"
                name="dobYear"
                placeholder="Năm"
                required
                maxLength="4"
                inputMode="numeric"
                onChange={handleChange}
                value={formData.dobYear}
              />
            </div>
          </div>
          {/* === KẾT THÚC SỬA LỖI NGÀY SINH === */}

          <div className="form-group">
            <label htmlFor="address">Địa Chỉ:</label>
            <input type="text" id="address" name="address" placeholder="123 Đường ABC, Phường XYZ..." required onChange={handleChange} value={formData.address} />
          </div>

          <div className="form-group">
            <label>Giới tính:</label>
            <div className="gender-group" onChange={handleChange}>
              <label className="radio-label">
                <input type="radio" name="gender" value="male" checked={formData.gender === 'male'} /> Nam
              </label>
              <label className="radio-label">
                <input type="radio" name="gender" value="female" checked={formData.gender === 'female'} /> Nữ
              </label>
            </div>
          </div>
          
          <button type="submit" className="login-button">Đăng ký</button>
          
          <p className="signup-link">
            Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;