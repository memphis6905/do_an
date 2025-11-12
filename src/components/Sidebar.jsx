

import React, { useState } from 'react';


// Tạo object giá trị ban đầu để dễ dàng reset
const initialFiltersState = {
  brands: [],
  price: 3100000, // Sẽ được cập nhật từ prop
  colors: [],
  sizes: [],
  soleTypes: [],
};

// Nhận 3 props từ AllProductsPage
const Sidebar = ({ onApplyFilters, onResetFilters, defaultPrice }) => {
  
  // Cập nhật giá mặc định từ prop
  initialFiltersState.price = defaultPrice; 
  
  // 1. State "tạm thời" của Sidebar (lưu lựa chọn của người dùng)
  const [localFilters, setLocalFilters] = useState(initialFiltersState);
  
  // State riêng cho nhãn giá (để slider mượt hơn)
  const [currentPriceLabel, setCurrentPriceLabel] = useState(
    defaultPrice.toLocaleString('vi-VN')
  );

  // 2. HÀM XỬ LÝ CHO CHECKBOX (Thương hiệu, Loại đế)
  // filterType sẽ là 'brands' hoặc 'soleTypes'
  const handleCheckboxChange = (e, filterType) => {
    const { value, checked } = e.target;
    const currentList = localFilters[filterType];
    
    const newList = checked
      ? [...currentList, value] // Thêm vào
      : currentList.filter(item => item !== value); // Bỏ ra
      
    // Cập nhật state tạm thời
    setLocalFilters({ ...localFilters, [filterType]: newList });
  };

  // 3. HÀM XỬ LÝ CHO NÚT BẤM (Màu sắc, Size)
  // filterType sẽ là 'colors' hoặc 'sizes'
  const handleButtonToggle = (value, filterType) => {
    const currentList = localFilters[filterType];
    
    const newList = currentList.includes(value)
      ? currentList.filter(item => item !== value) // Bỏ ra (nếu bấm lần 2)
      : [...currentList, value]; // Thêm vào
      
    setLocalFilters({ ...localFilters, [filterType]: newList });
  };

  // 4. HÀM XỬ LÝ THANH TRƯỢT GIÁ
  const handlePriceChange = (e) => {
    const newPrice = parseInt(e.target.value, 10);
    // Cập nhật cả 2 state
    setLocalFilters({ ...localFilters, price: newPrice });
    setCurrentPriceLabel(newPrice.toLocaleString('vi-VN'));
  };

  // 5. HÀM BẤM NÚT "APPLY FILTER"
  const handleSubmit = (e) => {
    e.preventDefault(); // Ngăn form tải lại trang
    onApplyFilters(localFilters); // Gửi state "tạm thời" lên Parent
  };

  // 6. HÀM BẤM NÚT "RESET"
  const handleReset = () => {
    setLocalFilters(initialFiltersState); // Quay về state ban đầu
    setCurrentPriceLabel(initialFiltersState.price.toLocaleString('vi-VN'));
    onResetFilters(); // Báo cho Parent (AllProductsPage) reset
    
    // Xóa dấu check trên các checkbox (cần thiết vì form không tải lại)
    document.querySelectorAll('.filter-options input[type="checkbox"]').forEach(
      (checkbox) => { checkbox.checked = false; }
    );
  };

  return (
    <aside className="sidebar">
      {/* Bọc trong <form> để dùng onSubmit */}
      <form onSubmit={handleSubmit}>
        
        {/* Tiêu đề và nút Reset */}
        <div className="filter-title-container">
          <h3 className="filter-title">
            <span role="img" aria-label="filter">⚙️</span> Bộ lọc
          </h3>
          <button type="button" onClick={handleReset} className="reset-filter-btn">
            Reset
          </button>
        </div>

        {/* Filter Thương hiệu */}
        <div className="filter-group">
          <h4>Thương hiệu</h4>
          <div className="filter-options">
            {/* Giá trị 'value' PHẢI KHỚP với dữ liệu trong App.jsx */}
            <label><input type="checkbox" name="brand" value="Nike" onChange={(e) => handleCheckboxChange(e, 'brands')} /> Nike</label>
            <label><input type="checkbox" name="brand" value="Adidas" onChange={(e) => handleCheckboxChange(e, 'brands')} /> Adidas</label>
            <label><input type="checkbox" name="brand" value="Puma" onChange={(e) => handleCheckboxChange(e, 'brands')} /> Puma</label>
            <label><input type="checkbox" name="brand" value="Mizuno" onChange={(e) => handleCheckboxChange(e, 'brands')} /> Mizuno</label>
            <label><input type="checkbox" name="brand" value="Joma" onChange={(e) => handleCheckboxChange(e, 'brands')} /> Joma</label>
            <label><input type="checkbox" name="brand" value="Kamito" onChange={(e) => handleCheckboxChange(e, 'brands')} /> Kamito</label>
          </div>
        </div>

        {/* Filter Giá */}
        <div className="filter-group">
          <h4>Giá (Lên đến)</h4>
          <div className="price-slider">
            <input 
              type="range" 
              min="500000" 
              max={defaultPrice} 
              step="100000"
              value={localFilters.price} // Giá trị được kiểm soát bởi state
              onChange={handlePriceChange} // Cập nhật state khi kéo
              className="slider" 
            />
            <div className="price-values">
              <span>500.000</span>
              <span>{currentPriceLabel} VND</span>
            </div>
          </div>
        </div>

        {/* Filter Màu sắc */}
        <div className="filter-group">
          <h4>Màu sắc</h4>
          <div className="color-swatches">
            {/* Giá trị 'value' (tham số thứ 1) PHẢI KHỚP với dữ liệu */}
            <span className={`color-dot ${localFilters.colors.includes('red') ? 'active' : ''}`} style={{ backgroundColor: '#FF0000' }} onClick={() => handleButtonToggle('red', 'colors')}></span>
            <span className={`color-dot ${localFilters.colors.includes('blue') ? 'active' : ''}`} style={{ backgroundColor: '#0000FF' }} onClick={() => handleButtonToggle('blue', 'colors')}></span>
            <span className={`color-dot ${localFilters.colors.includes('green') ? 'active' : ''}`} style={{ backgroundColor: '#008000' }} onClick={() => handleButtonToggle('green', 'colors')}></span>
            <span className={`color-dot ${localFilters.colors.includes('orange') ? 'active' : ''}`} style={{ backgroundColor: '#FFA500' }} onClick={() => handleButtonToggle('orange', 'colors')}></span>
            <span className={`color-dot ${localFilters.colors.includes('yellow') ? 'active' : ''}`} style={{ backgroundColor: '#FFFF00' }} onClick={() => handleButtonToggle('yellow', 'colors')}></span>
            <span className={`color-dot ${localFilters.colors.includes('purple') ? 'active' : ''}`} style={{ backgroundColor: '#800080' }} onClick={() => handleButtonToggle('purple', 'colors')}></span>
            <span className={`color-dot ${localFilters.colors.includes('white') ? 'active' : ''}`} style={{ backgroundColor: '#FFFFFF', border: '1px solid #ccc' }} onClick={() => handleButtonToggle('white', 'colors')}></span>
            <span className={`color-dot ${localFilters.colors.includes('black') ? 'active' : ''}`} style={{ backgroundColor: '#000000' }} onClick={() => handleButtonToggle('black', 'colors')}></span>
            <span className={`color-dot ${localFilters.colors.includes('gold') ? 'active' : ''}`} style={{ backgroundColor: '#FFD700' }} onClick={() => handleButtonToggle('gold', 'colors')}></span>
          </div>
        </div>

        {/* Filter Size (Lưu ý: giá trị là SỐ, không phải chữ) */}
        <div className="filter-group">
          <h4>Size</h4>
          <div className="size-buttons-grid">
            {/* type="button" để ngăn form submit khi bấm nút size */}
            <button type="button" className={localFilters.sizes.includes(39) ? 'active' : ''} onClick={() => handleButtonToggle(39, 'sizes')}>39</button>
            <button type="button" className={localFilters.sizes.includes(40) ? 'active' : ''} onClick={() => handleButtonToggle(40, 'sizes')}>40</button>
            <button type="button" className={localFilters.sizes.includes(41) ? 'active' : ''} onClick={() => handleButtonToggle(41, 'sizes')}>41</button>
            <button type="button" className={localFilters.sizes.includes(42) ? 'active' : ''} onClick={() => handleButtonToggle(42, 'sizes')}>42</button>
            <button type="button" className={localFilters.sizes.includes(43) ? 'active' : ''} onClick={() => handleButtonToggle(43, 'sizes')}>43</button>
            <button type="button" className={localFilters.sizes.includes(44) ? 'active' : ''} onClick={() => handleButtonToggle(44, 'sizes')}>44</button>
          </div>
        </div>

        {/* Filter Loại đế */}
        <div className="filter-group">
          <h4>Loại đế giày</h4>
          <div className="filter-options">
            {/* Giá trị 'value' PHẢI KHỚP với dữ liệu ('TF', 'FG', 'IC') */}
            <label><input type="checkbox" name="sole" value="TF" onChange={(e) => handleCheckboxChange(e, 'soleTypes')} /> Đế TF</label>
            <label><input type="checkbox" name="sole" value="FG" onChange={(e) => handleCheckboxChange(e, 'soleTypes')} /> Đế FG</label>
            <label><input type="checkbox" name="sole" value="IC" onChange={(e) => handleCheckboxChange(e, 'soleTypes')} /> Đế IC</label>
          </div>
        </div>

        {/* Nút Submit chính */}
        <button type="submit" className="apply-filter-btn">Apply Filter</button>
      </form>
    </aside>
  );
};

export default Sidebar;

