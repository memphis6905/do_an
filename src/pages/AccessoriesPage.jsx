import React, { useState } from 'react';
import ShopProductCard from '../components/ShopProductCard';
import Pagination from '../components/Pagination';

// Trang này nhận 38 phụ kiện từ App.jsx
const AccessoriesPage = ({ allAccessories }) => {
  
  // 1. Chỉ cần logic phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12; // Vẫn 12 sản phẩm mỗi trang

  // 2. Logic tính toán sản phẩm cho trang hiện tại
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentAccessories = allAccessories.slice(indexOfFirstProduct, indexOfLastProduct);

  // 3. Logic tính tổng số trang (38 sản phẩm / 12 = 4 trang)
  const totalPages = Math.ceil(allAccessories.length / productsPerPage);

  // 4. Hàm để đổi trang
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    // Chúng ta dùng <main> và class "container" để căn giữa
    <main className="container" style={{ marginTop: '20px', marginBottom: '20px' }}>
      
      {/* KHÔNG CÓ SIDEBAR */}

      {/* product-grid-container giờ là 100% chiều rộng */}
      <div className="product-grid-container-full">
        
        <h2>Phụ kiện</h2>
        
        {/* Hiển thị lưới sản phẩm */}
        <div className="product-grid-shop">
          {/* Sử dụng lại component ShopProductCard
            (Nó sẽ tự động format giá, hiển thị sao,...)
          */}
          {currentAccessories.map(product => (
            <ShopProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {/* Sử dụng lại component Pagination */}
        <Pagination 
          totalPages={totalPages} 
          currentPage={currentPage} 
          onPageChange={handlePageChange} 
        />
      </div>
    </main>
  );
};

export default AccessoriesPage;