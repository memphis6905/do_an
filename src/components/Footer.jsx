// src/components/Footer.jsx

import React from 'react';
// Cài đặt: npm install react-icons
import { FaFacebook, FaYoutube, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-column about">
          <img src="/images/Logo K Sport.jpg" alt="K-Sport Logo" className="logo-footer" />
          <div className="social-icons">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>

        <div className="footer-column links">
          <h4>Về chúng tôi</h4>
          <ul>
            <li><a href="#">Giới thiệu</a></li>
            <li><a href="#">Chính sách bảo hành</a></li>
            <li><a href="#">Điều khoản dịch vụ</a></li>
          </ul>
        </div>

        <div className="footer-column contact">
          <h4>Liên hệ</h4>
          <p>Địa chỉ: 123 Đường ABC, Phường XYZ, Quận 1, TP. HCM</p>
          <p>Điện thoại: 0909 123 456</p>
          <p>Email: contact@ksport.com</p>
        </div>

        <div className="footer-column map">
          {/* Ảnh bản đồ */}
          <img src="/images/bando.jpg" alt="Bản đồ" className="map-image" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;