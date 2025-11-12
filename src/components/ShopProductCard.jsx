

import React from 'react';
import { FaStar, FaRegStar, FaHeart, FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';

// Hàm giả để tạo sao
const renderStars = (rating) => {
  let stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(i <= rating ? <FaStar key={i} /> : <FaRegStar key={i} />);
  }
  return stars;
};

const ShopProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    // Thông báo nhanh trước khi chuyển trang
    try {
      // Ưu tiên toast nếu có thư viện, fallback alert
      if (window?.toast) {
        window.toast('Đã thêm vào giỏ hàng!', { type: 'success' });
      } else {
        // alert ngắn gọn
        alert('Đã thêm vào giỏ hàng!');
      }
    } catch {}
    // Không điều hướng trang nữa theo yêu cầu
  };

  return (
    <div className="shop-product-card">
      <div className="shop-card-image-container">
        <img src={product.img} alt={product.name} className="shop-product-image" />
        <span className="shop-card-sold">Đã bán {product.sold}</span>
        <div className="shop-card-icons">
          <button className="icon-btn-shop"><FaHeart /></button>
          <button className="icon-btn-shop" onClick={handleAddToCart}><FaShoppingCart /></button>
        </div>
      </div>
      <h3 className="shop-product-name">{product.name}</h3>
      <div className="shop-product-rating">
        {renderStars(product.rating)}
      </div>
      <div className="shop-product-price-container">
        <span className="shop-product-old-price">{product.oldPrice}</span>
        <span className="shop-product-price">{typeof product.price === 'number' ? product.price.toLocaleString() + 'đ' : product.price}</span>
      </div>
    </div>
  );
};

export default ShopProductCard;