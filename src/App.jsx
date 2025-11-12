// src/App.jsx
// CODE SẠCH 100% - Đã import từ JSON, xóa code 'const' bị trùng

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './index.css';

// 1. IMPORT CÁC COMPONENT CHUNG
import Header from './components/Header';
import Footer from './components/Footer';

// 2. IMPORT CÁC TRANG (PAGES)
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AllProductsPage from './pages/AllProductsPage'; 
import AccessoriesPage from './pages/AccessoriesPage';
import ProductCart from './pages/ProductCart';
import OrderPage from './pages/OrderPage';

// 3. DỮ LIỆU TỪ FILE .JSON (SẠCH)
// Đã xóa 'const allProducts' và 'const allAccessories' bị trùng
import allProducts from './data/products.json';
import allAccessories from './data/accessories.json';

// (Dữ liệu newProducts và hotProducts vẫn ở đây - SẠCH)
const newProducts = [
  { "id": 1, "name": "Nike Mercurial Superfly", "oldPrice": "2.990.000đ", "price": "2.590.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (1) copy.png", "tag": "-15%" },
  { "id": 2, "name": "Adidas Predator Edge", "oldPrice": "2.490.000đ", "price": "2.190.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (5).png", "tag": "-10%" },
  { "id": 3, "name": "Puma Future Z 1.3", "oldPrice": "2.590.000đ", "price": "2.290.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (2).png", "tag": "Mới" },
  { "id": 4, "name": "Mizuno Morelia Neo", "oldPrice": "2.390.000đ", "price": "1.990.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (3).png", "tag": "-20%" },
  { "id": 5, "name": "Joma Top Flex Rebound", "oldPrice": "2.390.000đ", "price": "1.990.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (4).png", "tag": "-20%" }
];

const hotProducts = [
  { "id": 2, "name": "Kamito Velocitor", "oldPrice": "2.490.000đ", "price": "2.190.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (1) copy.png" },
  { "id": 1, "name": "Nike Tiempo Legend 9", "oldPrice": "2.990.000đ", "price": "2.590.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (2).png" },
  { "id": 3, "name": "Adidas X Speedflow", "oldPrice": "2.590.000đ", "price": "2.290.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (3).png" },
  { "id": 4, "name": "Puma Ultra 1.4", "oldPrice": "2.390.000đ", "price": "1.990.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (4).png" },
  { "id": 5, "name": "Mizuno Alpha", "oldPrice": "2.990.000đ", "price": "2.590.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (5).png" },
  { "id": 6, "name": "Joma Dribling", "oldPrice": "2.490.000đ", "price": "2.190.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (8).png" },
  { "id": 7, "name": "Kamito TA11", "oldPrice": "2.590.000đ", "price": "2.290.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (11).png" },
  { "id": 8, "name": "Nike Phantom GT2", "oldPrice": "2.390.000đ", "price": "1.990.000đ", "img": "/images/Red and White Modern Sport Shoes Fashion Instagram Post (13).png" }
];

const brands = [ /* ... */ ];
const categories = [ /* ... */ ];


// 4. LẮP RÁP BỘ ĐỊNH TUYẾN (ROUTER)
const App = () => {
  return (
    <>
      <Header />
      
      <Routes>
        <Route 
          path="/" 
          element={
            <HomePage 
              newProducts={newProducts} 
              hotProducts={hotProducts} 
              brands={brands} 
              categories={categories} 
            />
          } 
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* === ROUTE NÀY BÂY GIỜ ĐỌC TỪ products.json === */}
        <Route 
          path="/products" 
          element={<AllProductsPage allProducts={allProducts} />} 
        />
        
        {/* === ROUTE NÀY BÂY GIỜ ĐỌC TỪ accessories.json === */}
        <Route 
          path="/accessories" 
          element={<AccessoriesPage allAccessories={allAccessories} />} 
        />

        {/* Các route giỏ hàng của bạn bạn */}
        <Route path="/productCart" element={<ProductCart />} />
        <Route path="/orderPage" element={<OrderPage />} />
      </Routes>
      
      <Footer />
    </>
  );
};

export default App;