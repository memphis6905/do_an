// src/AuthContext.jsx
// CODE SẠCH 100% - "Bộ não" quản lý Đăng nhập

import React, { createContext, useState, useContext, useEffect } from 'react';
// Import "cơ sở dữ liệu" JSON
import initialUsers from './data/users.json';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

// Hàm helper: Lấy danh sách user (từ JSON + localStorage)
const getUsersFromStorage = () => {
  // 1. Lấy user đã đăng ký mới (từ localStorage)
  const localUsers = JSON.parse(localStorage.getItem('ksport_users') || '[]');
  
  // 2. Gộp 2 danh sách, nhưng ưu tiên user từ JSON (phòng trường hợp trùng ID)
  const combinedUsers = [...initialUsers];
  
  localUsers.forEach(localUser => {
    if (!combinedUsers.find(u => u.phone === localUser.phone)) {
      combinedUsers.push(localUser);
    }
  });
  
  return combinedUsers;
};

// Hàm helper: Lưu user mới vào localStorage
const saveUserToStorage = (newUser) => {
  const users = getUsersFromStorage();
  
  // Kiểm tra xem SĐT (username) đã tồn tại chưa
  if (users.find(u => u.phone === newUser.phone)) {
    return false; // Báo thất bại (trùng)
  }
  
  // Thêm user mới vào
  users.push(newUser);
  localStorage.setItem('ksport_users', JSON.stringify(users));
  return true; // Báo thành công
};


export const AuthProvider = ({ children }) => {
  // State 1: Người dùng đang đăng nhập
  const [currentUser, setCurrentUser] = useState(null);
  
  // State 2: Đang kiểm tra (khi mới tải trang)
  const [loading, setLoading] = useState(true);

  // Khi app mới tải, kiểm tra xem có ai đăng nhập từ lần trước không
  useEffect(() => {
    const storedUser = localStorage.getItem('ksport_current_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false); // Xong, cho phép app hiển thị
  }, []);

  // HÀM ĐĂNG NHẬP
  const login = (phone, password) => {
    const users = getUsersFromStorage();
    const user = users.find(u => u.phone === phone);
    
    if (user && user.password === password) {
      // ĐĂNG NHẬP THÀNH CÔNG
      setCurrentUser(user);
      localStorage.setItem('ksport_current_user', JSON.stringify(user));
      return { success: true, user: user };
    } else if (user) {
      // Sai mật khẩu
      return { success: false, error: "Mật khẩu không chính xác." };
    } else {
      // Không tìm thấy tài khoản
      return { success: false, error: "Tài khoản không tồn tại." };
    }
  };

  // HÀM ĐĂNG XUẤT
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('ksport_current_user');
  };
  
  // HÀM ĐĂNG KÝ
  const register = (newUser) => {
    const success = saveUserToStorage(newUser);
    if (success) {
      return { success: true };
    } else {
      return { success: false, error: "Số điện thoại này đã được đăng ký." };
    }
  };

  // Cung cấp các giá trị này cho toàn bộ App
  const value = {
    currentUser,
    login,
    logout,
    register
  };

  // Chỉ hiển thị app khi đã kiểm tra xong
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};