

import React, { useState } from 'react';

// 1. DỮ LIỆU MẪU CHO SẢN PHẨM NÀY

const productData = {
  name: 'Vapor 15 Elite Pack Limited 2025',
  price: '1.500.000đ',
  oldPrice: '1.750.000đ',
  // Danh sách các ảnh (ảnh đầu tiên là ảnh chính mặc định)
  images: [
    '/images/Red and White Modern Sport Shoes Fashion Instagram Post (5).png',      // Ảnh chính (Vapor 15)
    '/images/Red and White Modern Sport Shoes Fashion Instagram Post (6).png', // Ảnh thumbnail 1
    '/images/Red and White Modern Sport Shoes Fashion Instagram Post (7).png', // Ảnh thumbnail 2
    
  ],
  // Danh sách màu sắc (dùng mã màu CSS)
  colors: [
    { name: 'green', code: '#008000' },
    { name: 'black', code: '#000000' },
  ],
  // Danh sách size
  sizes: [39, 40, 41, 42, 43],
};


// 2. COMPONENT FEATUREDPRODUCT
const FeaturedProduct = () => {

  // 3. SỬ DỤNG useState ĐỂ "GHI NHỚ" LỰA CHỌN CỦA NGƯỜI DÙNG
  
  // Ghi nhớ ảnh đang được chọn (mặc định là ảnh đầu tiên)
  const [selectedImage, setSelectedImage] = useState(productData.images[0]);
  
  // Ghi nhớ màu đang được chọn (mặc định là màu đầu tiên)
  const [selectedColor, setSelectedColor] = useState(productData.colors[0].name);
  
  // Ghi nhớ size đang được chọn (mặc định là size thứ hai, 40)
  const [selectedSize, setSelectedSize] = useState(productData.sizes[1]);

  return (
    <div className="featured-product-container">
      
      {/* PHẦN THƯ VIỆN ẢNH */}
      <div className="featured-gallery">
        <div className="main-image">
          {/* Hiển thị ảnh đã chọn (selectedImage) */}
          <img src={selectedImage} alt={productData.name} />
        </div>
        
        <div className="thumbnail-images">
          {/* Lặp qua danh sách ảnh để tạo thumbnail */}
          {productData.images.map((imgUrl, index) => (
            <img 
              key={index}
              src={imgUrl} 
              alt={`thumbnail ${index + 1}`}
              // Thêm class 'active' nếu ảnh này đang được chọn
              className={selectedImage === imgUrl ? 'active' : ''}
              // Khi click, thay đổi ảnh chính
              onClick={() => setSelectedImage(imgUrl)}
            />
          ))}
        </div>
      </div>

      {/* PHẦN CHI TIẾT SẢN PHẨM */}
      <div className="featured-details">
        <h3>{productData.name}</h3>
        <p className="featured-price">
          {productData.price}
          <span className="old-price">{productData.oldPrice}</span>
        </p>
        
        {/* Lựa chọn màu sắc */}
        <div className="options-color">
          <p>Màu sắc:</p>
          {productData.colors.map((color) => (
            <span 
              key={color.name}
              className={`color-dot ${selectedColor === color.name ? 'active' : ''}`}
              style={{ backgroundColor: color.code }}
              // Khi click, thay đổi màu đã chọn
              onClick={() => setSelectedColor(color.name)}
            ></span>
          ))}
        </div>

        {/* Lựa chọn size */}
        <div className="options-size">
          <p>Size:</p>
          <div className="size-buttons">
            {productData.sizes.map((size) => (
              <button 
                key={size}
                // Thêm class 'active' nếu size này đang được chọn
                className={selectedSize === size ? 'active' : ''}
                // Khi click, thay đổi size đã chọn
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button className="buy-now-btn">Mua Ngay</button>
      </div>
    </div>
  );
};

export default FeaturedProduct;