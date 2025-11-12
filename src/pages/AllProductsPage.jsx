import React, { useState, useEffect } from 'react';
// 1. IMPORT hook để đọc URL
import { useSearchParams } from 'react-router-dom'; 

// Import các component con
import Sidebar from '../components/Sidebar';
import ShopProductCard from '../components/ShopProductCard';
import Pagination from '../components/Pagination';

// Giá cao nhất (để reset - lấy từ dữ liệu của bạn)
const MAX_PRICE = 3100000;
// Bộ lọc mặc định (dùng để reset)
const initialFilters = {
  brands: [], price: MAX_PRICE, colors: [], sizes: [], soleTypes: [],
};

const AllProductsPage = ({ allProducts }) => {
  // 2. Lấy tham số ?search=... từ URL
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('search'); // Lấy "nike" từ ?search=nike

  // 3. TẠO 2 STATE QUAN TRỌNG:
  // State 1: Danh sách sản phẩm cuối cùng (để hiển thị)
  const [displayedProducts, setDisplayedProducts] = useState(allProducts);
  // State 2: Các lựa chọn của sidebar (để kích hoạt bộ lọc)
  const [filters, setFilters] = useState(initialFilters);
  
  // State cho phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  // 4. LOGIC LỌC TỰ ĐỘNG (KHI URL HOẶC BỘ LỌC THAY ĐỔI)
  // useEffect sẽ chạy mỗi khi [allProducts, searchTerm, filters] thay đổi
  useEffect(() => {
    let products = [...allProducts]; // Bắt đầu với 27 sản phẩm

    // === LỌC BƯỚC 1: Lọc theo TỪ KHÓA TÌM KIẾM (từ URL) ===
    if (searchTerm) {
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // === LỌC BƯỚC 2: Lọc theo SIDEBAR (từ state "filters") ===
    
    // Lọc theo Brand
    if (filters.brands.length > 0) {
      products = products.filter(p => filters.brands.includes(p.brand));
    }

    // Lọc theo Màu sắc
    if (filters.colors.length > 0) {
      products = products.filter(p => 
        p.colors.some(color => filters.colors.includes(color))
      );
    }

    // Lọc theo Size (so sánh SỐ với SỐ)
    if (filters.sizes.length > 0) {
      const numericSizes = filters.sizes.map(Number); // Đảm bảo size là SỐ
      products = products.filter(p => 
        p.sizes.some(size => numericSizes.includes(size))
      );
    }

    // Lọc theo Loại đế
    if (filters.soleTypes.length > 0) {
      products = products.filter(p => filters.soleTypes.includes(p.soleType));
    }
    
    // Lọc theo Giá (luôn luôn lọc)
    products = products.filter(p => p.price <= filters.price);

    // C. Cập nhật danh sách sản phẩm để hiển thị
    setDisplayedProducts(products);
    
    // D. Reset về trang 1 MỖI KHI lọc
    setCurrentPage(1); 

  }, [allProducts, searchTerm, filters]); // Phụ thuộc


  // 5. HÀM NHẬN LỆNH TỪ SIDEBAR (Khi bấm Apply Filter)
  const handleApplyFilters = (appliedFilters) => {
    // Khi bấm "Apply", cập nhật state "filters"
    // Việc cập nhật này sẽ tự động kích hoạt useEffect ở trên
    setFilters(appliedFilters);
  };

  // 6. HÀM RESET (Khi bấm Reset)
  const handleResetFilters = () => {
    setFilters(initialFilters); // Quay về bộ lọc mặc định
  };

  // 7. LOGIC PHÂN TRANG (Hoạt động trên danh sách ĐÃ LỌC)
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = displayedProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(displayedProducts.length / productsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    // Dùng class 'container' chung để căn giữa layout
    <div className="container" style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
      
      <Sidebar 
        onApplyFilters={handleApplyFilters}
        onResetFilters={handleResetFilters}
        defaultPrice={MAX_PRICE} // Truyền giá cao nhất xuống
      />
      
      <div className="product-grid-container">
        
        {/* === HIỂN THỊ KẾT QUẢ LỌC === */}
        {currentProducts.length > 0 ? (
          <>
            <div className="product-grid-shop">
              {currentProducts.map(product => (
                <ShopProductCard key={product.id} product={product} />
              ))}
            </div>
            
            <Pagination 
              totalPages={totalPages} 
              currentPage={currentPage} 
              onPageChange={handlePageChange} 
            />
          </>
        ) : (
          // Thông báo khi không tìm thấy gì
          <div className="no-results-found">
            <h3>Không tìm thấy sản phẩm nào</h3>
            {searchTerm ? (
              <p>Chúng tôi không tìm thấy sản phẩm nào phù hợp với "{searchTerm}".</p>
            ) : (
              <p>Vui lòng thử điều chỉnh lại bộ lọc của bạn.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllProductsPage;