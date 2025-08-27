import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

// ✅ Chỉ cho phép truy cập khi đã đăng nhập
export const UserIsAuthenticated = ({ children }) => {
  const isLoggedIn = useSelector((state) => state.admin.isLoggedIn);
  const location = useLocation();

  if (!isLoggedIn) {
    // lưu đường dẫn hiện tại để redirect sau khi login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

// ✅ Chỉ cho phép truy cập khi chưa đăng nhập
export const UserIsNotAuthenticated = ({ children }) => {
  const isLoggedIn = useSelector((state) => state.admin.isLoggedIn);

  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
};
