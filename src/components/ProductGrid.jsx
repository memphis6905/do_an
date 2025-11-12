

import React from 'react';
import ProductGridCard from './ProductGridCard'; // Import card TRẮNG

// 'products' là array sản phẩm hot từ App.jsx
const ProductGrid = ({ products }) => {
  return (
    <div className="product-grid">
      {/* Lặp qua 8 sản phẩm (hoặc bao nhiêu tùy ý) */}
      {products.map((product) => (
        <ProductGridCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;