import React from 'react';

// Đây là component cho MỘT Ô sản phẩm (card đỏ và chữ bên dưới)
const ProductCard = ({ product }) => {
  
   

  return (
    // Thêm "wrapper" để tạo khoảng cách (padding) giữa các slide
    <div className="product-card-wrapper">
      
      {/* Đây là phần card MÀU ĐỎ */}
      <div className="product-card-slider-item">
        <div className="card-header">
          <span className="card-brand">K SPORT</span>
          {/* <img src={discountTag} alt="Discount" className="card-discount-tag" /> */}
        </div>
        
        <img src={product.img} alt={product.name} className="card-product-image" />
        
        <div className="card-footer-info">
          <span>+84 337706033</span>
          <span>ORDER NOW</span>
        </div>
      </div>
      
      {/* Tên và giá nằm BÊN NGOÀH card đỏ */}
      <h3 className="product-name">{product.name}</h3>
      
      {/* PHẦN GIÁ ĐƯỢC CẬP NHẬT */}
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

export default ProductCard;