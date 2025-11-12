// src/components/Pagination.jsx
// CODE SẠCH

import React from 'react';

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  const pageNumbers = [];

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <nav className="pagination-container">
      <ul className="pagination">
        {/* Nút Trang trước */}
        <li className="page-item">
          <button 
            onClick={() => onPageChange(currentPage - 1)} 
            disabled={currentPage === 1}
            className="page-link page-arrow"
          >
            Trang trước
          </button>
        </li>
        
        {/* Các số trang */}
        {pageNumbers.map(number => (
          <li key={number} className="page-item">
            <button 
              onClick={() => onPageChange(number)}
              className={`page-link ${currentPage === number ? 'active' : ''}`}
            >
              {number}
            </button>
          </li>
        ))}
        
        {/* Nút Trang tiếp */}
        <li className="page-item">
          <button 
            onClick={() => onPageChange(currentPage + 1)} 
            disabled={currentPage === totalPages}
            className="page-link page-arrow"
          >
            Trang tiếp
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;