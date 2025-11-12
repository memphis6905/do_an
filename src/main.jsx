import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { BrowserRouter } from 'react-router-dom' // 1. Import
import { CartProvider } from './CartContext'
import ToastPortal from './ToastPortal'
import { AuthProvider } from './AuthContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> {/* 2. Bọc <App /> bằng <BrowserRouter> */}
      <CartProvider>
        <AuthProvider> 
          <App />
        </AuthProvider>
        <ToastPortal />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
)