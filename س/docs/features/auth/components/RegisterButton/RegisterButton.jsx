import React from 'react';
import './RegisterButton.css';

const RegisterButton = ({ onClick }) => {
  return (
    <button type="button" className="register-button" onClick={onClick}>
      إنشاء حساب جديد
    </button>
  );
};

export default RegisterButton;