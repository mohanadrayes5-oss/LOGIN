import React from 'react';
import './EmailBox.css';

const EmailBox = ({ value, onChange, placeholder = 'name@example.com' }) => {
  return (
    <div className="email-box-container">
      <label htmlFor="email-input-field" className="email-label">
        البريد الإلكتروني
      </label>
      <input
        id="email-input-field"
        type="email"
        className="email-input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
};

export default EmailBox;