import React from 'react';
import './LoginButton.css';

const LoginButton = ({ isLoading }) => {
  return (
    <button type="submit" className="login-button" disabled={isLoading}>
      {isLoading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
    </button>
  );
};

export default LoginButton;