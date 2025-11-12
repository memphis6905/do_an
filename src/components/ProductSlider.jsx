// src/components/ProductSlider.jsx

import React from 'react';
import Slider from 'react-slick';
import ProductCard from './ProductCard'; // Import card sản phẩm

// 1. Import CSS của thư viện
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

// 2. Tạo component mũi tên TÙY CHỈNH (Custom Arrow)

function NextArrow(props) {
  const { className, onClick } = props;
  return (
    <div
      className={`${className} custom-arrow custom-next`}
      onClick={onClick}
    >
      {'>'}
    </div>
  );
}

function PrevArrow(props) {
  const { className, onClick } = props;
  return (
    <div
      className={`${className} custom-arrow custom-prev`}
      onClick={onClick}
    >
      {'<'}
    </div>
  );
}

// 3. Code cho component ProductSlider
const ProductSlider = ({ products }) => {
  
  // 4. Cấu hình cho Slider
  const settings = {
    dots: false,           // Không hiển thị dấu chấm (ảnh không có)
    infinite: true,        // Cho phép lặp vô hạn
    speed: 500,            // Tốc độ chuyển slide (ms)
    slidesToShow: 4,       // Hiển thị 4 sản phẩm
    slidesToScroll: 1,     // Di chuyển 1 sản phẩm mỗi lần bấm
    nextArrow: <NextArrow />, // Sử dụng component mũi tên của bạn
    prevArrow: <PrevArrow />  // Sử dụng component mũi tên của bạn
  };

  return (
    <div className="product-slider-container">
      <Slider {...settings}>
        {/* 5. Lặp qua danh sách sản phẩm và hiển thị */}
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Slider>
    </div>
  );
};

export default ProductSlider;