// src/pages/HomePage.jsx
// NỘI DUNG CHÍNH CỦA TRANG CHỦ

import React from 'react';
import ProductSlider from '../components/ProductSlider';
import BrandGrid from '../components/BrandGrid';
import ProductGrid from '../components/ProductGrid';
import CategoryGrid from '../components/CategoryGrid';
import FeaturedProduct from '../components/FeaturedProduct';
import Testimonial from '../components/Testimonial';

// (Bạn có thể chuyển dữ liệu newProducts và hotProducts ra đây nếu muốn)

// Component này chỉ chứa phần <main>
const HomePage = ({ newProducts, hotProducts, brands, categories }) => {
  return (
    <main>
      <section className="new-arrivals">
        <h2>Các sản phẩm mới ra mắt!!!</h2>
        <ProductSlider products={newProducts} />
      </section>

      <section className="brands">
        <h2>Thương hiệu</h2>
        <BrandGrid brands={brands} />
      </section>

      <section className="hot-products">
        <h2>Sản phẩm hot tháng 10!!</h2>
        <ProductGrid products={hotProducts} />
      </section>

      <section className="categories">
        <h2>Bạn đang tìm gì?</h2>
        <CategoryGrid categories={categories} />
      </section>

      <section className="best-seller">
        <h2>Best Seller 10/2025</h2>
        <FeaturedProduct />
      </section>

      <section className="testimonial">
        <Testimonial />
      </section>
    </main>
  );
};
/*jbsdjsadbajd*/
export default HomePage;