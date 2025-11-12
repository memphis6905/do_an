import React from 'react';
import { FiEye, FiShoppingCart } from 'react-icons/fi';

// Đây là component cho MỘT card (màu trắng)
const ProductGridCard = ({ product }) => {
  return (
    <div className="product-grid-card">
      <div className="card-image-container">
        
        {product.tag && <span className="product-tag">{product.tag}</span>}
        
        <img src={product.img} alt={product.name} className="product-image" />
        
        <div className="card-icons">
          <button className="icon-btn"><FiEye /></button>
          <button className="icon-btn"><FiShoppingCart /></button>
        </div>
      </div>
      <h3 className="product-name">{product.name}</h3>
      
      {/* PHẦN GIÁ ĐƯỢK CẬP NHẬT */}
      <div className="product-price-container">
        {/* Chỉ hiển thị giá gốc nếu có */}
        {product.oldPrice && (
          <span className="product-old-price">
            {product.oldPrice}
          </span>
        )}
        {/* Giá khuyến mãi (màu đỏ) */}
        <span className="product-price">
          {product.price}
        </span>
      </div>
    </div>
  );
};

export default ProductGridCard;