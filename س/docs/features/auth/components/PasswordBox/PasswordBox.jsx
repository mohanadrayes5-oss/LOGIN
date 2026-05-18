import React, { useState } from 'react';
import './PasswordBox.css';
import eyeIcon from '../../../../assets/icons/eye-icon.svg';

const PasswordBox = ({ value, onChange, placeholder = 'كلمة المرور' }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-box">
      <label className="password-box__label" htmlFor="password">كلمة المرور</label>
      <div className="password-box__field">
        <input
          id="password"
          type={visible ? 'text' : 'password'}
          className="password-box__input"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
        />
        <button
          type="button"
          className="password-box__toggle"
          onClick={() => setVisible((prev) => !prev)}
          aria-label="عرض كلمة المرور"
        >
          <img src={eyeIcon} alt="عرض" />
        </button>
      </div>
    </div>
  );
};

export default PasswordBox;
