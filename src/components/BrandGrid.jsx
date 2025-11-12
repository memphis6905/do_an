

import React from 'react';

const BrandGrid = () => {
  return (
    <div className="brand-grid">
      {/* Thay đổi href="#" thành link thật.
        Thêm target="_blank" để mở link trong tab mới.
      */}
      
      {/* Nike */}
      <a 
        href="https://www.nike.com/vn/" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="brand-item"
      >
        <img src="/images/brand_banner_1.jpg" alt="Nike" />
      </a>
      
      {/* Adidas */}
      <a 
        href="https://www.adidas.com.vn/" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="brand-item"
      >
        <img src="/images/brand_banner_2.jpg" alt="Adidas" />
      </a>
      
      {/* Puma */}
      <a 
        href="https://eu.puma.com/" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="brand-item"
      >
        <img src="/images/brand_banner_3.jpg" alt="Puma" />
      </a>
      
      {/* Mizuno */}
      <a 
        href="https://mizuno.com.vn/" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="brand-item"
      >
        <img src="/images/brand_banner_4.jpg" alt="Mizuno" />
      </a>
      
      {/* Joma */}
      <a 
        href="https://www.joma-sport.com/" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="brand-item"
      >
        <img src="/images/brand_banner_5.jpg" alt="Joma" />
      </a>
      
      {/* Kamito */}
      <a 
        href="https://kamito.vn/" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="brand-item"
      >
        <img src="/images/brand_banner_8.jpg" alt="Kamito" />
      </a>
    </div>
  );
};

export default BrandGrid;